'use strict';

const tabs = [...document.querySelectorAll('.tab[data-panel]')];
const panels = [...document.querySelectorAll('.page-panel')];

function showPanel(name) {
  const selectedTab = tabs.find((tab) => tab.dataset.panel === name);
  if (!selectedTab) return;

  tabs.forEach((tab) => {
    const active = tab === selectedTab;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  });

  panels.forEach((panel) => {
    const active = panel.id === `panel-${name}`;
    panel.hidden = !active;
    panel.classList.toggle('is-visible', active);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => showPanel(tab.dataset.panel));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    tabs[next].focus();
    showPanel(tabs[next].dataset.panel);
  });
});

document.querySelectorAll('[data-goto]').forEach((control) => {
  control.addEventListener('click', (event) => {
    event.preventDefault();
    showPanel(control.dataset.goto);
  });
});

document.querySelectorAll('.filter-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.filter-chip').forEach((item) => {
      const selected = item === chip;
      item.classList.toggle('is-selected', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    document.querySelectorAll('.gallery-card').forEach((card) => {
      card.hidden = chip.dataset.filter !== 'todos' && card.dataset.category !== chip.dataset.filter;
    });
  });
});

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('.lightbox-image');
const lightboxTitle = lightbox.querySelector('.lightbox-caption strong');
const lightboxDescription = lightbox.querySelector('.lightbox-description');

document.querySelectorAll('.feature-card, .gallery-card').forEach((card) => {
  card.addEventListener('click', () => {
    lightboxImage.src = card.dataset.image;
    lightboxImage.alt = card.dataset.title;
    lightboxTitle.textContent = card.dataset.title;
    lightboxDescription.textContent = card.dataset.description || '';
    lightbox.showModal();
  });
});

lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener('close', () => {
  lightboxImage.removeAttribute('src');
});
