import { getPlants } from './services/api.js';
import { initFeedbackForm } from './ui/feedbackForm.js';
import { categories } from './data/plants.js';
import { Store } from './services/store.js';
import { renderList } from './ui/renderList.js';

let store = new Store([]);
const form = document.querySelector('#catalog-search');
const queryInput = document.querySelector('#catalog-query');
const categoryControls = document.querySelector('#catalog-category');
const list = document.querySelector('#catalog-results');
const count = document.querySelector('#catalog-count');
const dialog = document.querySelector('#plant-details');
const dialogTitle = dialog.querySelector('.modal__title');
const dialogText = dialog.querySelector('.modal__text');
let lastTrigger;

for (const { id, name } of categories) {
  const button = document.createElement('button');
  button.className = 'button button--ghost';
  button.type = 'button';
  button.dataset.category = id;
  button.setAttribute('aria-pressed', 'false');
  button.textContent = name;
  categoryControls.append(button);
}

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

categoryControls.addEventListener('click', event => {
  const button = event.target.closest('button[data-category]');
  if (!button) return;

  categoryControls.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
  state = { ...state, category: button.dataset.category };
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
async function load() {
  count.textContent = 'Завантаження рослин…';
  list.innerHTML = '<div class="alert alert--warning" role="status">Отримуємо дані з GBIF…</div>';
  try {
    const plants = await getPlants();
    store = new Store(plants);
    update();
    initFeedbackForm(document.querySelector('#feedback-form'), store.sortedByTitle());
  } catch (error) {
    count.textContent = '';
    list.innerHTML = '<div class="alert alert--error" role="alert">Не вдалося завантажити довідник.</div>';
  }
}
load();
