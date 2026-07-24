/**
 * comic.js — this is the only file you should need to touch.
 *
 * Put your images in the /images folder, then list them here.
 * Pages are read top to bottom, in the order you list them.
 */

export const COMIC = {
  title: 'Bones',
  tagline: 'He’s not a shadow. He’s the forest’s last guardian.',
  author: 'by Moonbeam',
  // Cover image shown on the title page. Put it in /images/cover/
  cover: 'images/cover/cover.svg', // ← replace with your real cover.jpg

  // Default reading mode: 'vertical' (webtoon scroll) or
  // 'horizontal-ltr' / 'horizontal-rtl' (manga page-turn)
  defaultMode: 'vertical',

  chapters: [
    {
      title: 'Chapter 1 — The Forest Remembers',
      // List every page image for this chapter, in reading order.
      // These are placeholders — replace with your real page files.
      pages: [
        './comic/1.jpg',
        './comic/2.jpg',
        './comic/3.jpg',
        './comic/4.jpg',
        './comic/5.jpg',
        './comic/6.jpg',
        // './comic/7.jpg',
        // './comic/8.jpg',
        // './comic/9.jpg',
        // './comic/10.jpg',
      ],
    },
    // Add more chapters here as you release them:
    // {
    //   title: 'Chapter 2 — Static Bloom',
    //   pages: [
    //     'images/chapter-02/01.jpg',
    //     'images/chapter-02/02.jpg',
    //   ],
    // },
  ],
};
