// Opens and closes the menu behind the three-line button (shared by all pages).
{
  const button = document.querySelector('.burger');
  const menu = document.getElementById('site-menu');

  function setOpen(open) {
    menu.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  }

  button.addEventListener('click', () => setOpen(menu.hidden));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('click', e => { if (!e.target.closest('.site-nav')) setOpen(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !menu.hidden) { setOpen(false); button.focus(); }
  });
}
