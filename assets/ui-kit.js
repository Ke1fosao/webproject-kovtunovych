const page = document.documentElement;
const themeToggle = document.querySelector('#theme-toggle');
const dialog = document.querySelector('.modal');
const dialogTitle = document.querySelector('.modal__title');
const dialogText = document.querySelector('.modal__text');
const sectionLinks = document.querySelectorAll('.nav__link');

const descriptions = {
  example: {
    title: 'Картка книжки',
    text: 'У цьому вікні можна показати короткий опис і дані про видання, залишаючись на сторінці каталогу.',
  },
  forest: {
    title: 'Лісова пісня',
    text: 'Драма-феєрія Лесі Українки про зустріч Мавки й Лукаша та зв’язок людини з природою.',
  },
  sea: {
    title: 'Майстер корабля',
    text: 'Роман Юрія Яновського про кінематографістів, будівництво вітрильника й життя в приморському місті.',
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

for (const trigger of document.querySelectorAll('[data-book]')) {
  trigger.addEventListener('click', () => {
    const book = descriptions[trigger.dataset.book];
    dialogTitle.textContent = book.title;
    dialogText.textContent = book.text;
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
    favorite.textContent = selected ? 'В обраному' : 'В обране';
  });
}
