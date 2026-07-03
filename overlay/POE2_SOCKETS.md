# PoE2 Timeless-Jewel Sockets — Radius Composition

The PoE2 passive tree has **12** timeless-jewel sockets arranged in a ring around the
outside of the tree, one every 30° (a clean 12-point compass rose / clock face). This
table lists, for each socket, how many of each node type fall inside a jewel's radius.

A **"Very Large"** PoE2 jewel reaches **1800 tree units** (base 1500 × the 1.2
`PassiveTreeJewelDistanceMultiplier`), which is the radius used here and by the overlay.
Counts are derived from `frontend/static/data/poe2/data.json` (regenerate with
`node overlay/scripts/extract_tree.mjs` for the raw notable list).

| Location | Clock | # Notables | # Attribute passives | # Small passives | # Unseen Path passives | # Unseen Path notables |
|---|---|---:|---:|---:|---:|---:|
| North (top-centre)      | 12 | 20 | 8 | 63 | 0 | 0 |
| North-northeast         |  1 | 20 | 4 | 55 | 0 | 0 |
| East-northeast          |  2 | 18 | 7 | 51 | 0 | 0 |
| East (outer-right)      |  3 | 17 | 4 | 51 | 0 | 0 |
| East-southeast          |  4 | 18 | 8 | 56 | 0 | 0 |
| South-southeast         |  5 | 21 | 3 | 54 | 0 | 0 |
| South (bottom-centre)   |  6 | 17 | 6 | 66 | 0 | 0 |
| South-southwest         |  7 | 13 | 4 | 41 | 0 | 0 |
| West-southwest          |  8 | 21 | 6 | 58 | 0 | 0 |
| West (outer-left)       |  9 | 11 | 4 | 39 | **12** | **3** |
| West-northwest          | 10 | 29 | 8 | 71 | **12** | **4** |
| North-northwest         | 11 | 19 | 4 | 56 | 0 | 0 |
| **Total** |  | **224** | **66** | **661** | **24** | **7** |

## Notes

- **Location naming** — sockets are named by 12-point compass bearing from tree centre
  (North = up / −y, East = right / +x). The clock column is the same position as an
  hour hand. The two extremes on the horizontal axis are the ones most naturally called
  "outer-left" (West) and "outer-right" (East).
- **Unseen Path columns** — "Unseen Path" passives/notables are the Druid-Oracle-only
  nodes (the ascendancy *The Unseen Path*, skill `5571`). They physically sit on the main
  tree and so fall inside a jewel's radius, but **only a Druid Oracle can allocate or even
  see them**. They are counted separately from the first three columns, which reflect what
  an ordinary character sees in-radius. Only the **West** and **West-northwest** sockets
  touch the Unseen Path cluster.
- **Attribute passives** are the generic `+Attribute` small nodes (`isGenericAttribute`);
  they are excluded from the "Small passives" column so the three add up without overlap.
- **Keystones are not counted.** A PoE2 jewel never changes a keystone regardless of seed,
  so there is nothing to capture; each socket touches 0–2 keystones.
- **Totals double-count overlap.** Adjacent socket radii overlap, so a node within reach of
  two sockets is counted once per socket. The totals are the sum of the per-socket columns,
  not the number of distinct nodes on the tree.

## Tribute potential (Undying Hate)

The **Undying Hate** jewel converts every small/attribute passive in radius into **Tribute**,
which its transformed notables then scale off of. The base grants are:

- **Small passive** → `+5 Tribute`
- **Attribute passive** → `+3 Tribute`
- **Notable** → grants no Tribute itself; instead its bonuses scale with your *total* Tribute.

Two things push the number higher than the base:

- **Desecrated attribute mod** — the first [[Desecrated modifier]] always adds `+3 to +5 Tribute`
  to *each* attribute passive (best roll `+5`, so an attribute passive gives `3 + 5 = 8`).
- **Disciple of Darkness** — the notable that grants `20% increased Tribute`. Notables roll
  randomly, so 0–4 of a socket's notable slots can land on it; the "increased" values stack
  additively, i.e. `4 × 20% = 80%` → a `×1.8` multiplier on total Tribute.

`Base = small×5 + attr×3`  •  `Max = (small×5 + attr×8) × 1.8` (best attribute roll + 4× Disciple).

| Location | Clock | Base Tribute | + Attr mod (+5 ea) | Max (×1.8, 4× Disciple) |
|---|---|---:|---:|---:|
| North (top-centre)      | 12 | 339 | 379 | 682 |
| North-northeast         |  1 | 287 | 307 | 553 |
| East-northeast          |  2 | 276 | 311 | 560 |
| East (outer-right)      |  3 | 267 | 287 | 517 |
| East-southeast          |  4 | 304 | 344 | 619 |
| South-southeast         |  5 | 279 | 294 | 529 |
| South (bottom-centre)   |  6 | 348 | 378 | 680 |
| South-southwest         |  7 | 217 | 237 | 427 |
| West-southwest          |  8 | 308 | 338 | 608 |
| West (outer-left)       |  9 | 207 | 227 | 409 |
| West-northwest          | 10 | 379 | 419 | 754 |
| North-northwest         | 11 | 292 | 312 | 562 |

### Tribute notes

- **Per-socket, not summed.** You only ever place one jewel, so there is no meaningful total —
  each row is an independent choice of socket.
- **Assumes every in-radius small/attribute passive is allocated.** This is the theoretical
  ceiling; a real build rarely paths through *all* of them, so treat these as upper bounds.
- **A second Desecrated mod can also buff small passives** (the wiki's Desecrated-mod #2 adds a
  stat to small passives). It is not modelled above — including it would raise the numbers
  further, but it competes for the same limited Desecrated slots as the attribute mod.
- **Druid Oracle only:** see the table below. The **West** and **West-northwest** sockets touch
  the Unseen Path cluster (+12 allocatable small passives each), which only a Druid Oracle can
  reach. The extra Unseen Path *notables* grant no Tribute, so only the small passives count.
- **Notables are the payoff.** Higher Tribute does nothing on its own; it only matters because
  the socket's *other* (non-Disciple) notables scale their bonuses per 10/20/25/50 Tribute.
  Spending 4 notable slots on Disciple of Darkness trades raw notables for the ×1.8 multiplier.

### Druid Oracle (Unseen Path)

For a Druid Oracle only, the two western sockets gain the Unseen Path cluster's **+12 small
passives** (`+60` base Tribute). Attribute counts are unchanged, so the columns follow the same
`Base = small×5 + attr×3` and `Max = (small×5 + attr×8) × 1.8` formulas with `small + 12`.

| Location | Clock | Base Tribute | + Attr mod (+5 ea) | Max (×1.8, 4× Disciple) |
|---|---|---:|---:|---:|
| West (outer-left) | 9 | 267 | 287 | 517 |
| West-northwest    | 10 | 439 | 479 | 862 |
