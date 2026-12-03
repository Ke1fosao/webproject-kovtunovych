import React from 'react';
import { Store } from './services/store.js';
import { plants } from './data/plants.js';
import { PlantList } from './components/PlantList.jsx';

const store = new Store(plants);

export function App() {
  return <main className="kit-shell">
    <header className="kit-intro">
      <h1 className="kit-intro__title">Поливник</h1>
      <p className="kit-intro__description">Довідник кімнатних рослин</p>
    </header>
    <PlantList items={store.sortedByTitle()} onOpen={plant => console.log(plant)} />
    <footer><p>Навчальний проєкт · Дмитро Ковтунович</p></footer>
  </main>;
}
