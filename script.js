const menu = document.getElementById('menu');

document.querySelector('.burger').addEventListener('click', () => menu.showModal());

// Close from the X button, a menu link, or a click on the backdrop. Escape is built in.
menu.addEventListener('click', (event) => {
  if (event.target === menu || event.target.closest('a, .menu-close')) menu.close();
});
