# BloomySahara website

A fast static website (no frameworks, **no dependencies to install**). Ready to deploy on Vercel at **bloomysahara.com**.

## What is inside

```
public/            <- the website itself (this is what visitors see)
  index.html       page structure and text
  style.css        design (colors, fonts, layout)
  app.js           behavior + translations + your contact details
  images/          all photos and logo files
  robots.txt, sitemap.xml   for Google
scripts/           build and preview helpers
package.json       project settings
vercel.json        Vercel settings (do not need to edit)
```

## Preview on your computer (optional)

1. Install Node.js (LTS version) from https://nodejs.org
2. Open a terminal inside this folder and run:
   `npm run build`   (checks everything and creates the `dist` folder)
   `npm run dev`     (then open http://localhost:3000)

## Deploy to Vercel (easiest way, ~5 minutes)

1. Create a free account at https://vercel.com
2. In the terminal, inside this folder, run: `npx vercel`
   - Log in when asked, press Enter to accept the defaults.
3. When the test version works, publish it: `npx vercel --prod`

Alternative: upload this folder to a GitHub repository, then in Vercel choose **Add New > Project**, import the repository, and press **Deploy** (settings are read from `vercel.json`).

## Connect your domain bloomysahara.com

1. In Vercel open your project > **Settings > Domains**.
2. Add `bloomysahara.com` and also `www.bloomysahara.com`.
3. Vercel shows the DNS records to create. Add exactly those at the company where you bought the domain (usually an **A record** for `@` and a **CNAME** for `www`). Use the values Vercel displays, they are the correct ones for your project.
4. Wait from a few minutes up to 48 hours. HTTPS (the padlock) is added automatically.

## Changing things later

- **Phone, email, Instagram, Facebook:** top of `public/app.js`, in the block called `CONFIG`.
- **Photos:** replace the file in `public/images/` keeping the same file name (use .jpg, about 1000 px wide).
- **Texts and translations:** `public/index.html` (English) and the `T = {...}` list in `public/app.js` (French, Spanish, German, Italian).
- **Programs, destinations, gallery captions:** lists near the top of `public/app.js` (`TOURS`, `DST`, `GAL`).
- After any change run `npm run build` to check it, then `npx vercel --prod` to publish.

## Before you announce the website

- The **Privacy Policy** and **Terms and Conditions** links in the footer do not open a page yet. Add real pages.
- The three **traveler reviews** are marked "Sample". Replace them with real reviews.
- **Prices** show "to be confirmed". The **newsletter** box is not connected to an email service.
- The booking form opens WhatsApp or the visitor's email app with the details filled in. It does not store anything and nothing is confirmed automatically.
- Ask a native speaker to proofread the French, Spanish, German and Italian texts.
