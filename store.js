/* 기록 저장. 지금은 휴대폰 안(IndexedDB)에 둡니다. 나중에 서버로 옮길 때는 이 파일만 바꾸면 됩니다.
   visits = 가게 방문과 메뉴 가격, photos = 줄인 사진, kv = 맛 점수와 쓰던 글 */
const store = (() => {
  let db, mem = null;
  const open = () => new Promise((ok, no) => {
    const r = indexedDB.open('food-records', 1);
    r.onupgradeneeded = () => { r.result.createObjectStore('visits', { keyPath: 'id' }); r.result.createObjectStore('photos', { keyPath: 'id' }); r.result.createObjectStore('kv'); };
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
  });
  const tx = (name, mode, fn) => new Promise((ok, no) => {
    const t = db.transaction(name, mode), q = fn(t.objectStore(name));
    t.oncomplete = () => ok(q && q.result); t.onerror = t.onabort = () => no(t.error);
  });
  return {
    get saving() { return !mem; },
    async init() {
      try { db = await open(); } catch (e) { mem = { visits: new Map(), photos: new Map(), kv: new Map() }; }
      if (db) navigator.storage?.persist?.().catch(() => {});
    },
    all: n => mem ? Promise.resolve([...mem[n].values()]) : tx(n, 'readonly', s => s.getAll()),
    get: (n, k) => mem ? Promise.resolve(mem[n].get(k)) : tx(n, 'readonly', s => s.get(k)),
    put: (n, v, k) => mem ? Promise.resolve(mem[n].set(k ?? v.id, v)) : tx(n, 'readwrite', s => n === 'kv' ? s.put(v, k) : s.put(v)),
    del: (n, k) => mem ? Promise.resolve(mem[n].delete(k)) : tx(n, 'readwrite', s => s.delete(k))
  };
})();
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

/* 사진은 긴 쪽 1600픽셀로 줄여 저장합니다 */
async function shrink(file) {
  const img = new Image(), url = URL.createObjectURL(file);
  try {
    img.src = url; await img.decode();
    const k = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return await new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(Error('사진')), 'image/jpeg', .82));
  } finally { URL.revokeObjectURL(url); }
}
const toB64 = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = () => no(r.error); r.readAsDataURL(blob); });

/* 백업 파일: 기록, 맛 점수, 사진을 한 파일에 담습니다 */
async function makeBackup() {
  const visits = await store.all('visits'), scores = await store.get('kv', 'scores') || {}, parts = [`{"app":"food-book","v":1,"visits":${JSON.stringify(visits)},"scores":${JSON.stringify(scores)},"photos":[`];
  let first = true;
  for (const id of new Set(visits.flatMap(v => v.photos))) {
    const p = await store.get('photos', id); if (!p) continue;
    parts.push(`${first ? '' : ','}{"id":"${id}","data":"${await toB64(p.blob)}"}`); first = false;
  }
  parts.push(']}'); return new Blob(parts, { type: 'application/json' });
}
const num = (v, d = 0) => Number.isFinite(+v) && +v >= 0 ? +v : d, okId = v => typeof v === 'string' && /^[\w-]{1,40}$/.test(v), txt = (v, n = 200) => typeof v === 'string' ? v.slice(0, n) : '';
function cleanVisit(v) {
  if (!v || !okId(v.id) || !THEMES[v.theme] || !/^\d{4}-\d\d-\d\d$/.test(v.date) || !Array.isArray(v.items)) return null;
  return { id: v.id, theme: v.theme, date: v.date, shop: txt(v.shop, 60), place: v.place === 'mart' ? 'mart' : 'shop', memo: txt(v.memo, 1000), photos: (v.photos || []).filter(okId), updated: num(v.updated), items: v.items.filter(i => i && okId(i.id)).map(i => ({ id: i.id, name: txt(i.name, 60), price: num(i.price), amount: num(i.amount), unit: ['p', 'g', 's'].includes(i.unit) ? i.unit : 'p', pw: num(i.pw, 10), kind: txt(i.kind, 20), cuts: (i.cuts || []).filter(c => typeof c === 'string').map(c => c.slice(0, 40)) })) };
}
async function readBackup(file) {
  let d; try { d = JSON.parse(await file.text()); } catch (e) { throw Error('백업 파일이 아니거나 내용이 깨졌습니다.'); }
  if (d.app !== 'food-book' || !Array.isArray(d.visits)) throw Error('이 앱의 백업 파일이 아닙니다.');
  const visits = d.visits.map(cleanVisit).filter(Boolean), photos = (d.photos || []).filter(p => okId(p.id) && typeof p.data === 'string');
  return { visits, photos, scores: d.scores && typeof d.scores === 'object' ? d.scores : {} };
}
async function applyBackup(b) {
  for (const p of b.photos) await store.put('photos', { id: p.id, blob: new Blob([Uint8Array.from(atob(p.data), c => c.charCodeAt(0))], { type: 'image/jpeg' }) });
  let n = 0;
  for (const v of b.visits) { const old = await store.get('visits', v.id); if (!old || num(old.updated) <= v.updated) { await store.put('visits', v); n++; } }
  const scores = await store.get('kv', 'scores') || {};
  for (const [k, v] of Object.entries(b.scores)) { const [t, c] = k.split('.'); if (THEMES[t]?.cuts[c]) scores[k] = Math.min(10, num(v)); }
  await store.put('kv', scores, 'scores'); return n;
}
