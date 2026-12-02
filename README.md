# The Museum of Everything | v0.2: The Age of Discovery

A browser-based incremental museum management game. [Play on GitHub Pages](https://ryanh221-coder.github.io/museum-of-everything/), or download both `index.html` and `expansion.js` into the same directory and open the HTML file. No dependencies.

## Getting started

- Your first ammonite earns ticket income. Dispatch expeditions and select recovered artifacts, then click unlocked display cases.
- Adjacent artifacts of the same collection or era increase income. Rare and legendary artifacts have one of six additional powers; inspect them before choosing a placement.
- Discover three different artifact types (or purchase the original research laboratory) to open the Research tab.
- Research Field surveying to unlock interactive excavation. Choose a site, use neighboring signals, and spend energy digging. A brush costs two energy but improves condition; a pick costs one energy but damages finds.
- Research Conservation workshop to unlock supply collection, mixing and treatment recipes. Select an artifact before applying a treatment. Finishes replace each other and have different income/research effects.
- Complete and accredit an original collection to choose one permanent specialization: curation, scholarship or fieldwork.
- Continue researching to uncover a secret site and an additional six-item collection.

## v0.2 content

30 artifact types (24 standard, six hidden), six special powers for rare artifacts, nine research technologies, four interactive excavation locations, four conservation recipes, three supplies, four collection specializations with three paths each, one hidden site, and all original passive economy and automation features.

## Saves

Existing v0.1 browser saves migrate automatically. The original save key and format version are retained; expansion state is added as an optional object. Export a backup before major updates. Offline income remains capped at two hours. Automated expeditions run only while open.

## Files

- `index.html`: Original game, interface, economy, save system.
- `expansion.js`: Research, excavation, artifact powers, conservation, specialization and hidden discovery rules.

## Testing and limitations

Seven standalone rule assertions and thirteen integrated mock-DOM assertions passed, covering save migration, technology purchases, digs, conservation, specialization, powers and hidden site access. Real-browser interaction and pacing still require playtesting. Artwork remains placeholder quality. This is not a native PC executable; prestige, auctions, global museum networks and advanced staff systems are planned rather than implemented.

