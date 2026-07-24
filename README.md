# [Your comic] — personal reader site

A single-comic, reading-only site. No gallery, no upload UI — just a title
page and a distraction-free reader.

## Run it

1. Open this folder in VS Code
2. Right-click `index.html` → **Open with Live Server**

## The only file you need to edit

**`js/comic.js`** — set your comic's title, tagline, cover image, and list
your page images per chapter, in order:

```js
export const COMIC = {
  title: 'Nightbloom',
  tagline: 'A slow-burn horror webcomic.',
  cover: 'images/cover/cover.jpg',
  defaultMode: 'vertical',
  chapters: [
    {
      title: 'Chapter 1 — The First Thorn',
      pages: [
        'images/chapter-01/01.jpg',
        'images/chapter-01/02.jpg',
      ],
    },
  ],
};
```

Drop your actual image files into `/images/cover/` and `/images/chapter-01/`
(add more `images/chapter-02/` etc. as you release chapters), then point
`comic.js` at them. Right now it's wired to placeholder SVGs so you can see
it working immediately — swap those paths for your real `.jpg`/`.png`/`.webp`
files.

## What's on the site

- **Title page**: cover art, title, tagline, a "Start reading" button, and a
  chapter list underneath (jump straight into any chapter).
- **Reader**: vertical (webtoon) scroll or horizontal single-page turn
  (left-to-right or manga right-to-left), a floating toolbar that fades out
  while reading and reappears on hover/tap, page counter, chapter dropdown,
  zoom, and fullscreen.

No accounts, no upload, no database — it's just static files, so it hosts
for free on GitHub Pages, Netlify, or Vercel whenever you're ready to put it
online.
