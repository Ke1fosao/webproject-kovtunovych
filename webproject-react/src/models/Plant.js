import { normalizeSearch } from '../utils/format.js';

const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;

export class Plant {
  #id;

  constructor({ id, category_id, name, scientific_name, description, image_path, created_at }) {
    this.#id = id;
    this.categoryId = category_id;
    this.name = name;
    this.scientificName = scientific_name;
    this.description = description;
    this.imagePath = image_path;
    this.createdAt = created_at;
  }

  get id() {
    return this.#id;
  }

  matches(query) {
    const text = normalizeSearch(query);
    return [this.name, this.scientificName].some(name => normalizeSearch(name).includes(text));
  }

  isNew(now = new Date()) {
    if (!this.createdAt) return false;
    const age = now.getTime() - Date.parse(this.createdAt);
    return age >= 0 && age <= THIRTY_DAYS;
  }

  getLabel() {
    return this.scientificName;
  }

  static fromObject(obj) {
    return new this(obj);
  }
}

export class IllustratedPlant extends Plant {
  getLabel() {
    return `${super.getLabel()} · Ілюстровано`;
  }
}
