import React, { useRef, useState } from 'react';
import { Store } from './services/store.js';
import { plants, categories } from './data/plants.js';
import { PlantList } from './components/PlantList.jsx';
import { Button } from './components/Button.jsx';
import { Field } from './components/Field.jsx';
import { Modal } from './components/Modal.jsx';
import { Feedback } from './components/Feedback.jsx';

const store = new Store(plants);

function SearchField({ value, onChange }) {
  return <Field label="Назва рослини" name="query" type="search" value={value} onChange={onChange} />;
}

function CategoryFilter({ value, onChange }) {
  return <div className="kit-controls" role="group" aria-label="Категорія">
    {[{ id: '', name: 'Усі' }, ...categories].map(({ id, name }) =>
      <Button key={id} variant="ghost" aria-pressed={id === value} onClick={() => onChange(id)}>{name}</Button>)}
  </div>;
}

export function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('asc');
  const [opened, setOpened] = useState(null);
  const [status, setStatus] = useState('success');
  const trigger = useRef(null);
  const items = store.sortedByTitle(store.search(query).filter(plant => !category || plant.categoryId === category));
  if (sort === 'desc') items.reverse();

  return <main className="kit-shell">
    <header className="kit-intro">
      <h1 className="kit-intro__title">Поливник</h1>
      <p className="kit-intro__description">Довідник кімнатних рослин</p>
    </header>
    <section className="kit-panel catalog-search" aria-label="Фільтри">
      <SearchField value={query} onChange={setQuery} />
      <CategoryFilter value={category} onChange={setCategory} />
      <Field label="Сортування" name="sort" as="select" value={sort} onChange={setSort}>
        <option value="asc">А–Я</option><option value="desc">Я–А</option>
      </Field>
      <Field label="Демонстраційний стан" name="status" as="select" value={status} onChange={setStatus}>
        <option value="success">Дані доступні</option><option value="loading">Завантаження</option><option value="error">Помилка</option>
      </Field>
    </section>
    <PlantList items={items} status={status} onOpen={(plant, button) => { trigger.current = button; setOpened(plant); }} />
    {opened && <Modal plant={opened} onClose={() => { setOpened(null); trigger.current?.focus(); }} />}
    <Feedback plants={store.all()} />
    <footer><p>Навчальний проєкт · Дмитро Ковтунович</p></footer>
  </main>;
}
