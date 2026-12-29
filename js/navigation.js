(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (!nav) return;
  const dropdowns = [...nav.querySelectorAll('.nav-dropdown')];
  const closeDropdowns = (except = null) => dropdowns.forEach(item => {
    if (item === except) return;
    item.classList.remove('is-open');
    item.querySelector('.nav-dropdown-toggle')?.setAttribute('aria-expanded', 'false');
  });
  dropdowns.forEach(item => {
    const button = item.querySelector('.nav-dropdown-toggle');
    button?.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      closeDropdowns(item);
      item.classList.toggle('is-open', willOpen);
      button.setAttribute('aria-expanded', String(willOpen));
    });
  });
  const closeMenu = () => {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', '開啟導覽選單');
    nav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    closeDropdowns();
  };
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '關閉導覽選單' : '開啟導覽選單');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('click', e => { if (!nav.contains(e.target)) closeDropdowns(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeDropdowns(); closeMenu(); if (nav.contains(document.activeElement)) document.activeElement.blur(); }
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 800) closeMenu(); });
})();
