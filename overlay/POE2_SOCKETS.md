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
