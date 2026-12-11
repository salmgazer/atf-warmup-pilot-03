const storageKey = 'atf-warmup-pilot-03-items';
export function restore() {
  try { const saved = JSON.parse(localStorage.getItem(storageKey) || '[]'); return Array.isArray(saved) ? saved : []; }
  catch { return []; }
}
export function persist(tasks) {
  try { localStorage.setItem(storageKey, JSON.stringify(tasks)); }
  catch { return false; }
}

