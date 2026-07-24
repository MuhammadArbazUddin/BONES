import { COMIC } from './comic.js';

const els = {};
let hideTimer = null;
let currentChapterIndex = 0;
let currentMode = 'vertical';
let hIndex = 0;
let pageObserver = null;

export function initReader() {
  els.view = document.getElementById('view-reader');
  els.stage = document.getElementById('reader-stage');
  els.vertical = document.getElementById('reader-vertical');
  els.horizontal = document.getElementById('reader-horizontal');
  els.horizontalImg = document.getElementById('horizontal-img');
  els.toolbar = document.getElementById('reader-toolbar');
  els.chapterSelect = document.getElementById('chapter-select');
  els.pageCounter = document.getElementById('page-counter');
  els.btnBack = document.getElementById('btn-back-title');
  els.btnPrev = document.getElementById('btn-prev-page');
  els.btnNext = document.getElementById('btn-next-page');
  els.btnZoom = document.getElementById('btn-zoom');
  els.btnFullscreen = document.getElementById('btn-fullscreen');
  els.zoomBox = document.getElementById('zoom-lightbox');
  els.zoomImg = document.getElementById('zoom-lightbox-img');
  els.modeBtns = Array.from(document.querySelectorAll('.mode-btn'));

  els.chapterSelect.innerHTML = COMIC.chapters
    .map((ch, i) => `<option value="${i}">${ch.title}</option>`)
    .join('');

  els.btnBack.addEventListener('click', closeReader);
  els.chapterSelect.addEventListener('change', (e) => loadChapter(Number(e.target.value)));
  els.modeBtns.forEach((btn) => btn.addEventListener('click', () => setMode(btn.dataset.mode)));
  els.btnPrev.addEventListener('click', () => stepHorizontal(-1));
  els.btnNext.addEventListener('click', () => stepHorizontal(1));
  els.btnZoom.addEventListener('click', () => openZoom());
  els.zoomBox.addEventListener('click', () => els.zoomBox.classList.add('hidden'));
  els.btnFullscreen.addEventListener('click', toggleFullscreen);

  document.addEventListener('keydown', (e) => {
    if (els.view.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeReader();
    if (currentMode !== 'vertical') {
      if (e.key === 'ArrowRight') stepHorizontal(currentMode === 'horizontal-rtl' ? -1 : 1);
      if (e.key === 'ArrowLeft') stepHorizontal(currentMode === 'horizontal-rtl' ? 1 : -1);
    }
  });

  els.stage.addEventListener('scroll', scheduleHide, { passive: true });
  els.view.addEventListener('mousemove', revealToolbar);
  els.view.addEventListener('touchstart', revealToolbar, { passive: true });
  els.toolbar.addEventListener('mouseenter', () => clearTimeout(hideTimer));
}

export function openReader(chapterIndex = 0) {
  currentMode = normalizeMode(COMIC.defaultMode || 'vertical');
  els.view.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  loadChapter(chapterIndex);
  setMode(currentMode);
  revealToolbar();
}

function closeReader() {
  els.view.classList.add('hidden');
  document.body.style.overflow = '';
  if (pageObserver) pageObserver.disconnect();
  window.dispatchEvent(new CustomEvent('reader-closed'));
}

function currentChapter() {
  return COMIC.chapters[currentChapterIndex];
}

function loadChapter(index) {
  currentChapterIndex = Math.max(0, Math.min(index, COMIC.chapters.length - 1));
  els.chapterSelect.value = currentChapterIndex;
  hIndex = 0;
  renderVertical();
  showHorizontalPage(0);
  updateCounter(1);
  els.stage.scrollTop = 0;
}

function renderVertical() {
  els.vertical.innerHTML = '';
  if (pageObserver) pageObserver.disconnect();

  pageObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting);
      if (visible.length) updateCounter(Number(visible[0].target.dataset.index));
    },
    { root: els.stage, threshold: 0.55 }
  );

  currentChapter().pages.forEach((src, i) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = `Page ${i + 1}`;
    img.loading = 'lazy';
    img.dataset.index = i + 1;
    img.addEventListener('click', () => openZoom(src));
    els.vertical.appendChild(img);
    pageObserver.observe(img);
  });
}

function showHorizontalPage(index) {
  const pages = currentChapter().pages;
  hIndex = Math.max(0, Math.min(index, pages.length - 1));
  els.horizontalImg.src = pages[hIndex];
  updateCounter(hIndex + 1);
}

function stepHorizontal(dir) {
  showHorizontalPage(hIndex + dir);
}

function updateCounter(pageNum) {
  const total = currentChapter().pages.length;
  els.pageCounter.textContent = `Page ${pageNum} / ${total}`;
}

function normalizeMode(mode) {
  return ['vertical', 'horizontal-ltr', 'horizontal-rtl'].includes(mode) ? mode : 'vertical';
}

function setMode(mode) {
  currentMode = normalizeMode(mode);
  els.modeBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.mode === currentMode));

  const isVertical = currentMode === 'vertical';
  els.vertical.classList.toggle('hidden', !isVertical);
  els.horizontal.classList.toggle('hidden', isVertical);

  if (!isVertical) {
    els.btnPrev.textContent = currentMode === 'horizontal-rtl' ? '›' : '‹';
    els.btnNext.textContent = currentMode === 'horizontal-rtl' ? '‹' : '›';
    showHorizontalPage(hIndex);
  }
}

function openZoom(src) {
  els.zoomImg.src = src || currentChapter().pages[hIndex];
  els.zoomBox.classList.remove('hidden');
}

function toggleFullscreen() {
  if (!document.fullscreenElement) els.view.requestFullscreen?.();
  else document.exitFullscreen?.();
}

function revealToolbar() {
  els.toolbar.classList.remove('is-hidden');
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => els.toolbar.classList.add('is-hidden'), 2200);
}

function scheduleHide() {
  els.toolbar.classList.remove('is-hidden');
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => els.toolbar.classList.add('is-hidden'), 900);
}
