# Sreekar Raju — Portfolio Starter

A cinematic, responsive photographer / videographer / editor portfolio built with React + Vite.

## Run locally

1. Install **Node.js (LTS)** from https://nodejs.org/
2. Extract this ZIP.
3. Open the extracted `sreekar-raju-portfolio` folder in VS Code.
4. Open Terminal → New Terminal.
5. Run:

```bash
npm install
npm run dev
```

6. Open the local URL printed in your terminal (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
```

## Folder structure

```text
sreekar-raju-portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Cursor.jsx
│   │   └── ProjectCard.jsx
│   ├── App.jsx
│   ├── data.js
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── README.md
```

## IMPORTANT — personalize before publishing

- Replace the sample Unsplash images in `src/data.js` and `src/App.jsx` with Sreekar's own photographs / film stills. The current images are placeholders to make the starter immediately previewable.
- Edit the four projects in `src/data.js` (title, type, year, description, image).
- Replace `hello@sreekarraju.com` in `src/App.jsx` with the real contact email.
- Replace the Instagram URL in `src/App.jsx` with the correct profile.
- Update the About copy, availability and location to match Sreekar.
- For best performance, export portfolio images as WebP or AVIF and keep them reasonably compressed.

## Notes

- Animations use Framer Motion and CSS.
- Icons use Lucide React.
- The custom cursor is hidden on touch-sized screens.
- The contact panel currently opens an email draft through a `mailto:` link; it is not a backend form.
- This is an original implementation inspired by the reference's immersive portfolio / storytelling approach, not a pixel-for-pixel copy.
