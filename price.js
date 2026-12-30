/* 가격 비교 규칙
   세트: 판매가 ÷ 재료값(들어 있는 부위의 시세 평균 × 무게)을 내 기록의 가운데 값과 비교
   단품: 같은 부위의 100g 값을 내 기록의 가운데 값과 비교
   가운데 값보다 10% 넘게 낮으면 싼 편, 10% 넘게 높으면 비싼 편. 같은 조건 기록이 3건 모여야 판정합니다. */
const won = n => Math.round(n).toLocaleString('ko-KR') + '원';
const man = n => n >= 10000 ? (n / 10000).toFixed(1).replace(/\.0$/, '') + '만원' : won(n);
const cutOf = (t, id) => THEMES[t].cuts[id] || { name: id.replace(/^x:/, ''), c: '#9FB0B7', f: 0, b: null };
const mid = c => c.lo ? (c.lo + c.hi) / 2 : 0;
const marketText = c => !c.lo ? '시세를 찾지 못했습니다' : c.lo === c.hi ? won(c.lo) : c.lo.toLocaleString('ko-KR') + '~' + won(c.hi);
const grams = it => it.unit === 'p' ? it.amount * (it.pw || 10) : it.unit === 'g' ? it.amount : 0;
const UNIT = { p: '피스', g: 'g', s: '인분' };
const amountText = it => it.unit === 'p' ? it.amount + '피스' : it.unit === 'g' ? it.amount + 'g' : it.amount + '인분';
function perText(it) {
  if (!it.price || !it.amount) return '';
  return it.unit === 'g' ? '100g에 ' + won(it.price / it.amount * 100) : (it.unit === 'p' ? '피스당 ' : '1인분 ') + won(it.price / it.amount);
}
function worth(t, it) {
  const has = it.cuts.filter(c => mid(cutOf(t, c))), g = grams(it);
  return { value: has.length && g ? has.reduce((a, c) => a + mid(cutOf(t, c)), 0) / has.length / 100 * g : 0, skip: it.cuts.filter(c => !mid(cutOf(t, c))).map(c => cutOf(t, c).name) };
}
/* 비교할 값과, 같은 조건끼리 묶는 이름표 */
function measure(t, place, it) {
  if (!it.price || !it.amount || !it.cuts.length) return null;
  const one = it.cuts.length === 1, tail = [place, it.kind || '', one ? it.cuts[0] : 'set'].join('|');
  if (it.unit === 's') return { key: 's|' + tail, v: it.price / it.amount, how: '1인분 값' };
  const g = grams(it); if (!g) return null;
  if (one) return { key: 'g|' + tail, v: it.price / g * 100, how: '100g 값' };
  const w = worth(t, it).value; return w ? { key: 'r|' + tail, v: it.price / w, how: '재료값 대비 가격' } : null;
}
const median = a => { const b = [...a].sort((x, y) => x - y), h = b.length >> 1; return b.length % 2 ? b[h] : (b[h - 1] + b[h]) / 2; };
/* 고치는 중인 기록은 저장된 자신을 빼고 지금 값으로 넣어 계산합니다 */
function judge(visits, t, place, it) {
  const m = measure(t, place, it); if (!m) return { n: 0 };
  const vs = [m.v];
  for (const v of visits) if (v.theme === t) for (const o of v.items) if (o.id !== it.id) { const x = measure(t, v.place, o); if (x && x.key === m.key) vs.push(x.v); }
  if (vs.length < 3) return { n: vs.length, m };
  const x = m.v / median(vs);
  return { n: vs.length, m, x, tag: x < .9 ? 'low' : x > 1.1 ? 'high' : 'mid' };
}
const TAG = { low: '싼 편', mid: '보통', high: '비싼 편' };
/* 내 기록이 모자랄 때 쓰는 온라인 시세 비교. 단품만 하고, 시세와 어종·등급이 다르면 하지 않습니다.
   식당 값은 시세보다 높은 것이 보통이라 이름표(side)를 붙이지 않습니다. */
const SIDE = { below: '시세보다 낮음', near: '시세와 비슷', above: '시세보다 높음' };
const sameKind = (t, it, c) => !it.kind || (t === 'tuna' ? !c.kind || it.kind === c.kind : t === 'beef' ? /1/.test(it.kind) : it.kind === { pork: '국내산', lamb: '램' }[t] || t === 'bangeo' && it.kind !== '부시리' || t === 'gwang' && it.kind.startsWith('양식'));
function market(t, place, it) {
  const c = it.cuts.length === 1 && cutOf(t, it.cuts[0]), g = grams(it);
  if (!c || !c.lo || !g || !it.price || !sameKind(t, it, c)) return null;
  const v = it.price / g * 100, one = c.lo === c.hi, lo = one ? c.lo * .9 : c.lo, hi = one ? c.hi * 1.1 : c.hi, side = v < lo ? 'below' : v > hi ? 'above' : 'near';
  return { v, off: Math.round(Math.abs(side === 'below' ? 1 - v / c.lo : v / c.hi - 1) * 100), side: place === 'mart' ? side : '', raw: side };
}
/* 판정 아래 한 줄 설명 */
function why(t, place, it, j) {
  if (!it.cuts.length) return '들어 있는 부위를 골라 주세요.';
  if (!it.price || !it.amount) return '가격과 양을 넣으면 바로 비교합니다.';
  const w = worth(t, it), out = [];
  const m1 = market(t, place, it), c1 = cutOf(t, it.cuts[0]);
  if (m1) out.push((it.unit === 'g' ? '' : `100g으로 치면 ${won(m1.v)}입니다. `) + `온라인 시세는 100g에 ${marketText(c1)}` + (m1.raw === 'near' ? '이고, 이 값과 비슷합니다.' : m1.raw === 'below' ? `이고, 이보다 ${m1.off}% 낮습니다.` : `이고, 이보다 ${m1.off}% 높습니다.`) + (place === 'shop' && m1.raw === 'above' ? ' 식당 값은 시세보다 높은 것이 보통입니다.' : ''));
  else if (it.cuts.length === 1 && c1.lo && grams(it)) out.push(`온라인 시세는 ${t === 'beef' ? '한우 1등급 이상' : t === 'tuna' ? c1.kind : { bangeo: '방어', gwang: '양식 광어', pork: '국내산 돼지고기', lamb: '수입 램' }[t]} 값이라 ${it.kind} 값과는 비교하지 않습니다.`);
  else if (w.value && it.cuts.length > 1) out.push(`온라인 시세로 약 ${man(w.value)}어치입니다.` + (w.skip.length ? ` 시세가 없는 ${w.skip.join('·')} 부위는 뺐습니다.` : ''));
  else if (it.unit === 's') out.push('무게를 모르면 같은 조건의 1인분 값끼리만 비교합니다.');
  else if (it.cuts.length > 1) out.push('고른 부위의 시세가 없어 비교하지 못합니다.');
  if (j.tag) out.push(`같은 조건 기록 ${j.n}건의 가운데 값과 비교했습니다.`);
  else if (j.m) out.push(`같은 조건 기록이 3건 모이면 싼 편인지 알려 드립니다. 지금 ${j.n}건째입니다.`);
  return out.join(' ');
}
