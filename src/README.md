# KH DREAM Services Ltd — Official Investor Registration Form

Interactive web form & pixel-perfect A4 PDF generator built to match `https://www.khdreamservices.com/tools/selector` and the official **KH DREAM SERVICES LTD Investor Registration Form** PDF.

## Project Files
- [index.html](./index.html) — Complete standalone interactive web application (Desktop 2-column workspace + Mobile sticky action bar, Live A4 Canvas Preview, Digital Signature Pad, Demo Fill, and WhatsApp/PDF export).
- [pdf-generator.js](./pdf-generator.js) — Vector PDF (`jsPDF`) and HTML5 Canvas A4 renderer matching the exact ReportLab coordinates (`595.28 x 841.89 pt`), colors (`#282D78`, `#EC1F27`, `#142A5C`), checkboxes, and layout of the official PDF.
- [logo.png](./logo.png) & [logo-data.js](./logo-data.js) — High-resolution transparent PNG logo extracted directly from the official PDF.
- [server.js](./server.js) — Zero-dependency Node.js local server (`http://localhost:3080`).

## How to Open & Preview
1. **Direct Browser Open:** Double-click `index.html` to open directly in Chrome/Edge (works offline and online without a server).
2. **Local Server:**
   ```bash
   node server.js
   ```
   Then open `http://localhost:3080` (or `http://localhost:3080/tools/investor-form`).

## How to Add to `khdreamservices.com` Later
- Copy `logo-data.js` and `pdf-generator.js` into `public/tools/investor-form/` (or import the generator into your Next.js `app/tools/investor-form/page.tsx` route).

## Vercel Deployment

Set the Vercel project Root Directory to `src`. Pushes to the `main` branch deploy automatically.
