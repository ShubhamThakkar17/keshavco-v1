# Keshav Consultancy — Coming Soon

A static "coming soon" page for **Keshav Consultancy**, a digital marketing,
branding and business strategy agency.

Built to the Keshav Consultancy brand guidelines: Deep Navy `#0F172A`,
Indigo `#4F46E5`, Purple `#7C3AED`, Green `#22C55E`, with Sora for display
type and Inter for body copy.

## What's here

| File | Purpose |
| --- | --- |
| `index.html` | The page: hero, launch countdown, email capture, three service pillars, Cal.com booking section |
| `styles.css` | All styling and brand tokens (CSS custom properties at the top of the file) |
| `script.js` | Countdown timer, email validation, mailing-list submit, Cal embed fallback, footer year |
| `assets/logo-1.png` | Source horizontal lockup (1693×929, opaque white ground) |
| `assets/logo-2.png`, `assets/brandkit-1.png` | Source vertical lockup and brand sheet — reference only, not used by the page |
| `assets/logomark.png` | Source mark, 1254×1254 with real transparency |
| `assets/logo-lockup.png` | Lockup used on the page — cropped, background keyed out, 400px wide |
| `assets/favicon.png`, `assets/apple-touch-icon.png` | Icons derived from `logomark.png` |
| `assets/og-image.svg` | Social share card |

No build step and no dependencies. The only external requests are the Google
Fonts stylesheet and the Cal.com embed script.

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

**Booking** — the discovery-call section embeds Cal.com inline, event
`hello-kc/discovery`, namespace `discovery`, brand colour pinned to the brand
purple `#7C3AED` and the widget forced to its light theme so it matches the
page. To point it at a different event type, change `calLink` in the embed
script in `index.html` and the two `https://cal.com/hello-kc/discovery`
fallback links.

The embed is third-party script, so it can be blocked by ad blockers or a
corporate proxy. `script.js` watches for that: if no iframe has mounted after
six seconds it hides the empty container and shows a direct link to the Cal.com
booking page instead.

`.cal-embed` in `styles.css` carries an explicit `min-height` — the Cal embed
sizes to its container, so without one the section collapses before the iframe
loads. The booking section is deliberately a single column: `month_view` needs
the full page width or Cal falls back to its narrow slots view.

**Contact details** — `hello@keshavco.com` is the live contact address, used in
the footer link and in the signup form's error message. The LinkedIn URL is
still a placeholder pointing at `linkedin.com`; search `index.html` for it.

**Brand colors and type** — every value lives in the `:root` block at the top
of `styles.css`. The page runs on a light surface with a deep navy footer, as
per the brand guidelines sheet. `--blue: #2563EB` is the royal blue the logo
mark ramps through; the headline and monogram gradients run navy → blue →
violet to echo it.

**Tagline** — "Strategy. Branding. Digital. Growth." is set word by word in the
brand colours, as the logo lockup sets it (`.tagline` in `styles.css`). It
appears in the hero eyebrow and the footer, with lifted colour variants in the
footer so each word clears contrast on navy.

**Logo assets.** The header and footer both use `assets/logo-lockup.png`,
derived from `logo-1.png` rather than pointing at it directly. The source is
1.07 MB, its artwork fills only 1205×442 of a 1693×929 canvas, and its ground
is *opaque* near-white (`rgb(254,254,253)`) — which would show as a pale
rectangle on the page and a white slab in the footer. The derived file is
cropped to the artwork, resized to 400px wide (76 KB), and has the near-white
ground faded to alpha. The keying only reduces opacity on pixels close to
white and never rewrites a colour channel, so the brand colours stay exact and
any residual fringe is white — invisible on both the light page and the footer
chip.

The footer puts the lockup on a white chip: its wordmark and outer petals are
near-navy and would otherwise disappear against the navy footer.

`favicon.png` (64px) and `apple-touch-icon.png` (180px) come from
`logomark.png`, cropped to the artwork and padded to a square. They are
generated rather than referenced directly because the source is 429 KB at
1254px — far more than a tab icon needs.

To regenerate any of these after a logo change, re-crop to the artwork bounds
and resize; the source files stay in `assets/` for that purpose.

**Social card — still a placeholder.** `assets/og-image.svg` is hand-built
artwork that predates the real logo, and SVG is not reliably rendered by
social scrapers (LinkedIn, WhatsApp and X generally ignore it). It should be
replaced by a 1200×630 PNG built from the real lockup and set in Sora.

## Deploy

Any static host works. For GitHub Pages: Settings → Pages → deploy from the
default branch, root folder.
