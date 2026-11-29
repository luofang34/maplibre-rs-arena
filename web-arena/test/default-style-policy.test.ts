import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { applyDefaultStylePolicy } from '../src/runner/default-style-policy.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const s4GlobePath = path.resolve(__dirname, '../public/styles/s4-globe.json');

test('applyDefaultStylePolicy patches s4-globe.json boundary and place layers idempotently', () => {
  const raw = JSON.parse(fs.readFileSync(s4GlobePath, 'utf8')) as Record<string, unknown>;
  const layers = raw.layers as Array<Record<string, unknown>>;

  // Simulate pre-patch s4-globe.json filters to verify transformation from scratch.
  const boundary = layers.find((l) => l.id === 'boundary-country')!;
  const places = layers.find((l) => l.id === 'place-labels')!;
  boundary.filter = ['<=', ['get', 'admin_level'], 2];
  delete places.filter;

  applyDefaultStylePolicy(raw);

  assert.deepEqual(boundary.filter, [
    'all',
    ['<=', ['get', 'admin_level'], 2],
    ['!=', ['get', 'maritime'], 1],
    ['!=', ['get', 'disputed'], 1],
    ['!', ['has', 'claimed_by']],
  ]);
  assert.deepEqual(places.filter, [
    'all',
    ['!=', ['get', 'name:en'], 'Republic of Crimea'],
    ['!=', ['get', 'name_en'], 'Republic of Crimea'],
    ['!=', ['get', 'name'], 'Республика Крым'],
  ]);

  const snapshot = JSON.stringify(raw);
  applyDefaultStylePolicy(raw);
  assert.equal(JSON.stringify(raw), snapshot, 'second application must be idempotent');
});

test('applyDefaultStylePolicy patches OpenFreeMap liberty subset without duplicating clauses', () => {
  const libertySubset: Record<string, unknown> = {
    version: 8,
    layers: [
      {
        id: 'boundary_2',
        type: 'line',
        'source-layer': 'boundary',
        filter: [
          'all',
          ['==', ['get', 'admin_level'], 2],
          ['!=', ['get', 'maritime'], 1],
          ['!=', ['get', 'disputed'], 1],
          ['!', ['has', 'claimed_by']],
        ],
      },
      {
        id: 'boundary_disputed',
        type: 'line',
        'source-layer': 'boundary',
        filter: ['all', ['!=', ['get', 'maritime'], 1], ['==', ['get', 'disputed'], 1]],
      },
      {
        id: 'label_state',
        type: 'symbol',
        'source-layer': 'place',
        filter: ['==', ['get', 'class'], 'state'],
      },
    ],
  };

  applyDefaultStylePolicy(libertySubset);

  const layers = libertySubset.layers as Array<Record<string, unknown>>;
  assert.deepEqual(layers[0].filter, [
    'all',
    ['==', ['get', 'admin_level'], 2],
    ['!=', ['get', 'maritime'], 1],
    ['!=', ['get', 'disputed'], 1],
    ['!', ['has', 'claimed_by']],
  ]);
  assert.deepEqual(layers[1].filter, [
    'all',
    ['!=', ['get', 'maritime'], 1],
    ['==', ['get', 'disputed'], 1],
    ['!', ['in', ['get', 'claimed_by'], ['literal', ['RU', 'UA']]]],
  ]);
  assert.deepEqual(layers[2].filter, [
    'all',
    ['==', ['get', 'class'], 'state'],
    ['!=', ['get', 'name:en'], 'Republic of Crimea'],
    ['!=', ['get', 'name_en'], 'Republic of Crimea'],
    ['!=', ['get', 'name'], 'Республика Крым'],
  ]);

  const snapshot = JSON.stringify(libertySubset);
  applyDefaultStylePolicy(libertySubset);
  assert.equal(JSON.stringify(libertySubset), snapshot, 'second application must be idempotent');
});
