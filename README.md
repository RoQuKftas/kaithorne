# Kaithorne — live site

Live: **https://roqukftas.github.io/kaithorne/** · repo: **https://github.com/RoQuKftas/kaithorne**

Kai Thorne (@kaithorneai) — English portfolio + crypto-paid freelance landing page.
Plain HTML/CSS/JS. No build step, no framework, no third-party scripts.

```
index.html      the landing page (hero, live showcase, 3 case studies, packages + price anchor, comparison table, scope & revision guarantee, process, order form, FAQ)
thanks.html     success page after the brief is sent
404.html        not-found page
css/style.css   all styles
js/config.js    ← WALLET SLOTS + payment config (edit this)
js/main.js      package preselect, wallet slot rendering, form guard
js/qrcode.min.js vendored QR encoder (only loaded when a wallet address exists)
assets/         og.jpg, shots/*.jpg (case study screenshots), icons
assets/shots/live-*.webp + live-*.jpg   showcase screenshots (1400×876), WebP with a JPEG fallback
robots.txt, sitemap.xml, .nojekyll
```

## Deploying an update

The site is served by **GitHub Pages** from this repository: branch `main`, folder `/` (root),
HTTPS enforced. A push to `main` is the deploy — the build takes about a minute.

1. Edit files in this repository (or locally in `sites/kaithorne/` of the working copy).
2. Commit to `main`.
3. Check https://github.com/RoQuKftas/kaithorne/deployments and reload the live URL.

Keep every asset path **relative** (`css/style.css`, `assets/shots/x.jpg`, never `/css/style.css`):
the page lives under `/kaithorne/`, and a root-absolute path would resolve to
`roqukftas.github.io/css/style.css` and 404.

The old Netlify deploy (`kaithorne.netlify.app`) still exists and is used only for one thing now:
receiving the order form (see Forms). `netlify.toml` is kept in the working copy for that project but is
not part of this repository, because GitHub Pages ignores it.

## Adding the wallet address

`js/config.js`:

```js
window.KAITHORNE_CONFIG = {
  wallet: {
    solanaUsdc: "",                                  // paste the base58 Solana address here
    tronUsdt: "TCqWPF5AvNSWDXPKCz3wjfE3878LpRiyM9"   // USDT on TRON (TRC-20) — LIVE
  },
  nowpaymentsUrl: "", // optional checkout link
  depositNote: "50% to start, 50% on delivery. Send only on the network labelled below."
};
```

As soon as one address is present, the Payment panel swaps the "your invoice carries the address" note
for the address, a copy button and a QR code (the QR is generated in the browser from the address — no
external service sees it). An empty slot prints nothing at all; never put a placeholder or example
address in here.

Before sharing a new address: send yourself a $1 test on that network and confirm the tx hash on a
block explorer.

## Forms

GitHub Pages serves static files only, so the order form posts to the **Netlify Forms** endpoint that
already exists for this project:

- `index.html` → `<form ... action="https://kaithorne.netlify.app/thanks.html">` with the hidden
  `form-name=project-order`. Netlify records the submission and shows its own "Brief received" page.
  (Verified end to end on 2026-12-04 from the GitHub Pages origin — the notification email arrived.)
- Netlify: project `kaithorne` → Manage → Forms. Form detection must stay ON, and the Netlify site must
  stay published for the form to keep working.
- Email notification: Form → Notifications → `zaqswdekuhvca@gmail.com`, subject
  "New brief from kaithorne.netlify.app".
- Honeypot field: `bot-field` (hidden; bots that fill it are dropped).

If the form ever needs to leave Netlify, the two drop-in replacements that need no server are
FormSubmit (`https://formsubmit.co/<email>`, one activation click) or Formspree; either way only the
`action` attribute and the `form-name` handling change.
