// Reference: rules for which package may depend on which. Each package has a type (app, feature, ui, data,
// util, config) and a scope (web, mobile, admin, shared). A dependency is allowed only if the target's type
// is in the source type's allowed list AND the scopes are compatible (same scope, or the target is shared).
// This keeps the graph layered: apps on top, utils at the bottom, no feature reaching into another app.
export type PackageType = 'app' | 'feature' | 'ui' | 'data' | 'util' | 'config';
export interface PackageInfo { name: string; type: PackageType; scope: string; dependencies: string[] }

export const ALLOWED: Record<PackageType, PackageType[]> = {
  app: ['feature', 'ui', 'data', 'util', 'config'],
  feature: ['ui', 'data', 'util'],          // never another feature
  ui: ['ui', 'util'],
  data: ['data', 'util'],
  util: ['util'],
  config: [],
};

export interface Violation { from: string; to: string; rule: string }

export function checkBoundaries(packages: PackageInfo[]): Violation[] {
  const byName = new Map(packages.map((p) => [p.name, p]));
  const violations: Violation[] = [];
  for (const source of packages) {
    for (const depName of source.dependencies) {
      const target = byName.get(depName);
      if (!target) continue;                                    // external package: not our rule
      if (!ALLOWED[source.type].includes(target.type)) {
        violations.push({ from: source.name, to: target.name, rule: `${source.type} packages may not depend on ${target.type} packages` });
      }
      if (target.scope !== 'shared' && target.scope !== source.scope) {
        violations.push({ from: source.name, to: target.name, rule: `scope "${source.scope}" may not use scope "${target.scope}" (move it to shared)` });
      }
    }
  }
  return violations;
}
