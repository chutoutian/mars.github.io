const burger = document.querySelector('.navbar-burger');
const menu = document.getElementById('research');
burger.addEventListener('click', event => {
  event.preventDefault();
  const open = menu.classList.toggle('is-active');
  burger.classList.toggle('is-active', open);
  burger.setAttribute('aria-expanded', String(open));
});
