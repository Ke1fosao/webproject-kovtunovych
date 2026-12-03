import { validateFeedback } from '../utils/validate.js';

export function initFeedbackForm(form, plants) {
  const fields = [...form.querySelectorAll('.field__input')];
  const select = form.elements.namedItem('plantId');
  const status = form.querySelector('#feedback-status');
  const plantIds = plants.map(plant => String(plant.id));

  select.append(...plants.map(plant => new Option(plant.name, plant.id)));

  function setError(field, message = '') {
    field.closest('.field').classList.toggle('field--invalid', Boolean(message));
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    const error = form.querySelector('#' + field.id + '-error');
    error.textContent = message;
    error.hidden = !message;
  }

  form.addEventListener('input', event => {
    if (!fields.includes(event.target)) return;
    setError(event.target);
    if (event.target.name === 'topic') setError(select);
    status.replaceChildren();
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    status.replaceChildren();
    const data = Object.fromEntries(new FormData(form));
    const errors = validateFeedback(data, plantIds);
    for (const field of fields) setError(field, errors[field.name]);

    const firstInvalid = fields.find(field => errors[field.name]);
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    console.log('Дані звернення:', data);
    form.reset();
    const message = document.createElement('p');
    message.className = 'alert alert--success kit-copy';
    message.textContent = 'Звернення пройшло перевірку. У демонстраційній формі дані залишаються в браузері.';
    status.append(message);
    status.focus();
  });
}
