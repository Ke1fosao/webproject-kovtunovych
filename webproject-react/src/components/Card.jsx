import React from 'react';
import { Button } from './Button.jsx';

export function Card({ plant, onOpen }) {
  return <article className="card">
    <div className="card__body">
      <p className="card__meta kit-copy">{plant.scientificName}</p>
      <h2 className="card__title kit-heading">{plant.name}</h2>
      <p className="card__text kit-copy">{plant.description}</p>
    </div>
    <div className="card__footer">
      <Button variant="secondary" onClick={event => onOpen(plant, event.currentTarget)}>Докладніше</Button>
    </div>
  </article>;
}
