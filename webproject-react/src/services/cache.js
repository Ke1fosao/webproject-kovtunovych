const TTL = 5 * 60 * 1000;

export function readStorage(key) {
  try { return JSON.parse(localStorage.getItem(key)); }
  catch { return null; }
}

export function writeStorage(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch { /* Storage is optional. */ }
}

export function readCache(key) {
  const entry = readStorage(key);
  return Array.isArray(entry?.items) && Date.now() - entry.timestamp < TTL ? entry.items : null;
}

export function writeCache(key, items) {
  writeStorage(key, { timestamp: Date.now(), items });
}
