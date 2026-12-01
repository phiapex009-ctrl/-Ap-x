(() => {
  const header = document.querySelector('.site-header');
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  const navLinks = [...document.querySelectorAll('.site-nav a')];

  const closeMenu = () => {
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('open');
  };

  menu.addEventListener('click', () => {
    const expanded = menu.getAttribute('aria-expanded') === 'true';
    menu.setAttribute('aria-expanded', String(!expanded));
    menu.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('open', !expanded);
  });
  navLinks.forEach(link => link.addEventListener('click', closeMenu));

  const sections = [...document.querySelectorAll('main section[id]')];
  const setActiveLink = () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
    const current = sections.reduce((active, section) => {
      if (section.getBoundingClientRect().top <= 150) return section.id;
      return active;
    }, 'home');
    navLinks.forEach(link => link.classList.toggle('active', link.hash === `#${current}`));
  };
  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();

  document.querySelectorAll('[data-accordion] .accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panel = trigger.nextElementSibling;
      trigger.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
    });
  });

  const revealItems = document.querySelectorAll('.principle, .about-grid, .about-quote, .accordion-item, .vision-pillars article, .featured-book, .reviews-inner, .quote-stage, .writing-empty, .connect-content');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => { item.classList.add('reveal'); observer.observe(item); });
  }

  const toast = document.querySelector('.toast');
  let toastTimer;
  document.querySelectorAll('[data-notice]').forEach(button => button.addEventListener('click', () => {
    toast.textContent = button.dataset.notice;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 3200);
  }));
})();
