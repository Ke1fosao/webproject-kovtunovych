import { categories, plants } from './data/plants.js';
import { Store } from './services/store.js';
import { renderList } from './ui/renderList.js';

const store = new Store(plants);
const form = document.querySelector('#catalog-search');
const categorySelect = document.querySelector('#catalog-category');
const list = document.querySelector('#catalog-results');
const count = document.querySelector('#catalog-count');
const dialog = document.querySelector('#plant-details');
const dialogTitle = dialog.querySelector('.modal__title');
const dialogText = dialog.querySelector('.modal__text');

categorySelect.append(...categories.map(({ id, name }) => new Option(name, id)));

function showResults(items) {
  const sorted = store.sortedByTitle(items);
  list.innerHTML = renderList(sorted);
  count.textContent = `Результатів: ${sorted.length}`;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(form);
  const query = fields.get('query');
  const category = fields.get('category');
  const matches = category
    ? store.byCategory(category).filter(plant => plant.matches(query))
    : store.search(query);
  showResults(matches);
});

list.addEventListener('click', event => {
  const button = event.target.closest('button[data-id]');
  if (!button) return;
  const plant = store.byId(button.dataset.id);
  if (!plant) return;

  dialogTitle.textContent = plant.name;
  dialogText.textContent = plant.description;
  dialog.classList.add('modal--open');
  dialog.showModal();
});

dialog.addEventListener('click', event => {
  if (event.target.classList.contains('modal__overlay')) dialog.close();
});
dialog.addEventListener('close', () => dialog.classList.remove('modal--open'));

showResults(store.all());
console.log('countByCategory()', store.countByCategory());
