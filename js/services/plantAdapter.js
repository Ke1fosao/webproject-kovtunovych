const succulentFamilies = new Set(['Asphodelaceae', 'Crassulaceae', 'Cactaceae']);
const floweringFamilies = new Set(['Orchidaceae', 'Gesneriaceae']);

export function toPlant(record = {}) {
  if (!Number.isSafeInteger(record?.key)) return null;
  const name = record.canonicalName ?? record.scientificName ?? 'Назву не вказано';
  const categoryId = succulentFamilies.has(record.family) ? 2 : floweringFamilies.has(record.family) ? 3 : 1;
  return {
    id: record.key,
    name,
    scientific_name: record.scientificName ?? name,
    category_id: categoryId,
    description: record.family ? `Родина: ${record.family}.` : 'Опис відсутній.',
    image_path: null,
    created_at: null,
  };
}
