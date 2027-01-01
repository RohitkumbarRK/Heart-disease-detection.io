# A Little Website, A Million Feelings ♥

A romantic, animated React website for Chinnu / Dhymuu. It includes a welcome reveal, a 63-photo gallery with keyboard-friendly lightbox navigation, music player, 50 clickable reasons, relationship timeline, personal letter modal and a New Year finale.

## 1. Run it locally

Install Node.js (LTS), unzip the project, open a terminal in this folder and run:

```bash
npm install
npm run dev
```

Open the local address printed by Vite (usually http://localhost:5173).

## 2. Photos

The gallery is connected to all 63 supplied JPG files in `public/photos/`. The filename list is defined in `src/main.jsx`, so add or remove a photo there if the supplied set changes. `photo-01.jpg` is also used as the hero image. The letter background uses `public/photos/letter-background.jpg`; replace that file to change the picture behind the letter.

## 3. Song
The player loads `public/music/our-song.mp3`. The supplied track is stored there under this short filename so its URL works reliably in browsers. Browsers require a visitor interaction before audio can start. The existing Enter button starts the configured track during that first click, and the music controls can play or pause it afterward.

## 4. Personalise the words

Edit `src/config.js`:
- `nickname`: change `Chinnu` to `Dhymuu` if you prefer.
- `letter`: replace the sample letter with your own words.
- `reasons`: replace the 10 starter reasons with details that are personal to you two. The 50 cards cycle through these entries, so add 50 unique strings for 50 unique reasons.
- `photoCaptions`: add your own captions.

Also update the three timeline prompts in `src/main.jsx` with your actual dates and memories.

## 5. Build for sharing

```bash
npm run build
```

The production website is created in `dist/`. You can deploy the project to Vercel or Netlify. For a private surprise, avoid uploading sensitive or intimate photographs to a public site; use a private access method and only share the link with the intended person.

