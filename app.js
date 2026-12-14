// 1. Before/After Comparison Slider (Yamaha Jog R)
document.querySelectorAll('[data-compare]').forEach((stage) => {
  const range = stage.querySelector('.compare-range');
  const overlay = stage.querySelector('.compare-overlay');
  const divider = stage.querySelector('.compare-divider');

  const update = (val) => {
    const pct = Math.max(0, Math.min(100, Number(val)));
    overlay.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    divider.style.left = `${pct}%`;
  };

  range.addEventListener('input', (e) => update(e.target.value));
  update(range.value);
});

// 2. Lightbox Modal
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lightbox-img');
const lbCaption = document.getElementById('lightbox-caption');
const lbClose = document.querySelector('.lightbox-close');

function openLightbox(src, caption = '') {
  lbImg.src = src;
  lbImg.alt = caption;
  lbCaption.textContent = caption;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
});

// Static lightbox triggers
document.querySelectorAll('[data-lightbox]').forEach((el) => {
  el.addEventListener('click', () => {
    openLightbox(el.dataset.lightbox, el.dataset.caption || '');
  });
});

// 3. 1:1 Modeling Card View Switchers (Hero / Close-Up / Reference)
document.querySelectorAll('[data-switcher]').forEach((card) => {
  const img = card.querySelector('.switcher-img');
  const tabs = card.querySelectorAll('.tab-pill');
  const zoomBtn = card.querySelector('[data-zoom-current]');
  let currentCap = tabs[0]?.dataset.cap || img.alt;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      img.src = tab.dataset.src;
      currentCap = tab.dataset.cap || tab.textContent;
      img.alt = currentCap;
      const isRef = /reference/i.test(tab.textContent);
      img.classList.toggle('fit-contain', isRef);
    });
  });

  const openCurrent = () => openLightbox(img.src, currentCap);
  img.addEventListener('click', openCurrent);
  if (zoomBtn) zoomBtn.addEventListener('click', openCurrent);
});

// 4. Phoenix 3-Style Video & Still Switcher
const phoenixPanel = document.getElementById('phoenix-panel');
if (phoenixPanel) {
  const vid = document.getElementById('phoenix-video');
  const still = document.getElementById('phoenix-still');
  const buttons = phoenixPanel.querySelectorAll('[data-phoenix]');
  let stillCap = 'Phoenix — 3-Style Comparison';

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      if (btn.dataset.phoenix === 'video') {
        still.classList.add('hidden');
        vid.classList.remove('hidden');
        const source = vid.querySelector('source');
        source.src = btn.dataset.src;
        vid.load();
        vid.play().catch(() => {});
      } else {
        vid.pause();
        vid.classList.add('hidden');
        still.classList.remove('hidden');
        still.src = btn.dataset.src;
        stillCap = btn.dataset.cap || 'Phoenix — 3-Style Comparison';
        still.alt = stillCap;
      }
    });
  });

  still.addEventListener('click', () => openLightbox(still.src, stillCap));
}

// 5. UI Suite Switcher
const uiTabs = document.querySelectorAll('[data-ui-src]');
const uiImg = document.getElementById('ui-preview-img');
const uiTitle = document.getElementById('ui-preview-title');
const uiDesc = document.getElementById('ui-preview-desc');
const uiZoom = document.getElementById('ui-zoom-btn');

if (uiImg && uiTabs.length) {
  let activeTitle = uiTitle.textContent;

  uiTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      uiTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      uiImg.src = tab.dataset.uiSrc;
      activeTitle = tab.dataset.uiTitle;
      uiImg.alt = activeTitle;
      uiTitle.textContent = activeTitle;
      uiDesc.textContent = tab.dataset.uiDesc;
    });
  });

  const openUi = () => openLightbox(uiImg.src, `${activeTitle} — ${uiDesc.textContent}`);
  uiImg.addEventListener('click', openUi);
  if (uiZoom) uiZoom.addEventListener('click', openUi);
}
