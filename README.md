# ol-prof-redesign

Homepage design concepts for **OOO "OL-Prof"** — a systems integrator (fiber-optic lines, structured cabling, access control, video surveillance, perimeter fencing, service).

Current site: https://ol-prof.tilda.ws

## Goal

Several distinct full-width homepage variants so the client can pick a direction for further work.

Constraints:
- Full-width layouts (no boxed "centered container" look), no generic AI-template aesthetics.
- **No forms and no personal-data collection** — contact via `mailto:` / `tel:` links only.

## Structure

```
index.html            # variant switcher
variants/
  v1-blueprint/       # light, engineering drawing style, no animation
  v2-fiber/           # dark, animated light pulses
  v3-industrial/      # graphite + signal yellow, scroll animations
  v4-editorial/       # big typography, one accent, no animation
assets/img/           # images from the current site
docs/brief.md         # design brief and content
```

## Run locally

Static HTML — open `index.html` in a browser, or serve the folder:

```
npx serve .
```

## Deploy

- **Live preview URL:** https://evdokimov-dens.github.io/ol-prof-redesign/
- **Hosting:** GitHub Pages (`main` branch, root `/`)
- **Updates:** automatic on `git push origin main`.
