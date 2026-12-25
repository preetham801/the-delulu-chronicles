# The Delulu Chronicles

A cinematic birthday story for Nandhini, celebrating five years of friendship.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Personalize the story

Edit `src/data/chronicles.ts` to update the five timeline chapters. Each chapter has a date, title, description, optional image path, and image alt text. Keep `image` empty to show the designed placeholder. Place your images in `public/` and use paths such as `/memories/photo.jpg`.

The same file contains the Memory Lane video cards. Set `src` to a video path (for example `/memories/recording-01.mp4`) and optionally set `poster` to a thumbnail image. Put those files in `public/memories/`. Update each card's title and caption to match your recordings. Empty video paths keep the add-your-own placeholder and do not invent a memory.

The page uses React, TypeScript, Vite, Framer Motion, and Lucide icons. Its layouts adapt for mobile and honor reduced-motion preferences.
