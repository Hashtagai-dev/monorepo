// Reference: which packages a pull request affects. A change to a package affects it and everything that
// depends on it (transitively); a change to a root file every package uses (lockfile, base tsconfig, CI
// config) affects everything. CI then lints/tests/builds only the affected set — the same idea as
// `turbo run test --filter=...[origin/main]`, made explicit so it can be tested and explained.
export interface Workspace { name: string; dir: string; dependencies: string[] }   // internal deps only

const GLOBAL_FILES = [/^pnpm-lock\.yaml$/, /^package\.json$/, /^tsconfig\.base\.json$/, /^turbo\.json$/, /^\.github\/workflows\//];

export function findCycle(workspaces: Workspace[]): string[] | null {
  const byName = new Map(workspaces.map((w) => [w.name, w]));
  const state = new Map<string, 'visiting' | 'done'>();
  const stack: string[] = [];
  const visit = (name: string): string[] | null => {
    if (state.get(name) === 'done') return null;
    if (state.get(name) === 'visiting') return [...stack.slice(stack.indexOf(name)), name];
    state.set(name, 'visiting');
    stack.push(name);
    for (const dep of byName.get(name)?.dependencies ?? []) {
      const cycle = visit(dep);
      if (cycle) return cycle;
    }
    stack.pop();
    state.set(name, 'done');
    return null;
  };
  for (const w of workspaces) {
    const cycle = visit(w.name);
    if (cycle) return cycle;
  }
  return null;
}

export function affectedPackages(workspaces: Workspace[], changedFiles: string[]): { affected: string[]; reason: Record<string, string> } {
  const reason: Record<string, string> = {};
  if (changedFiles.some((file) => GLOBAL_FILES.some((pattern) => pattern.test(file)))) {
    for (const w of workspaces) reason[w.name] = 'a root file changed';
    return { affected: workspaces.map((w) => w.name).sort(), reason };
  }

  // Directly changed: the package whose folder contains the file (longest match wins for nested folders).
  for (const file of changedFiles) {
    const owner = workspaces
      .filter((w) => file.startsWith(w.dir.replace(/\/?$/, '/')))
      .sort((a, b) => b.dir.length - a.dir.length)[0];
    if (owner) reason[owner.name] ??= `changed: ${file}`;
  }

  // Dependents, breadth-first over the reversed graph.
  const dependents = new Map<string, string[]>();
  for (const w of workspaces) for (const dep of w.dependencies) dependents.set(dep, [...(dependents.get(dep) ?? []), w.name]);
  const queue = Object.keys(reason);
  while (queue.length) {
    const current = queue.shift()!;
    for (const dependent of dependents.get(current) ?? []) {
      if (reason[dependent]) continue;
      reason[dependent] = `depends on ${current}`;
      queue.push(dependent);
    }
  }
  return { affected: Object.keys(reason).sort(), reason };
}
