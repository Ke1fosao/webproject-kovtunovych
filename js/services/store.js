import { categories } from '../data/plants.js';
import { IllustratedPlant, Plant } from '../models/Plant.js';

export class Store {
  #items;

  constructor(items) {
    this.#items = items.map(item =>
      item.image_path ? IllustratedPlant.fromObject(item) : Plant.fromObject(item)
    );
  }

  all() {
    return [...this.#items];
  }

  search(query) {
    return this.#items.filter(plant => plant.matches(query));
  }

  byCategory(categoryId) {
    return this.#items.filter(plant => plant.categoryId === Number(categoryId));
  }

  byId(id) {
    return this.#items.find(plant => plant.id === Number(id));
  }

  sortedByTitle(items = this.#items) {
    return [...items].sort((a, b) => a.name.localeCompare(b.name, 'uk'));
  }

  countByCategory() {
    const names = new Map(categories.map(({ id, name }) => [id, name]));
    const counts = this.#items.reduce((result, { categoryId }) => {
      const name = names.get(categoryId) ?? 'Без категорії';
      result.set(name, (result.get(name) ?? 0) + 1);
      return result;
    }, new Map());
    return Object.fromEntries(counts);
  }
}
