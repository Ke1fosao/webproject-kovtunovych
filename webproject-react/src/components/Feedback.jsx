import React, { useState } from 'react';
import { Field } from './Field.jsx';
import { Button } from './Button.jsx';
import { Alert } from './Alert.jsx';
import { validateFeedback } from '../utils/validate.js';

const blank = { name: '', email: '', topic: '', plantId: '', message: '' };

export function Feedback({ plants }) {
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const field = name => ({
    name, value: form[name], error: errors[name],
    onChange(value) {
      setForm(previous => ({ ...previous, [name]: value }));
      setErrors(previous => ({ ...previous, [name]: undefined, ...(name === 'topic' ? { plantId: undefined } : {}) }));
      setSuccess(false);
    },
  });

  function submit(event) {
    event.preventDefault();
    const next = validateFeedback(form, plants.map(plant => String(plant.id)));
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      event.currentTarget.elements.namedItem(first).focus();
      return;
    }
    setForm(blank);
    setSuccess(true);
  }

  return <section className="kit-panel" id="feedback">
    <h2 className="kit-panel__title kit-heading">Зворотний зв’язок</h2>
    <form className="feedback-form" noValidate onSubmit={submit}>
      <Field label="Ім’я" {...field('name')} />
      <Field label="Електронна пошта" type="email" {...field('email')} />
      <Field label="Тема" as="select" {...field('topic')}>
        <option value="">Виберіть тему</option><option value="care">Догляд</option>
        <option value="catalog">Довідник</option><option value="technical">Питання щодо сайту</option>
      </Field>
      <Field label="Рослина" as="select" {...field('plantId')}>
        <option value="">Не вибрано</option>
        {plants.map(plant => <option key={plant.id} value={plant.id}>{plant.name}</option>)}
      </Field>
      <div className="feedback-form__wide"><Field label="Повідомлення" as="textarea" rows={3} {...field('message')} /></div>
      <div className="feedback-form__wide"><Button type="submit">Перевірити звернення</Button></div>
      {success && <div className="feedback-form__wide"><Alert variant="success">Дані перевірено в браузері.</Alert></div>}
    </form>
  </section>;
}
