// The nav stays in document order, even without JavaScript.
(() => {
  const menu = document.getElementById('site-menu');
  const nav = document.getElementById('nav');
  const narrow = window.matchMedia('(max-width: 980px)');

  function setMenu(open) {
    menu.hidden = !narrow.matches;
    menu.setAttribute('aria-expanded', String(open));
    nav.hidden = narrow.matches && !open;
  }

  menu.addEventListener('click', () => setMenu(nav.hidden));
  nav.addEventListener('click', event => {
    if (event.target.closest('a') && narrow.matches) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && narrow.matches && !nav.hidden) {
      setMenu(false);
      menu.focus();
    }
  });
  narrow.addEventListener('change', () => setMenu(false));
  setMenu(false);
})();
