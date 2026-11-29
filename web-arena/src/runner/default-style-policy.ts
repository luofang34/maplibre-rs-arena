/**
 * Default Crimea border & place-label policy applied across all Arena scenarios
 * (local and remote OpenFreeMap / OpenMapTiles styles) and all engines
 * (`exp-rs`, `mln-rs`, `gl-js`).
 *
 * 1. Displays only "Autonomous Republic of Crimea" (suppresses "Republic of Crimea" / "Республика Крым").
 * 2. Suppresses the disputed boundary segment between Crimea and mainland Ukraine.
 */

const PLACE_EXCLUSION_CLAUSES: readonly unknown[] = [
  ['!=', ['get', 'name:en'], 'Republic of Crimea'],
  ['!=', ['get', 'name_en'], 'Republic of Crimea'],
  ['!=', ['get', 'name'], 'Республика Крым'],
];

const DISPUTED_BOUNDARY_EXCLUSION_CLAUSE: unknown = [
  '!',
  ['in', ['get', 'claimed_by'], ['literal', ['RU', 'UA']]],
];

const NON_DISPUTED_BOUNDARY_CLAUSES: readonly unknown[] = [
  ['!=', ['get', 'maritime'], 1],
  ['!=', ['get', 'disputed'], 1],
  ['!', ['has', 'claimed_by']],
];

const DISPUTED_EQ_1_JSON = JSON.stringify(['==', ['get', 'disputed'], 1]);

function existingClauses(existing: unknown): unknown[] {
  if (!existing) return [];
  if (Array.isArray(existing) && existing[0] === 'all') {
    return existing.slice(1);
  }
  return [existing];
}

function andFilter(existing: unknown, extra: readonly unknown[]): unknown {
  const present = new Set(existingClauses(existing).map((clause) => JSON.stringify(clause)));
  const missing = extra.filter((clause) => !present.has(JSON.stringify(clause)));
  if (missing.length === 0) return existing;
  if (!existing) {
    return missing.length === 1 ? missing[0] : ['all', ...missing];
  }
  if (Array.isArray(existing) && existing[0] === 'all') {
    return ['all', ...existing.slice(1), ...missing];
  }
  return ['all', existing, ...missing];
}

function isDisputedBoundaryLayer(layer: Record<string, unknown>): boolean {
  if (layer.id === 'boundary_disputed') return true;
  return existingClauses(layer.filter).some((clause) => JSON.stringify(clause) === DISPUTED_EQ_1_JSON);
}

export function applyDefaultStylePolicy(styleObj: Record<string, unknown>): void {
  const layers = styleObj.layers;
  if (!Array.isArray(layers)) return;

  for (const rawLayer of layers) {
    if (!rawLayer || typeof rawLayer !== 'object') continue;
    const layer = rawLayer as Record<string, unknown>;
    const sourceLayer = layer['source-layer'];

    if (sourceLayer === 'place') {
      layer.filter = andFilter(layer.filter, PLACE_EXCLUSION_CLAUSES);
    } else if (sourceLayer === 'boundary') {
      if (isDisputedBoundaryLayer(layer)) {
        layer.filter = andFilter(layer.filter, [DISPUTED_BOUNDARY_EXCLUSION_CLAUSE]);
      } else {
        layer.filter = andFilter(layer.filter, NON_DISPUTED_BOUNDARY_CLAUSES);
      }
    }
  }
}
