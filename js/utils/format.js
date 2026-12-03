export function normalizeSearch(value) {
  return value.trim().normalize('NFC').toLocaleLowerCase('uk');
}

const htmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, symbol => htmlEntities[symbol]);
}
