(() => {
  const routes = new Set(['home', 'about', 'experience', 'projects', 'skills', 'contact']);
  const transition = document.querySelector('.page-transition');
  const transitionSurface = transition.querySelector('span');
  const main = document.querySelector('#main-content');
  const navLinks = [...document.querySelectorAll('.nav-link')];
  const views = [...document.querySelectorAll('[data-view]')];
  const menuButton = document.querySelector('.mobile-menu-button');
  const primaryNav = document.querySelector('.primary-nav');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let currentRoute = null;
  let transitionOrigin = { x: window.innerWidth / 2, y: 76 };
  let navigating = false;

  function routeFromHash() {
    const route = location.hash.replace(/^#\/?/, '').split('/')[0] || 'home';
    return routes.has(route) ? route : 'home';
  }

  function updateNav(route) {
    navLinks.forEach((link) => {
      if (link.dataset.route === route) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function showRoute(route, shouldFocus = true) {
    views.forEach((view) => {
      const active = view.dataset.view === route;
      view.hidden = !active;
      view.classList.toggle('is-active', active);
    });
    updateNav(route);
    document.title = route === 'home'
      ? 'Dhruv Mittal — Data, Systems & Cloud'
      : `${route[0].toUpperCase()}${route.slice(1)} — Dhruv Mittal`;
    currentRoute = route;
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (shouldFocus) main.focus({ preventScroll: true });
  }

  function setTransitionOrigin(x, y) {
    transitionOrigin = { x, y };
    const farthestCorner = Math.max(
      Math.hypot(x, y),
      Math.hypot(window.innerWidth - x, y),
      Math.hypot(x, window.innerHeight - y),
      Math.hypot(window.innerWidth - x, window.innerHeight - y)
    );
    const scale = Math.ceil((farthestCorner / 9) * 1.08);
    transition.style.setProperty('--tx', `${x}px`);
    transition.style.setProperty('--ty', `${y}px`);
    transition.style.setProperty('--tscale', String(scale));
  }

  function runTransition(route) {
    if (route === currentRoute || navigating || reducedMotion.matches) {
      showRoute(route);
      return;
    }

    navigating = true;
    setTransitionOrigin(transitionOrigin.x, transitionOrigin.y);
    transition.classList.remove('is-revealing');
    transition.classList.add('is-covering');

    window.setTimeout(() => {
      showRoute(route);
      transition.classList.remove('is-covering');
      transition.classList.add('is-revealing');
    }, 500);

    window.setTimeout(() => {
      transition.classList.remove('is-revealing');
      navigating = false;
    }, 1020);
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const rect = link.getBoundingClientRect();
      setTransitionOrigin(rect.left + rect.width / 2, rect.top + rect.height / 2);
      primaryNav.classList.remove('is-open');
      menuButton?.setAttribute('aria-expanded', 'false');
      const route = link.dataset.route;
      if (route === currentRoute) event.preventDefault();
    });
  });

  window.addEventListener('hashchange', () => runTransition(routeFromHash()));

  if (!location.hash) history.replaceState(null, '', '#/home');
  showRoute(routeFromHash(), false);

  menuButton?.addEventListener('click', () => {
    const open = !primaryNav.classList.contains('is-open');
    primaryNav.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  });

  const pointer = document.querySelector('.pointer-dot');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (finePointer.matches && !reducedMotion.matches) {
    window.addEventListener('pointermove', (event) => {
      pointer.style.left = `${event.clientX}px`;
      pointer.style.top = `${event.clientY}px`;
      pointer.classList.add('is-visible');
    }, { passive: true });

    document.querySelectorAll('a, button, .cursor-reactive').forEach((element) => {
      element.addEventListener('pointerenter', () => pointer.classList.add('is-hovering'));
      element.addEventListener('pointerleave', () => pointer.classList.remove('is-hovering'));
    });

    document.querySelectorAll('.cursor-reactive').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `rotateX(${(-py * 1.4).toFixed(2)}deg) rotateY(${(px * 1.4).toFixed(2)}deg) translateY(-2px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });

    document.querySelectorAll('.magnetic').forEach((element) => {
      element.addEventListener('pointermove', (event) => {
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.06;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.06;
        element.style.transform = `translate(${x}px, ${y}px)`;
      });
      element.addEventListener('pointerleave', () => { element.style.transform = ''; });
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  transitionSurface.addEventListener('animationcancel', () => {
    navigating = false;
    transition.classList.remove('is-covering', 'is-revealing');
  });
})();
