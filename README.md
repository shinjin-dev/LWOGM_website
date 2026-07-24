# [Ministry Name Placeholder] — Website

A fully responsive, static one-page website for the ministry. No build tools,
frameworks, or backend are required — open `index.html` in a browser, or
upload the whole folder to any static host (Netlify, GitHub Pages, a normal
web host via FTP, etc.).

## Folder structure

```
/church-website
├── index.html          All page content and section markup
├── css/
│   ├── tokens.css       Colors, type, spacing — edit here to re-theme
│   ├── base.css          Reset, layout utilities, buttons, placeholders
│   ├── nav-hero.css       Navigation, hero, "journey line" progress rail
│   ├── sections-1.css     Welcome / About / History / Beliefs / Ministries
│   ├── sections-2.css     Mother Church / Map / Gallery / Sermons / Events
│   └── sections-3.css     Collaboration / Testimonials / FAQ / Contact / Footer
├── js/
│   ├── data.js            Church directory data (used by the map)
│   ├── main.js            Navigation, accordion, slider, lightbox, form
│   └── map.js              Renders map pins from data.js
└── assets/                 Put real photos/icons here once ready
```

## What's a placeholder right now

Every piece of real content — copy, names, addresses, photos, sermon titles,
event details — is a bracketed placeholder like `[Mission Statement
Placeholder]`. Search the project for `Placeholder` to find every spot that
still needs real content.

Image placeholders are soft gradient boxes with a label describing what
belongs there (e.g. "Mother Church Photo Placeholder"). Replace a `.ph-media`
div with a real `<img>` tag, or set its CSS `background-image`, once photos
are ready.

## Editing the logo & colors

No logo file was attached to this build, so the palette below was derived
from the color philosophy in the brief (green = life/growth, gold =
hope/light, purple = Christ the King, red = sacrifice/love). Once you share
the logo file:

1. Open `css/tokens.css` and adjust the hex values under "Color: Meaning" to
   match the logo exactly.
2. Replace the placeholder `[LM]` monogram in the header/footer (`.brand__mark`)
   with an `<img>` tag pointing at the real logo file.

## Editing church locations (Mother + Daughter Churches)

Open `js/data.js`. Each church is a plain JavaScript object:

```js
{ id: "dc-01", name: "[Daughter Church 1 Placeholder]", address: "...", pastor: "...", description: "...", image: null, lat: 40.7128, lng: -74.0060 }
```

- To add church #23, copy one of the objects inside `daughterChurches`, paste
  it as a new entry, and update the fields (get `lat`/`lng` by right-clicking
  a location in Google Maps → "What's here?").
- The map, pin count, and info popovers all update automatically — no HTML
  editing required.

## Editing the contact form

The form in the Contact section opens the visitor's email client via
`mailto:` (see `data-recipient` on the `<form>` in `index.html`, and the
submit handler in `js/main.js`). To connect it to a real backend later
(e.g. Formspree, Netlify Forms, a custom endpoint), replace the `submit`
handler in `main.js` with a `fetch()` call to your form service.

## Notes on the map

The interactive map is a lightweight custom SVG (latitude/longitude grid +
pins), not a Google Maps embed — so it works with no API key and no cost.
If you'd rather use a real map provider later, swap the contents of
`js/map.js` for a Leaflet or Google Maps integration; the pin data in
`js/data.js` is already structured for that.

## Accessibility & performance

- Semantic HTML5 landmarks, heading hierarchy, and ARIA labels throughout.
- Full keyboard support: visible focus states, Escape/Arrow keys in the
  lightbox, Enter/Space on map pins.
- `prefers-reduced-motion` is respected — animations shorten to near-zero.
- No build step, no external JS frameworks — just two font requests and
  vanilla CSS/JS, so it loads fast on any connection.
