import { debounce } from './utils/debounce.js';
import { readCache, writeCache, readStorage, writeStorage } from './services/cache.js';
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

const filtersKey = 'polyvnyk:filters';
const defaults = { query: '', category: '', sort: 'asc' };
let state = { ...defaults, ...readStorage(filtersKey) };
let active;
let status = 'loading';
const sort = document.querySelector('#catalog-sort');
queryInput.value = state.query;
sort.value = state.sort;
categoryControls.querySelectorAll('button').forEach(button =>
  button.setAttribute('aria-pressed', String(button.dataset.category === state.category)));

function update() {
  if (status !== 'success') return;
  const matches = store.all().filter(plant => !state.category || plant.categoryId === Number(state.category));
  const sorted = store.sortedByTitle(matches);
  if (state.sort === 'desc') sorted.reverse();
  list.innerHTML = renderList(sorted);
  count.textContent = `Результатів: ${sorted.length}`;
}

const searchLater = debounce(() => load());
queryInput.addEventListener('input', () => {
  active?.abort();
  state = { ...state, query: queryInput.value };
  writeStorage(filtersKey, state);
  searchLater();
});

categoryControls.addEventListener('click', event => {
  const button = event.target.closest('button[data-category]');
  if (!button) return;

  categoryControls.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
  state = { ...state, category: button.dataset.category };
  writeStorage(filtersKey, state);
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
sort.addEventListener('change', () => {
  state = { ...state, sort: sort.value };
  writeStorage(filtersKey, state);
  update();
});
document.querySelector('#catalog-refresh').addEventListener('click', () => load(true));
document.querySelector('#catalog-reset').addEventListener('click', () => {
  state = { ...defaults };
  writeStorage(filtersKey, null);
  queryInput.value = '';
  sort.value = state.sort;
  categoryControls.querySelectorAll('button').forEach(button =>
    button.setAttribute('aria-pressed', String(!button.dataset.category)));
  load();
});
let feedbackReady = false;

async function load(force = false) {
  active?.abort();
  const controller = new AbortController();
  active = controller;
  const key = 'polyvnyk:gbif:' + state.query.trim().toLowerCase();
  status = 'loading';
  count.textContent = 'Завантаження рослин…';
  list.innerHTML = '<div class="alert alert--warning" role="status">Отримуємо дані з GBIF…</div>';
  try {
    const cached = force ? null : readCache(key);
    const plants = cached ?? await getPlants(state.query, { signal: controller.signal });
    if (controller.signal.aborted) return;
    if (!cached) writeCache(key, plants);
    store = new Store(plants);
    status = 'success';
    update();
    if (!feedbackReady && plants.length) {
      initFeedbackForm(document.querySelector('#feedback-form'), store.sortedByTitle());
      feedbackReady = true;
    }
  } catch (error) {
    if (controller.signal.aborted || error.name === 'AbortError') return;
    status = 'error';
    count.textContent = '';
    const reason = !navigator.onLine ? 'Немає підключення до мережі.'
      : error.status === 404 ? 'Ресурс GBIF не знайдено (404).'
      : error.status ? `Помилка сервера GBIF (${error.status}).`
      : 'Не вдалося отримати відповідь від GBIF.';
    list.innerHTML = '<div class="alert alert--error" role="alert"><span></span><button type="button" class="button button--secondary">Спробувати ще раз</button></div>';
    list.querySelector('span').textContent = reason;
    list.querySelector('button').addEventListener('click', () => load(true));
  }
}
load();
