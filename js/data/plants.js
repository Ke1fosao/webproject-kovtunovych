export const categories = [
  { id: 1, name: 'Декоративно-листяні' },
  { id: 2, name: 'Сукуленти' },
  { id: 3, name: 'Квітучі' },
];

export const plants = [
  { id: 1, category_id: 1, name: 'Монстера', scientific_name: 'Monstera deliciosa', description: 'Кімнатна ліана з великим листям, яке з віком стає розсіченим.', image_path: 'assets/monstera.png', created_at: '2026-11-30' },
  { id: 2, category_id: 2, name: 'Сансевієрія', scientific_name: 'Dracaena trifasciata', description: 'Рослина з прямостоячим смугастим листям.', image_path: 'assets/sansevieria.png', created_at: '2026-11-29' },
  { id: 3, category_id: 1, name: 'Фікус еластичний', scientific_name: 'Ficus elastica', description: 'Має великі, щільні та блискучі листки.', image_path: null, created_at: '2026-10-20' },
  { id: 4, category_id: 3, name: 'Фаленопсис', scientific_name: 'Phalaenopsis amabilis', description: 'Орхідея з квітами, що нагадують метеликів.', image_path: null, created_at: '2026-11-06' },
  { id: 5, category_id: 1, name: 'Епіпремнум золотистий', scientific_name: 'Epipremnum aureum', description: 'Витка рослина із серцеподібним листям і світлими плямами.', image_path: null, created_at: '2026-11-11' },
  { id: 6, category_id: 2, name: 'Алое вера', scientific_name: 'Aloe vera', description: 'Сукулент із розеткою м’ясистого листя.', image_path: null, created_at: '2026-11-04' },
  { id: 7, category_id: 3, name: 'Спатифілум', scientific_name: 'Spathiphyllum wallisii', description: 'Рослина з темним листям і білим покривалом навколо суцвіття.', image_path: null, created_at: '2026-10-15' },
  { id: 8, category_id: 1, name: 'Калатея', scientific_name: 'Goeppertia makoyana', description: 'Кімнатна рослина з виразним візерунком на листі.', image_path: null, created_at: '2026-10-28' },
];
