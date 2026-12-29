(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scroll reveals for cinematic cards.
  const revealItems = document.querySelectorAll('.reveal');
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  // Film navigation: hover/focus on desktop, tap on phones and tablets.
  const archiveFilms = [...document.querySelectorAll('[data-archive-film]')];
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const closeFilm = film => {
    const button = film.querySelector('.archive-film__trigger');
    const panel = film.querySelector('.archive-film__links');
    film.classList.remove('is-open');
    button.setAttribute('aria-expanded', 'false');
    panel.setAttribute('aria-hidden', 'true');
    panel.setAttribute('inert', '');
  };
  const openFilm = film => {
    archiveFilms.forEach(item => { if (item !== film) closeFilm(item); });
    const button = film.querySelector('.archive-film__trigger');
    const panel = film.querySelector('.archive-film__links');
    film.classList.add('is-open');
    button.setAttribute('aria-expanded', 'true');
    panel.setAttribute('aria-hidden', 'false');
    panel.removeAttribute('inert');
  };
  archiveFilms.forEach(film => {
    const button = film.querySelector('.archive-film__trigger');
    if (canHover) {
      film.addEventListener('pointerenter', () => openFilm(film));
      film.addEventListener('pointerleave', () => {
        if (!film.contains(document.activeElement)) closeFilm(film);
      });
      film.addEventListener('focusin', () => openFilm(film));
      film.addEventListener('focusout', event => {
        if (!film.contains(event.relatedTarget)) closeFilm(film);
      });
    }
    button.addEventListener('click', () => {
      if (canHover) {
        openFilm(film);
      } else if (film.classList.contains('is-open')) {
        closeFilm(film);
      } else {
        openFilm(film);
      }
    });
    film.querySelectorAll('.archive-film__links a').forEach(link => {
      link.addEventListener('click', () => closeFilm(film));
    });
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.archive-film-navigation')) archiveFilms.forEach(closeFilm);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') archiveFilms.forEach(closeFilm);
  });

  // If a section link targets a collapsed document, open it after navigation.
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      const selector = link.getAttribute('href');
      if (!selector || selector === '#') return;
      const target = document.querySelector(selector);
      const disclosure = target?.querySelector('details.text-disclosure, details.rule-disclosure');
      if (disclosure) disclosure.open = true;
    });
  });

  // Small, slow drifting snow. It is decorative and does not intercept clicks.
  const snowLayer = document.querySelector('.snow-layer');
  if (snowLayer && !reducedMotion) {
    const count = window.matchMedia('(max-width: 650px)').matches ? 16 : 28;
    for (let i = 0; i < count; i += 1) {
      const flake = document.createElement('span');
      flake.className = 'snowflake';
      flake.style.setProperty('--x', `${Math.random() * 100}%`);
      flake.style.setProperty('--size', `${2 + Math.random() * 3}px`);
      flake.style.setProperty('--duration', `${11 + Math.random() * 14}s`);
      flake.style.setProperty('--delay', `${-Math.random() * 24}s`);
      flake.style.setProperty('--drift', `${-40 + Math.random() * 80}px`);
      snowLayer.appendChild(flake);
    }
  }

  // Subtle pointer parallax for the main visual, disabled on touch/reduced-motion.
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual && canHover && !reducedMotion) {
    heroVisual.addEventListener('pointermove', event => {
      const rect = heroVisual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroVisual.style.setProperty('--tilt-x', `${-y * 2.2}deg`);
      heroVisual.style.setProperty('--tilt-y', `${x * 2.8}deg`);
    });
    heroVisual.addEventListener('pointerleave', () => {
      heroVisual.style.setProperty('--tilt-x', '0deg');
      heroVisual.style.setProperty('--tilt-y', '0deg');
    });
  }
})();
