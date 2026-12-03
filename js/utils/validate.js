const topics = ['care', 'catalog', 'technical'];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;

export function validateFeedback(
  { name = '', email = '', topic = '', plantId = '', message = '' },
  plantIds
) {
  const errors = {};

  if (!name.trim()) errors.name = 'Вкажіть своє ім’я.';
  else if (name.trim().length < 2) errors.name = 'Введіть щонайменше 2 символи.';

  if (!email.trim()) errors.email = 'Вкажіть електронну пошту.';
  else if (!emailPattern.test(email.trim())) errors.email = 'Введіть повну адресу, наприклад name@example.org.';

  if (!topics.includes(topic)) errors.topic = 'Виберіть тему звернення.';
  if (topic === 'care' && !plantIds.includes(plantId)) {
    errors.plantId = 'Для питання про догляд виберіть рослину з довідника.';
  }

  if (!message.trim()) errors.message = 'Напишіть повідомлення.';
  else if (message.trim().length < 15) errors.message = 'Введіть щонайменше 15 символів.';

  return errors;
}
