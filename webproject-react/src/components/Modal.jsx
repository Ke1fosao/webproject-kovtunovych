import React, { useEffect, useRef } from 'react';
import { Button } from './Button.jsx';

export function Modal({ plant, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, []);

  return <dialog className="modal modal--open" ref={ref} aria-labelledby="plant-title" onClose={onClose}>
    <div className="modal__overlay" onClick={() => ref.current.close()} aria-hidden="true" />
    <div className="modal__window">
      <h2 className="modal__title kit-heading" id="plant-title">{plant.name}</h2>
      <p className="modal__text kit-copy">{plant.description}</p>
      <form className="modal__close" method="dialog"><Button type="submit" autoFocus>Закрити</Button></form>
    </div>
  </dialog>;
}
