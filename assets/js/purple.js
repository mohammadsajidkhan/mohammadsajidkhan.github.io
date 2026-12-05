/* Small, dependency-free interactions for the portfolio. */
(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.prepend(progress);

  let savedTheme = '';
  try { savedTheme = localStorage.getItem('portfolio-theme') || ''; } catch (_) {}
  if (savedTheme === 'dark') root.dataset.theme = 'dark';
  const syncToggle = () => {
    const dark = root.dataset.theme === 'dark';
    toggle.setAttribute('aria-pressed', String(dark));
    toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    toggle.querySelector('.theme-icon').textContent = dark ? '☼' : '◐';
    toggle.querySelector('.theme-label').textContent = dark ? 'Day mode' : 'Night mode';
  };
  syncToggle();
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch (_) {}
    syncToggle();
  });

  // Let the technical grid and glow follow a mouse or pen without tracking touch scrolling.
  let pointerFrame = 0;
  let pointerX = window.innerWidth * 0.52;
  let pointerY = window.innerHeight * 0.36;
  const paintPointer = () => {
    root.style.setProperty('--pointer-x', pointerX + 'px');
    root.style.setProperty('--pointer-y', pointerY + 'px');
    pointerFrame = 0;
  };
  window.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!pointerFrame) pointerFrame = window.requestAnimationFrame(paintPointer);
  }, { passive: true });
  window.addEventListener('pointerout', event => {
    if (event.relatedTarget !== null) return;
    pointerX = window.innerWidth * 0.52;
    pointerY = window.innerHeight * 0.36;
    if (!pointerFrame) pointerFrame = window.requestAnimationFrame(paintPointer);
  }, { passive: true });

  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + '%';
  };
  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealItems = document.querySelectorAll('#work, #experience, #writing, .metrics, .card, article, .writing a');
    revealItems.forEach(item => item.classList.add('reveal'));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  }

  const navLinks = Array.from(document.querySelectorAll('header nav a[href^="#"], header nav a[href^="index.html#"]'));
  const sections = ['work', 'experience', 'writing'].map(id => document.getElementById(id)).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const activeObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.hash === '#' + entry.target.id || link.hash === 'index.html#' + entry.target.id;
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-28% 0px -62% 0px' });
    sections.forEach(section => activeObserver.observe(section));
  }
})();