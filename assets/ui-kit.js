const page = document.documentElement;
const themeToggle = document.querySelector('#theme-toggle');
const dialog = document.querySelector('.modal');
const dialogTitle = document.querySelector('.modal__title');
const dialogText = document.querySelector('.modal__text');
const sectionLinks = document.querySelectorAll('.nav__link');

const descriptions = {
  example: {
    title: 'Картка рослини',
    text: 'У цьому вікні можна переглянути опис рослини, залишаючись у довіднику.',
  },
  monstera: {
    title: 'Монстера',
    text: 'Кімнатна ліана з великим листям, у якому з віком з’являються розрізи й отвори.',
  },
  sansevieria: {
    title: 'Сансевієрія',
    text: 'Рослина з прямостоячим смугастим листям, відома також як тещин язик.',
  },
};

themeToggle.addEventListener('click', () => {
  const dark = page.dataset.theme !== 'dark';
  page.dataset.theme = dark ? 'dark' : 'light';
  themeToggle.textContent = dark ? 'Світла тема' : 'Темна тема';
});

function updateNavigation() {
  const section = location.hash || '#controls';
  for (const link of sectionLinks) {
    const active = link.hash === section;
    link.classList.toggle('nav__link--active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

window.addEventListener('hashchange', updateNavigation);
updateNavigation();

for (const trigger of document.querySelectorAll('[data-plant]')) {
  trigger.addEventListener('click', () => {
    const plant = descriptions[trigger.dataset.plant];
    dialogTitle.textContent = plant.title;
    dialogText.textContent = plant.text;
    dialog.classList.add('modal--open');
    dialog.showModal();
  });
}

dialog.addEventListener('click', event => {
  if (event.target.classList.contains('modal__overlay')) dialog.close();
});

dialog.addEventListener('close', () => {
  dialog.classList.remove('modal--open');
});

for (const favorite of document.querySelectorAll('[data-favorite]')) {
  favorite.addEventListener('click', () => {
    const selected = favorite.getAttribute('aria-pressed') !== 'true';
    favorite.setAttribute('aria-pressed', String(selected));
    favorite.textContent = selected ? 'У моєму списку' : 'До моїх рослин';
  });
}
