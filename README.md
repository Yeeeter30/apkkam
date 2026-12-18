# apkkam

Static site — no build step, no dependencies. Open `index.html` or serve the folder with anything.

```
apkkam/
├── index.html              Home
├── mods/index.html         Mod list (search + tag filter)
├── legal/                  terms.html, privacy.html
└── assets/
    ├── css/styles.css      All styling (tokens at the top)
    ├── js/mods-data.js     ← add new mods here
    ├── js/mods.js          Renders/filter the grid
    └── img/                logo, favicons, mods/ thumbnails
```

## Add a mod
1. Drop a thumbnail in `assets/img/mods/`.
2. Add an object to `assets/js/mods-data.js` (name, description, tags, image, url).
