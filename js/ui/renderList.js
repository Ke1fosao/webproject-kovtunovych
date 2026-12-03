import { renderCard } from './renderCard.js';

export function renderList(items) {
  if (!items.length) {
    return '<div class="alert alert--warning" role="status">Нічого не знайдено. Спробуйте іншу назву або категорію.</div>';
  }

  return items.map(renderCard).join('');
}
