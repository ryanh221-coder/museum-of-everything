# The Museum of Everything — The Curator's Collection (v0.1)

A dependency-free incremental game prototype. Open `index.html` in a modern browser. No install, server, account, or external assets required.

## Play
1. Your first ammonite generates ticket income. Dispatch an expedition in the Badlands.
2. Select an artifact in storage, then click a display case. Displayed artifacts earn funds and research. Select a displayed artifact and click another case to move/swap it.
3. Matching orthogonal neighbors boost income: +24% for collection, +12% for era. Connector traits give neighbors +12%.
4. Restore artifacts to improve their output. Sell unwanted stored artifacts or keep them for different layouts.
5. Buy exhibition cases, visitor outreach and research lab upgrades. The lab unlocks two additional sites. Field assistants can repeat expeditions while the game is open.
6. Discover all six artifact types in a collection to claim a permanent income bonus. The full prototype goal is four accredited collections.

Progress autosaves to browser local storage, with JSON export/import. Offline progress earns passive income for up to two hours and resolves one pending expedition; assistants do not repeat offline.

## GitHub Pages
Create a new repository (e.g. `museum-of-everything`), upload `index.html` and `README.md` into its root, then Settings > Pages > Deploy from a branch > main > /(root) > Save. The static game does not need a build step. Local browser saves do not automatically transfer to the Pages origin; export and import to move progress.

## Scope
24 fictionalized artifact types, four rarity tiers, four traits, three expedition sites, 16 display cases, five upgrade lines, collection rewards and local saves. Placeholder symbols rather than custom art. Balancing is provisional; no full prestige system, server/cloud saves, or native executable yet.
