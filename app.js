import { COMIC } from './comic.js';
import { initReader, openReader } from './reader.js';

document.addEventListener('DOMContentLoaded', () => {
  document.title = COMIC.title;
  document.getElementById('comic-title').textContent = COMIC.title;
  document.getElementById('comic-tagline').textContent = COMIC.tagline || '';
  document.getElementById('comic-author').textContent = COMIC.author || '';

  const cover = document.getElementById('title-cover');
  if (COMIC.cover) cover.style.backgroundImage = `url('${COMIC.cover}')`;

  const chapterList = document.getElementById('chapter-list');
  COMIC.chapters.forEach((ch, i) => {
    const li = document.createElement('li');
    li.className = 'chapter-list__item';
    li.innerHTML = `<span>${ch.title}</span><span class="chapter-list__count">${ch.pages.length} pages</span>`;
    li.addEventListener('click', () => openReader(i));
    chapterList.appendChild(li);
  });

  initReader();

  document.getElementById('btn-start').addEventListener('click', () => openReader(0));

  window.addEventListener('reader-closed', () => {
    // nothing else to do — title page was never hidden, reader just overlays it
  });
});
