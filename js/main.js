import { initFeedbackForm } from './ui/feedbackForm.js';
import { categories, plants } from './data/plants.js';
import { Store } from './services/store.js';
import { renderList } from './ui/renderList.js';

const store = new Store(plants);
const form = document.querySelector('#catalog-search');
const queryInput = document.querySelector('#catalog-query');
const categorySelect = document.querySelector('#catalog-category');
const list = document.querySelector('#catalog-results');
const count = document.querySelector('#catalog-count');
const dialog = document.querySelector('#plant-details');
const dialogTitle = dialog.querySelector('.modal__title');
const dialogText = dialog.querySelector('.modal__text');
let lastTrigger;

categorySelect.append(...categories.map(({ id, name }) => new Option(name, id)));

let state = { query: '', category: '' };

function update() {
  const matches = store.search(state.query)
    .filter(plant => !state.category || plant.categoryId === Number(state.category));
  const sorted = store.sortedByTitle(matches);
  list.innerHTML = renderList(sorted);
  count.textContent = `Результатів: ${sorted.length}`;
}

queryInput.addEventListener('input', () => {
  state = { ...state, query: queryInput.value };
  update();
});

categorySelect.addEventListener('change', () => {
  state = { ...state, category: categorySelect.value };
  update();
});

form.addEventListener('submit', event => event.preventDefault());

list.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const { action, id } = button.dataset;
  if (action !== 'open') return;
  const plant = store.byId(id);
  if (!plant) return;

  lastTrigger = button;
  dialogTitle.textContent = plant.name;
  dialogText.textContent = plant.description;
  dialog.classList.add('modal--open');
  dialog.showModal();
});

dialog.addEventListener('click', event => {
  if (event.target.classList.contains('modal__overlay')) dialog.close();
});
dialog.addEventListener('close', () => {
  dialog.classList.remove('modal--open');
  const target = lastTrigger?.isConnected ? lastTrigger : queryInput;
  target.focus({ preventScroll: true });
  lastTrigger = undefined;
});

update();
initFeedbackForm(document.querySelector('#feedback-form'), store.sortedByTitle());
