# Keshav Consultancy — Coming Soon

A static "coming soon" page for **Keshav Consultancy**, a digital marketing,
branding and business strategy agency.

Built to the Keshav Consultancy brand guidelines: Deep Navy `#0F172A`,
Indigo `#4F46E5`, Purple `#7C3AED`, Green `#22C55E`, with Sora for display
type and Inter for body copy.

## What's here

| File | Purpose |
| --- | --- |
| `index.html` | The page: hero, launch countdown, email capture, three service pillars, consultation CTA |
| `styles.css` | All styling and brand tokens (CSS custom properties at the top of the file) |
| `script.js` | Countdown timer, email validation, mailing-list submit, footer year |
| `assets/favicon.svg` | KC monogram favicon |
| `assets/og-image.svg` | Social share card |

No build step and no dependencies — the only external request is the Google
Fonts stylesheet.

## Run it locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Configure

**Launch date** — edit `LAUNCH_DATE` at the top of `script.js`:

```js
var LAUNCH_DATE = '2026-10-01T09:00:00+05:30';
```

It is parsed as ISO 8601 with an explicit offset, so every visitor counts down
to the same moment regardless of their time zone. If the date is invalid the
countdown falls back to "Launch date to be announced".

**Mailing list** — the signup form is inert until you point it at a handler.
Set `data-endpoint` on the form in `index.html`:

```html
<form class="signup" id="signup-form" data-endpoint="https://formspree.io/f/XXXX">
```

It POSTs `{"email": "..."}` as JSON. With the attribute empty the form still
validates the address and shows the confirmation state, so the page is
demo-ready out of the box.

**Contact details** — the `hello@keshavconsultancy.com` address and the
LinkedIn URL are placeholders; search `index.html` for both and swap them in.

**Brand colors and type** — every value lives in the `:root` block at the top
of `styles.css`.

## Deploy

Any static host works. For GitHub Pages: Settings → Pages → deploy from the
default branch, root folder.
