# The Museum of Everything | v0.3: The Curator's Desk

A browser-based incremental museum management game. [Play on GitHub Pages](https://ryanh221-coder.github.io/museum-of-everything/), or download the repository ZIP and extract all files into the same directory and open the HTML file. No dependencies.

## v0.3: The Curator's Desk

Five workspaces separate the Gallery, Fieldwork, Research Institute, Catalog, and Development. An objective card suggests the next meaningful unlock, and the expedition timer is visible across workspaces. All 30 artifact types have individually drawn vector illustrations, with larger cases, rarity borders, condition bars and a dedicated inspector.

Pacing adjustments: regular expeditions now take 18, 35 and 58 seconds (previously 7, 14 and 23). Their costs increased by approximately 25%. Base ticket income is 58% of its former value and research production is 65%, with a gradual additional reduction at very high production. Development prices increased by 45%, their research costs by 25%, and new research technologies by 35%. Existing balances, discoveries and purchased upgrades are retained. These are provisional balance choices rather than measured playtime targets.

## Getting started

- Your first ammonite earns ticket income. Dispatch expeditions and select recovered artifacts, then click unlocked display cases.
- Adjacent artifacts of the same collection or era increase income. Rare and legendary artifacts have one of six additional powers; inspect them before choosing a placement.
- Discover three different artifact types (or purchase the original research laboratory) to open the Research tab.
- Research Field surveying to unlock interactive excavation. Choose a site, use neighboring signals, and spend energy digging. A brush costs two energy but improves condition; a pick costs one energy but damages finds.
- Research Conservation workshop to unlock supply collection, mixing and treatment recipes. Select an artifact before applying a treatment. Finishes replace each other and have different income/research effects.
- Complete and accredit an original collection to choose one permanent specialization: curation, scholarship or fieldwork.
- Continue researching to uncover a secret site and an additional six-item collection.

## Core gameplay content

30 artifact types (24 standard, six hidden), six special powers for rare artifacts, nine research technologies, four interactive excavation locations, four conservation recipes, three supplies, four collection specializations with three paths each, one hidden site, and all original passive economy and automation features.

## Saves

Existing v0.1 browser saves migrate automatically. The original save key and format version are retained; expansion state is added as an optional object. Export a backup before major updates. Offline income remains capped at two hours. Automated expeditions run only while open.

## Files

- `index.html`: Original game, interface, economy, save system.
- `expansion.js`: Research, excavation, artifact powers, conservation, specialization and hidden discovery rules.

- `artifact-art.js`: Original scalable illustrations for 30 artifacts.
- `museum-v03.js`: Navigation, economy tuning, objective guide and illustrated gallery.
- `museum-v03.css`: Responsive workspace layouts and new presentation.

## Testing and limitations

Seven standalone rule assertions and thirteen integrated mock-DOM assertions passed, covering save migration, technology purchases, digs, conservation, specialization, powers and hidden site access. Seventeen additional v0.3 mock-DOM assertions passed, covering pacing, artwork rendering, all five workspaces, workshop unlocks and save migration. Real-browser visual testing and pacing still require playtesting. Artwork is custom vector illustration rather than finished commercial asset art. This is not a native PC executable; prestige, auctions, global museum networks and advanced staff systems are planned rather than implemented.

