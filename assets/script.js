(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const opened = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(opened));
      toggle.setAttribute('aria-label', opened ? 'Закрыть меню' : 'Открыть меню');
      document.body.classList.toggle('menu-open', opened);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    }));
  }
  const page = document.body.dataset.page;
  document.querySelectorAll('[data-link]').forEach(link => {
    if (link.dataset.link === page) link.setAttribute('aria-current', 'page');
  });
})();
