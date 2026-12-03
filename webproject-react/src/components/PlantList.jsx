import React from 'react';
import { Card } from './Card.jsx';
import { Alert } from './Alert.jsx';

export function PlantList({ items, onOpen }) {
  if (!items.length) return <Alert>Нічого не знайдено.</Alert>;
  return <section className="catalog-results">{items.map(plant =>
    <Card key={plant.id} plant={plant} onOpen={onOpen} />)}</section>;
}
