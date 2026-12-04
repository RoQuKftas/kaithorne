# Kaithorne — live site

Live: **https://roqukftas.github.io/kaithorne/** · repo: **https://github.com/RoQuKftas/kaithorne**

Kai Thorne (@kaithorneai) — English portfolio + crypto-paid freelance landing page.
Plain HTML/CSS/JS. No build step, no framework, no third-party scripts.

```
index.html      the landing page (hero, 3 case studies, packages, process, order form, FAQ)
thanks.html     Netlify Forms success page (form action target)
404.html        not-found page
css/style.css   all styles
js/config.js    ← WALLET SLOTS + payment config (edit this)
js/main.js      package preselect, wallet slot rendering, form guard
js/qrcode.min.js vendored QR encoder (only loaded when a wallet address exists)
assets/         og.jpg, shots/*.jpg (case study screenshots), icons
netlify.toml    security headers + cache headers
robots.txt, sitemap.xml
```

## Deploying an update

The site is a **Netlify Drop app** (project `kaithorne`, account zaqswdekuhvca@gmail.com, Free plan).

1. Edit files in this folder.
2. `python3` zip of the folder contents (index.html must be at the zip root) — or use the existing
   `downloads/kaithorne-netlify-ready.zip` recipe.
3. app.netlify.com → project `kaithorne` → **Drop new files** → choose the zip → **Publish**.

⚠️ **Publishing costs Netlify agent credits** (about 15 per publish on this project type, Dec 2026).
Check the credit counter in the top-right before publishing. Batch your edits into one publish.

⚠️ `/assets/*` is cached for 7 days (`netlify.toml`). If you replace a screenshot with the same
filename, returning visitors can see the old image for up to a week. Rename the file or shorten the
cache header if that matters.

## Adding the wallet address (the only thing still empty)

`js/config.js`:

```js
window.KAITHORNE_CONFIG = {
  wallet: {
    solanaUsdc: "",   // paste the base58 Solana address here
    tronUsdt: ""      // paste the T… Tron address here
  },
  nowpaymentsUrl: "", // optional checkout link
  depositNote: "50% to start, 50% on delivery. Send only on the network labelled below."
};
```

As soon as one address is present, the Payment panel on the page swaps the "your invoice carries the
address" note for the address, a copy button and a QR code (QR is generated in the browser from the
address — no external service sees it). Never put a placeholder or example address in here.

Before sharing: send yourself a $1 test on that network and confirm the tx hash on a block explorer.

## Forms

- Form name: `project-order` (declared in `index.html` with `data-netlify="true"`).
- Netlify: project → Manage → Forms. Form detection must stay ON.
- Email notification: Form → Notifications → `zaqswdekuhvca@gmail.com`, subject
  "New brief from kaithorne.netlify.app".
- Gmail put the first test notification in **Spam** (sender `formresponses@netlify.com`). It was marked
  "not spam" once; if future submissions land in Spam again, add a Gmail filter:
  `from:formresponses@netlify.com` → never send to spam.
  Form submissions are also always visible in the Netlify dashboard, so a missed email is not a lost order.
- Honeypot field: `bot-field` (hidden; bots that fill it are dropped).
