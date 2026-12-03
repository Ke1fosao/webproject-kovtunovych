import { toPlant } from './plantAdapter.js';

const endpoint = 'https://api.gbif.org/v1/species/search';

export async function getPlants(query = '', { signal, url = endpoint } = {}) {
  const request = new URL(url);
  request.search = new URLSearchParams({
    q: query.trim() || 'Monstera', rank: 'SPECIES', higherTaxonKey: '6',
    status: 'ACCEPTED', limit: '24',
  });
  const response = await fetch(request, { signal });
  if (!response.ok) {
    throw Object.assign(new Error(`HTTP ${response.status}`), { status: response.status });
  }
  const payload = await response.json();
  if (!Array.isArray(payload.results)) throw new Error('Некоректна відповідь API');
  return payload.results.map(toPlant).filter(Boolean);
}
