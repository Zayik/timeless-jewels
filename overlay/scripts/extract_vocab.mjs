// Extracts the per-jewel RESULT-notable vocabulary the overlay matches OCR'd
// tooltip names against. The transformed node's tooltip header is one of a small,
// known set of names per jewel, so a closed-set fuzzy match resolves it even from
// noisy OCR — and the matched id (e.g. "kalguur_notable19") is exactly the DB's
// vocab_notables.id used for the eventual submission.
//
// Reads notables.json (keyed by jewel id) + jewels.json (id -> name) and writes
// src/poe2_vocab.json keyed by jewel NAME, matching the jewel string parsed from
// the in-game clipboard (JewelInfo.jewel).
//
// Run: node scripts/extract_vocab.mjs   (writes src/poe2_vocab.json)

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const DATA = join(here, '..', '..', 'frontend', 'static', 'data', 'poe2');
const NOTABLES = join(DATA, 'notables.json');
const JEWELS = join(DATA, 'jewels.json');
const OUT = join(here, '..', 'src', 'poe2_vocab.json');

const DESEC_OUT = join(here, '..', 'src', 'poe2_desecrated.json');

const notablesById = JSON.parse(readFileSync(NOTABLES, 'utf8'));
const jewels = JSON.parse(readFileSync(JEWELS, 'utf8'));

// A result notable is a DESECRATED variant — gained by the desecration mechanic, NOT the
// seed-deterministic default transform — when its id is a "*HistoricOverride*" entry (e.g.
// "Ancient Reserve" = AbyssJewelHistoricOverrideNotable_T_T_2). These must be kept OUT of the
// sweep/record vocabulary (a node showing one of these can't have its default read), but tracked
// separately so the OCR path can RECOGNISE one and prompt a skip instead of mis-recording it.
const isDesecrated = (n) => /override/i.test(n.id);
// Keystones are never an augmented-notable result. Datamined SpawnWeight=0 notables can never
// appear, so cycling them just wastes a search (abyss_notable_22 — see memory/datamine).
const isKeystone = (n) => /keystone/i.test(n.id) || /keystone/i.test(n.name);
const NEVER_SPAWN = new Set(['abyss_notable_22']);
const isDefault = (n) => !isDesecrated(n) && !isKeystone(n) && !NEVER_SPAWN.has(n.id);

const vocab = {};
const desecrated = {};
for (const jewel of jewels) {
  const pool = notablesById[String(jewel.id)] ?? [];
  // Keep only id + name — stats aren't matched (name-only by design).
  vocab[jewel.name] = pool.filter(isDefault).map((n) => ({ id: n.id, name: n.name }));
  desecrated[jewel.name] = pool.filter(isDesecrated).map((n) => ({ id: n.id, name: n.name }));
}

writeFileSync(OUT, JSON.stringify(vocab, null, 0));
writeFileSync(DESEC_OUT, JSON.stringify(desecrated, null, 0));
const counts = Object.entries(vocab)
  .map(([k, v]) => `${k}=${v.length} (desecrated ${desecrated[k].length})`)
  .join(', ');
console.log(`wrote ${OUT} + ${DESEC_OUT}: ${counts}`);
