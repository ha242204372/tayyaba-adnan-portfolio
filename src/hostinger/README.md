# Deploy the executive portfolio on Hostinger

This is a fully self-contained static build: no Spline, no paid 3D service, no backend and no API tokens. The 3D avatar hero, voice introduction and all animations run in the browser with React, Tailwind and Framer Motion.

1. Export the project ZIP from the editor's More actions menu and extract it locally. Use Node.js 22.12+ with npm. Open a terminal in the extracted folder that contains package.json.
2. Run `npm install` and then `npx vite build --config src/hostinger/vite.config.js --mode hostinger`. This is a separate static target, not the normal Base44 server build.
3. Preview locally with `npx vite preview --config src/hostinger/vite.config.js --mode hostinger` and test the avatar tilt, the voice introduction and the WhatsApp booking form.
4. Upload **the contents** of dist-hostinger (index.html and the assets folder together) to the domain's public_html document root. Never upload the source ZIP, node_modules or environment files. Point the domain to your hosting plan with the DNS values Hostinger provides, enable HTTPS and check the domain in a private window.

## Swapping the avatar image

The hero shows the cinematic scene at `/hero-tayyaba-full.png` with a slow motion drift, and its "Play animation" toggle switches to the wave loop at `/hero-tayyaba-full.mp4`. Both ship as `public/hero-tayyaba-full.png` and `public/hero-tayyaba-full.mp4` and are copied into `dist-hostinger` automatically, so replace those files before building to change the hero scene.

## Notes

- The introduction voiceover is a recorded studio voice at `public/intro-tayyaba.mp3` (warm female, from the requested voice style). Captions follow the audio playback, and the browser's own speech engine takes over if the file cannot play.
- The hero loop at `public/hero-tayyaba-full.mp4` shows the character rising from the chair behind her desk, taking a couple of steps around it and waving with one hand, rendered with a locked-off camera. To use your own render from Runway, Luma or Kling, export it and overwrite that file with the same name.
- All portfolio copy is bundled in the build. To change content, edit `src/data/adnanPortfolio.js` and rebuild.
- Fonts are loaded from Google Fonts, so the site needs internet access for the intended typography.
