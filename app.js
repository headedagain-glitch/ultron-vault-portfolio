// 1. Scroll progress bar
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  if (progressBar) progressBar.style.width = `${pct}%`;
}, { passive: true });

// 2. Scroll reveal animations
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('in-view'));
}

// 3. Before/After Comparison Slider (Yamaha Jog R)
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

// 4. Lightbox Modal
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

document.querySelectorAll('[data-lightbox]').forEach((el) => {
  el.addEventListener('click', () => {
    openLightbox(el.dataset.lightbox, el.dataset.caption || '');
  });
});

// 5. 1:1 Modeling View Switchers (Hero / Close-Up / Reference)
document.querySelectorAll('[data-switcher]').forEach((item) => {
  const img = item.querySelector('.switcher-img');
  const tabs = item.querySelectorAll('.seg-btn');
  const zoomBtn = item.querySelector('[data-zoom-current]');
  let currentCap = tabs[0]?.dataset.cap || img.alt;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      img.src = tab.dataset.src;
      currentCap = tab.dataset.cap || tab.textContent;
      img.alt = currentCap;
      img.classList.toggle('fit-contain', tab.dataset.ref === 'true');
    });
  });

  const openCurrent = () => openLightbox(img.src, currentCap);
  img.addEventListener('click', openCurrent);
  if (zoomBtn) zoomBtn.addEventListener('click', openCurrent);
});

// 6. Phoenix 3-Style Video & Still Switcher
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

// 7. UI Suite Switcher with subtle crossfade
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
      uiImg.style.opacity = '0.35';
      setTimeout(() => {
        uiImg.src = tab.dataset.uiSrc;
        activeTitle = tab.dataset.uiTitle;
        uiImg.alt = activeTitle;
        uiTitle.textContent = activeTitle;
        uiDesc.textContent = tab.dataset.uiDesc;
        uiImg.style.opacity = '1';
      }, 110);
    });
  });

  const openUi = () => openLightbox(uiImg.src, `${activeTitle} — ${uiDesc.textContent}`);
  uiImg.addEventListener('click', openUi);
  if (uiZoom) uiZoom.addEventListener('click', openUi);
}
