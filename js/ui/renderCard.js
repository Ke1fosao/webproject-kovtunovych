import { categories } from '../data/plants.js';
import { escapeHtml } from '../utils/format.js';

export function renderCard(plant) {
  const category = categories.find(({ id }) => id === plant.categoryId)?.name ?? 'Без категорії';
  const image = /^assets\/[a-z0-9-]+\.png$/.test(plant.imagePath ?? '')
    ? `<img class="card__image" src="${escapeHtml(plant.imagePath)}" width="960" height="360" alt="">`
    : '';

  return `
    <article class="card${image ? ' card--featured' : ''}">
      ${image}
      <div class="card__body">
        <p class="card__meta kit-copy">${escapeHtml(category)}</p>
        <h2 class="card__title kit-heading">${escapeHtml(plant.name)}</h2>
        <p class="card__meta kit-copy">${escapeHtml(plant.getLabel())}</p>
        <p class="card__text kit-copy">${escapeHtml(plant.description)}</p>
      </div>
      <div class="card__footer">
        <button class="button button--secondary" type="button" data-action="open" data-id="${escapeHtml(plant.id)}"
                aria-label="Докладніше про рослину ${escapeHtml(plant.name)}">Докладніше</button>
      </div>
    </article>`;
}
