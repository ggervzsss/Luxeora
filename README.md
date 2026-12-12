# Luxeora — clickable prototype

A front-end-only version of the Luxeora front office training system, built with Next.js and Tailwind
from the **"Luxeora — Screen by Screen"** design canvas. It behaves like the real system but has no
backend: logging in, creating an account, submitting an assessment and so on just move you on to the
next screen. Nothing is stored or checked.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Start from the landing page and choose **Log in** (any details work;
**Fill demo account** fills them in), or open **/screens** to jump to any screen.

## How it is put together

| Path | What it is |
| --- | --- |
| `design-source/` | The desktop artboards exported from the design canvas (`*.dc.html`). |
| `scripts/import-screens.py` | Turns those artboards into app pages and rewrites the links between them into routes. The route for each screen is listed at the top. |
| `src/screens/html/` | Generated: each screen's markup. Don't edit by hand; re-run the importer. |
| `src/app/**/page.tsx` | Generated: one route per screen. |
| `src/app/luxeora.css` | The design system's stylesheet from the canvas (colours, type, components, responsive rules). |
| `src/components/Prototype.tsx` | All the behaviour: navigation, fake sign-in, menus, filters, answer selection, toasts. Buttons are handled by the `data-act` name the designer gave them, or by their label. |
| `src/app/screens/page.tsx` | The screen gallery at `/screens`. |

After changing screens on the canvas, export the changed `.dc.html` files into `design-source/` and run:

```bash
python3 scripts/import-screens.py
```

Tailwind is loaded without its reset so it doesn't fight the design system; the Luxeora colours and
fonts are available as utilities (`bg-navy`, `text-teal-d`, `font-serif`, …).
