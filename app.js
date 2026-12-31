const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const pad2 = n => String(n).padStart(2, '0'), today = () => { const d = new Date(); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; };
const dayText = s => { const [y, m, d] = s.split('-').map(Number); return (y === new Date().getFullYear() ? '' : y + '년 ') + `${m}월 ${d}일`; };
const PLACE = { shop: '식당', mart: '마트·온라인' };

/* 화면이 기억하는 것 */
const S = { theme: 'tuna', shop: 0, look: {}, face: 'front', page: 'cut', arg: '', sel: { tuna: 'chu', bangeo: 'bae', gwang: 'jineu', beef: 'kkot', pork: 'samgyeop', lamb: 'french' }, view: 'side', map: 0, q: '', w: 50, from: '', visits: [], scores: {}, draft: null, cq: '', allCuts: false, urls: new Map() };
const T = () => THEMES[S.theme], meat = () => !['tuna', 'bangeo', 'gwang'].includes(S.theme), scoreOf = (t, id) => S.scores[t + '.' + id] ?? THEMES[t].cuts[id]?.s;
const go = (page, arg = '') => { location.hash = `#${S.theme}-${page}${arg ? '-' + arg : ''}`; };
let toastTimer; const toast = m => { $('.toast')?.remove(); document.body.insertAdjacentHTML('beforeend', `<div class="toast" role="status">${esc(m)}</div>`); clearTimeout(toastTimer); toastTimer = setTimeout(() => $('.toast')?.remove(), 3000); };

/* 되묻는 창 */
const ask = (text, yes) => new Promise(ok => {
  document.body.insertAdjacentHTML('beforeend', `<dialog class="ask"><p>${esc(text)}</p><div class="two" style="grid-template-columns:1fr 1fr"><button type="button" class="btn">취소</button><button type="button" class="btn main">${yes}</button></div></dialog>`);
  const d = $('dialog.ask'); d.addEventListener('close', () => { d.remove(); ok(d.returnValue === 'yes'); }); $$('button', d).forEach(b => b.onclick = () => d.close(b.matches('.main') ? 'yes' : '')); d.showModal();
});

/* 공통 조각 */
const head = title => `<div class="band"><div class="top"><h1>${title}</h1><button class="icon" data-do="find" aria-label="부위 찾기">${ic(I.search)}</button><button class="btn main add" data-do="add">${ic(I.plus, 20, 2)}가격 넣기</button></div><div class="themes">${Object.values(THEMES).map(t => `<a href="#${t.id}-${S.page === 'c' ? 'cut' : S.page}"${t.id === S.theme ? ' aria-current="true"' : ''}>${t.name}</a>`).join('')}</div>`;
const nav = () => `<nav aria-label="${T().name} 메뉴">${[['cut', '부위', meat() ? I.meat : I.cut], ['taste', '맛', I.taste], ['pick', '고르기', I.check], ['kind', T().kindTab, meat() ? I.kind : I.fish], ['price', '가격', I.price]].map(([p, n, d]) => { const on = p === S.page || p === 'price' && S.page === 'compare'; return `<a href="#${S.theme}-${p}"${on ? ' aria-current="page"' : ''}>${ic(d)}<span>${n}</span></a>`; }).join('')}</nav>`;
const bars = (c, one) => `<div class="bars${one ? ' one' : ''}">${AXES.map((a, i) => `<div class="bar">${a}<span role="img" aria-label="5점 중 ${c.b[i]}점">${[1, 2, 3, 4, 5].map(v => `<i${v <= c.b[i] ? ' class="on"' : ''}></i>`).join('')}</span></div>`).join('')}</div>`;
const step = (name, value, label, mode = 'numeric') => `<div class="step"><button type="button" data-step="${name}" data-dir="-1" aria-label="${label} 줄이기">${ic(I.minus, 20, 2)}</button><input data-num="${name}" inputmode="${mode}" autocomplete="off" aria-label="${label}" value="${value}" placeholder="0"><button type="button" data-step="${name}" data-dir="1" aria-label="${label} 늘리기">${ic(I.plus, 20, 2)}</button></div>`;
const sources = (more = '', src = []) => `<details><summary>자료와 출처</summary>${more ? `<p>${more}</p>` : ''}<p>맛 막대와 처음 점수는 참고용 초안입니다. 드셔 보고 점수를 고치시면 세트 비교에 반영됩니다. 부위 경계와 이름은 가게마다 다를 수 있습니다.</p><p>시세는 ${T().day || PRICE_DAY}에 확인한 ${T().priceNote}입니다.</p><ul>${T().src.concat(src).map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ul></details>`;

const PAGES = {};
/* 부위: 그림에서 고르기 */
PAGES.cut = () => {
  const t = T(), id = S.sel[S.theme], c = t.cuts[id], r = t.regions.find(r => r.id === c.region) || t.regions[0], view = t.views.some(v => v[0] === S.view) ? S.view : 'side';
  const cols = t.regions.length > 8 ? 5 : t.regions.length > 6 ? 4 : t.regions.length;
  const pic = v => ART[S.theme][v](r.id), here = pic(view), seen = here.includes(`data-r="${r.id}"`) ? 0 : t.views.find(v => pic(v[0]).includes(`data-r="${r.id}"`));
  return head('음식') + `<div class="art">${here}${seen ? `<p class="tiny">${r.name}${josa(r.name, '은', '는')} ${seen[1]} 그림에 나옵니다.</p>` : ''}</div><div class="turn">${t.views.map(v => `<button data-view="${v[0]}" aria-pressed="${v[0] === view}">${v[1]}</button>`).join('')}</div></div>${CUT3D[S.theme] ? `<a class="to3d" href="#${S.theme}-body">${ic(I.cube, 22)}<span><b>3D로 잘라 보기</b>통째에서 마트 포장까지 잘라 보기</span>${ic(I.right, 18, 2)}</a>` : ''}
<div class="tabs" style="grid-template-columns:repeat(${cols},1fr)">${t.regions.map(x => `<button data-r="${x.id}"${x.id === 'steak' ? ' class="all"' : ''} aria-pressed="${x.id === r.id}">${x.name}</button>`).join('')}</div>
<div class="box">${r.cuts.length > 1 ? `<div class="chips slide">${r.cuts.map(k => `<button class="chip" data-cut="${k}" aria-pressed="${k === id}">${t.cuts[k].name}</button>`).join('')}</div>` : ''}
<div class="row"><div><h2 class="name">${c.name}</h2><p class="sub">${c.alt}${meat() ? '' : ' · ' + c.where}</p><p class="cost">${c.lo ? `<span class="tiny">시세 100g</span> <b class="num">${marketText(c)}</b>` : `<span class="tiny">${marketText(c)}</span>`}</p></div></div>
${faces(S.theme, id)}<p>${c.d}</p>${bars(c)}
<div class="two even"><a class="btn" href="#${S.theme}-pick-${id}">고르는 법${ic(I.right, 18, 2)}</a><a class="btn" href="#${S.theme}-c-${id}">자세히${ic(I.right, 18, 2)}</a></div>${S.theme === 'tuna' ? hues(id) : ''}</div>`;
};
/* 한 줄 가격 그림: 온라인 시세 띠 위에 내 단품 기록을 점으로 찍습니다 */
const singles = (t, id) => S.visits.filter(v => v.theme === t).flatMap(v => v.items.filter(i => i.cuts.length === 1 && i.cuts[0] === id && i.price && grams(i)).map(i => ({ v, i, p: i.price / grams(i) * 100 })));
function ruler(t, id, now) {
  const base = cutOf(t, id), c = !now || sameKind(t, now, base) ? base : { c: base.c }, recs = singles(t, id).filter(r => now ? r.i.id !== now.id && r.i.kind === now.kind : !base.lo || sameKind(t, r.i, base)), n = now && now.price && grams(now) ? now.price / grams(now) * 100 : 0;
  const all = [...recs.map(r => r.p), ...(c.lo ? [c.lo, c.hi] : []), ...(n ? [n] : [])], lo = Math.min(...all), hi = Math.max(...all);
  if (all.length < 2 || hi === lo || !recs.length && !n) return '';
  const at = v => (3 + 94 * (v - lo) / (hi - lo)).toFixed(1), has = p => recs.some(r => r.v.place === p);
  return `<div class="ruler" role="img" aria-label="100g 값 비교. ${c.lo ? '온라인 시세 ' + marketText(c) + ', ' : ''}내 기록 ${recs.length}건${n ? ', 지금 ' + won(n) : ''}"><div>${c.lo ? `<i style="left:${at(c.lo)}%;width:${Math.max(1.5, at(c.hi) - at(c.lo))}%"></i>` : ''}${recs.map(r => `<b class="${r.v.place}" style="left:${at(r.p)}%"></b>`).join('')}${n ? `<b class="now" style="left:${at(n)}%"></b>` : ''}</div><p class="row tiny num"><span>${won(lo)}</span><span>${won(hi)}</span></p><p class="legend">${c.lo ? '<span><i class="band"></i>온라인 시세</span>' : ''}${has('mart') ? '<span><i class="mart"></i>내 기록(마트·온라인)</span>' : ''}${has('shop') ? '<span><i class="shop"></i>내 기록(식당)</span>' : ''}${n ? '<span><i class="now"></i>지금 값</span>' : ''}</p></div>`;
}
/* 맛 막대가 가장 가까운 부위 세 곳 */
const alike = (t, id) => { const cs = THEMES[t].cuts, b = cs[id].b; return Object.keys(cs).filter(k => k !== id).map(k => ({ k, d: Math.hypot(...cs[k].b.map((x, i) => x - b[i])) + (cs[k].lo ? 0 : .3) })).sort((x, y) => x.d - y.d).slice(0, 3).map(x => x.k); };
function alikeRow(t, id, k) {
  const c = THEMES[t].cuts[id], o = THEMES[t].cuts[k], off = c.lo && o.lo && o.lo !== c.lo && t !== 'bangeo' ? Math.round((mid(o) / mid(c) - 1) * 100) : 0;
  return `<a class="near" href="#${t}-c-${k}">${slice(t, k, 56)}<span><b>${o.name}</b><span class="sub">${o.lo ? '시세 100g ' + marketText(o) : '시세 없음'}</span></span>${Math.abs(off) >= 5 ? `<span class="tag ${off < 0 ? 'low' : 'mid'}">${Math.abs(off)}% ${off < 0 ? '저렴' : '비쌈'}</span>` : ''}</a>`;
}
/* 부위 상세 */
PAGES.c = () => {
  const t = T(), id = t.cuts[S.arg] ? S.arg : S.sel[S.theme], c = t.cuts[id]; S.sel[S.theme] = id;
  const mine = S.visits.filter(v => v.theme === S.theme).flatMap(v => v.items.filter(i => i.cuts.length === 1 && i.cuts[0] === id).map(i => ({ v, i }))).sort((a, b) => b.v.date.localeCompare(a.v.date));
  const all1 = singles(S.theme, id), cheap = all1.length > 1 && all1.reduce((a, b) => b.p < a.p ? b : a);
  return `<div class="band hero"><a class="icon" style="margin-left:-10px" href="#${S.theme}-cut" data-do="back" aria-label="뒤로">${ic(I.back)}</a><div class="row"><div><p class="where">${esc(c.kind || t.name)} · ${c.where}</p><h1>${c.name}</h1><p class="sub">${c.alt}</p></div>${slice(S.theme, id, 112)}</div><p style="margin-top:14px">${c.d}</p></div>
<div class="box">${faces(S.theme, id)}${c.more ? `<dl class="more">${c.more.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}${S.theme === 'tuna' ? hues(id) : grownOf(id)}<div class="rule" style="display:grid;gap:14px"><h2>맛 특징</h2>${bars(c, 1)}</div><div class="row rule"><div><h2>내 맛 점수</h2><p class="tiny">세트 비교에 이 점수를 씁니다</p></div><div class="score">${step('score:' + id, scoreOf(S.theme, id).toFixed(1), '맛 점수', 'decimal')}</div></div>
${CUT3D[S.theme] ? `<a class="btn" href="#${S.theme}-body-${id}">${ic(I.cube, 20)}3D로 자르고 포장하는 모습</a>` : ''}<a class="btn" href="#${S.theme}-pick-${id}">${c.name} 고르는 법${ic(I.right, 18, 2)}</a>
<div class="rule" style="display:grid;gap:10px"><h2>가격</h2><div class="row"><span>온라인 시세 100g</span><strong class="num">${marketText(c)}</strong></div>${c.lo ? `<p class="tiny">${c.note || t.priceNote + '입니다.'}</p>` : c.note ? `<p class="tiny">${c.note}</p>` : ''}
${ruler(S.theme, id)}<div class="row"><span>내 단품 기록</span><strong>${mine.length}건</strong></div>${cheap ? `<p class="tipbox">가장 싸게 산 기록은 ${dayText(cheap.v.date)}${cheap.v.shop ? ' ' + esc(cheap.v.shop) : ' ' + PLACE[cheap.v.place]}${cheap.i.kind ? '의 ' + esc(cheap.i.kind) : ''}, 100g에 ${won(cheap.p)}입니다.</p>` : ''}${mine.slice(0, 5).map(({ v, i }) => itemRow(v, i, dayText(v.date) + (v.shop ? ' · ' + v.shop : ''))).join('')}${mine.length < 3 ? '<p class="tiny">단품 기록이 3건 모이면 싼 편인지 알려 드립니다.</p>' : ''}</div>
<div class="rule"><h2>맛이 비슷한 부위</h2><p class="tiny" style="margin:2px 0 6px">맛 막대가 가까운 순서입니다. 오른쪽은 온라인 시세 차이입니다.</p>${alike(S.theme, id).map(k => alikeRow(S.theme, id, k)).join('')}</div>${S.theme === 'tuna' ? sources(hueNote, HUE_SRC) : sources(grownOf(id) && grownNote)}</div>
<div class="save" style="margin-top:auto"><button class="btn main big" data-do="add" data-with="${id}">이 부위 가격 넣기</button></div>`;
};
/* 부위 찾기: 모든 분야를 한꺼번에 찾습니다. 다르게 부르는 이름도 찾습니다 */
const ALSO = { aka: '아카미', chu: '츄도로 추도로', oto: '오토로', akami: '아카미', mek: '메카', kama: '가마토로', toma: '뼈등심 토마호크', lbone: 'L본 엘본 스트립', porter: '포터 하우스', kkot: '새우살 알등심 립아이', chaekkeut: '뉴욕 스트립', ansim: '필레 텐더로인', buchae: '낙엽살', eopjin: '우삼겹', chadol: '차돌', kkotgalbi: '꽃갈비살', yangmeori: '양지 국거리', arong: '아롱', gama: '목살', jineu: '엔가와 엔삐라 지느러미', seodeori: '매운탕 서덜 뼈', gabeuri: '등심덧살', galmaegi: '횡격막', deunggalbi: '쪽갈비 백립', french: '양갈비 프렌치렉 램랙', shoulder: '양갈비 숄더렉 램찹', moksim: '알등심 목등심', tbone: 'T본 티본 램찹 로인', satae: '램생크 생크' };
function found(q) {
  const rows = Object.values(THEMES).map(t => [t, Object.entries(t.cuts).filter(([k, c]) => !q || [c.name, c.alt, c.where, c.use, ALSO[k]].join(' ').includes(q))]).filter(x => x[1].length);
  return rows.map(([t, cs]) => `<h2>${t.name}</h2>${cs.map(([k, c]) => `<button class="near" data-goto="${t.id}-c-${k}">${slice(t.id, k, 56)}<span><b>${c.name}</b><span class="sub">${c.alt}</span></span>${ic(I.right, 18, 2)}</button>`).join('')}`).join('') || `<p class="none">'${esc(q)}' 부위를 찾지 못했습니다.</p>`;
}
/* 부위 한 덩이를 세 방향으로: 정면(자른 면), 측면, 마트에서 파는 모습. S.face에 마지막으로 고른 것을 기억합니다 */
const FACES = { front: '정면', side: '측면', mart: '마트 포장' };
const faceSrc = (t, id, f) => f === 'front' ? slabSrc(t, id) : `v/${t}-${id}-${f}.webp`;
/* 뼈가 보이는 부위: 그림 아래에 색 설명을 붙입니다 */
const BONED = { tuna: ['kama', 'tail', 'mek'], bangeo: ['gama', 'kkori'], beef: ['toma', 'lbone', 'tbone', 'porter', 'kkotgalbi', 'bon', 'cham', 'maguri', 'apsa'], pork: ['galbi', 'deunggalbi'], lamb: ['french', 'shoulder', 'tbone', 'dari', 'satae'] };
function faces(t, id) {
  const c = THEMES[t].cuts[id], f = S.face, m = MART[t][id], tags = f === 'front' ? LABEL[t][id] : f === 'side' ? SIDEAT[t][id] : [];
  const text = f === 'front' ? SHAPE[t][id][1] : f === 'side' ? SIDETEXT[t][id] : `<b>${FORM[m[0]][0]}, ${m[1]}</b> ${FORM[m[0]][1]}`;
  return `<figure class="whole" data-faces="${id}"><div><img src="${faceSrc(t, id, f)}" alt="${c.name} ${FACES[f]}" width="720" height="510">${tags.map(([n, x, y]) => `<span style="left:${x}%;top:${y}%">${n}</span>`).join('')}</div>
<div class="faces">${Object.entries(FACES).map(([k, n]) => `<button data-face="${k}" aria-pressed="${k === f}"><img src="${faceSrc(t, id, k)}" alt="" width="108" height="76" decoding="async">${n}</button>`).join('')}</div>${BONED[t]?.includes(id) ? '<p class="key"><i class="lean">살</i><i class="fat">지방</i><i class="bone">뼈</i></p>' : ''}<figcaption>${text}</figcaption></figure>`;
}
/* 마트 포장의 살 것과 피할 것을 나란히 */
const pair = (t, id) => `<div><h2>살 것과 피할 것</h2><p class="sub">색과 물기는 모든 부위에서 똑같이 봅니다.</p><button class="pair" data-pair aria-label="살 것과 피할 것 크게 보기">${['mart', 'bad'].map((f, i) => `<span><img src="${faceSrc(t, id, f)}" alt="" width="320" height="226" decoding="async"><b class="say ${['best', 'no'][i]}">${['먼저 집기', '피하기'][i]}</b>${PAIR[t][i].map(x => `<span>${x}</span>`).join('')}</span>`).join('')}</button></div>`;
/* 이 부위에서만 볼 것: 어디를 보고 무엇을 고르고 피하는지 */
const see = (n, p) => `<div class="see"><h2>${n}${josa(n, '은', '는')} 여기를 보세요</h2><div class="seehead" aria-hidden="true"><span></span><b class="say best">고를 것</b><b class="say no">피할 것</b></div>${p.see.map(([w, good, bad]) => `<dl><dt>${w}</dt><dd><span class="sr">고를 것</span>${good}</dd><dd><span class="sr">피할 것</span>${bad}</dd></dl>`).join('')}</div>`;
/* 고르는 법: 비슷한 무늬와 색을 누르면 아래 막대에 판단이 나옵니다. S.look = { id, p 무늬, c 살 색, f 지방 색, last 마지막에 누른 것 } */
const SAY = { best: ['먼저 집기', '먼저 집으세요'], ok: ['괜찮음', '사도 괜찮습니다'], use: ['다른 용도로', '다른 용도로 쓰세요'], chk: ['한 번 더 확인', '한 번 더 확인하세요'], no: ['피하기', '다른 것을 고르세요'] }, RANK = Object.keys(SAY);
function looks() {
  const th = S.theme, id = S.sel[th], f = PICK[th][id], [toneName, ...tone] = TONE[th]; if (f.deep && th === 'beef') tone[1] = DARK;
  return { p: [f.t, f.p.map(([k, v, why, n, look]) => [k, n || TILE[k][0], v, why, look || TILE[k][1]])], c: f.tone === 0 ? null : [toneName, tone.map((x, i) => [i, ...x])], f: f.fat ? ['지방 색', (th === 'pork' ? FAT_PORK : FAT).map((x, i) => [i * 3, ...x])] : null };
}
const tileSrc = k => `w/${k}.webp`, slabSrc = (t, id) => `d/${t}-${id}.webp`;
/* 덩어리 그림: 무늬별 그림이 가로로 이어진 파일에서 i번째만 보여 줍니다 */
const cell = (f, x, nx, y = 0, ny = 1) => `<span class="slab" style="background-image:url(d/${f}.webp);background-size:${nx * 100}% ${ny * 100}%;background-position:${nx > 1 ? (100 * x / (nx - 1)).toFixed(2) : 0}% ${ny > 1 ? (100 * y / (ny - 1)).toFixed(2) : 0}%"></span>`;
const slab = (t, id, i) => cell(`${t}-${id}-p`, i, PICK[t][id].p.length);
/* 색 비교: 이름순으로 11부위씩 한 장. 가로는 좋은 색, 다른 살 색 둘, 누런 지방 */
const hue = (t, id, i) => { const k = Object.keys(THEMES[t].cuts).sort(), n = k.indexOf(id), f = Math.floor(n / 11); return cell(`c-${t}${f}`, i, 4, n % 11, Math.min(11, k.length - f * 11)); };
const tile = (g, i, [k, name, v, , look]) => `<div class="tile" data-v="${v}"><button data-look="${g}${i}" aria-pressed="${S.look[g] === i}">${g === 'p' ? slab(S.theme, S.sel[S.theme], i) : hue(S.theme, S.sel[S.theme], k)}<b>${name}</b>${g === 'p' ? `<span class="how">${look}</span>` : ''}<span class="say ${v}">${SAY[v][0]}</span></button>${g === 'p' ? `<button class="icon" data-big="${i}" aria-label="${name} 크게 보기">${ic(I.search, 20, 2.2)}</button>` : ''}</div>`;
function lookBar() {
  const L = looks(), on = ['p', 'c', 'f'].filter(g => L[g] && S.look[g] != null).map(g => ({ g, t: L[g][0], x: L[g][1][S.look[g]] })); if (!on.length) return '';
  const worst = on.reduce((a, b) => RANK.indexOf(b.x[2]) > RANK.indexOf(a.x[2]) ? b : a), last = on.find(o => o.g === S.look.last) || worst, good = RANK.indexOf(worst.x[2]) < 2;
  const next = good && S.look.p == null ? '무늬도 눌러 보세요.' : good && L.c && S.look.c == null ? `${L.c[0]}도 눌러 보세요.` : '';
  return `<div class="answer ${worst.x[2]}" role="status"><b>${SAY[worst.x[2]][1]}</b>${[...new Set([worst, last])].map(o => `<p><strong>${o.x[1]}</strong> ${o.x[3]}</p>`).join('')}${next ? `<p class="sub">${next}</p>` : ''}</div>`;
}
/* 실제 사진이 있는 무늬는 크게 볼 때 가까이서 찍은 사진도 함께 보여 줍니다 */
const REAL = (k, n = TILE[k]?.[0]) => TILE[k] && TILE[k][2] && n === TILE[k][0] && (S.theme === 'beef' || !['snow', 'net', 'fine', 'none', 'lump', 'grain', 'seam', 'film', 'shank', 'cube', 'bits'].includes(k));
PAGES.pick = () => {
  const t = T(), id = S.sel[S.theme], c = t.cuts[id], p = PICK[S.theme][id], r = t.regions.find(r => r.cuts.includes(id)), shop = SHOP[S.theme], where = shop[S.shop] || shop[0];
  if (S.look.id !== S.theme + id) S.look = { id: S.theme + id };
  const many = t.regions.length > 9, names = many ? r.cuts : Object.keys(t.cuts), L = looks(), twin = TWIN[S.theme].find(x => x[1].includes(id));
  const by = [...new Set(L.p[1].filter(x => REAL(x[0], x[1])).map(x => TILE[x[0]][2]).concat((p.ph || []).map(k => PHOTO[k][2])).filter(Boolean))], small = ([n, a], g) => `<div><h2>${n}</h2><div class="tiles" style="grid-template-columns:repeat(${a.length},1fr)">${a.map((x, i) => tile(g, i, x)).join('')}</div></div>`;
  return head('고르는 법') + `</div>${many ? `<div class="tabs" style="grid-template-columns:repeat(5,1fr)">${t.regions.map(x => `<button data-r="${x.id}"${x.id === 'steak' ? ' class="all"' : ''} aria-pressed="${x === r}">${x.name}</button>`).join('')}</div>` : ''}
<div class="box"><div class="cuts slide">${names.map(k => `<button data-cut="${k}" aria-pressed="${k === id}"><img src="${slabSrc(S.theme, k)}" alt="" width="84" height="60" loading="lazy" decoding="async">${t.cuts[k].name}</button>`).join('')}</div>
<div class="row"><h2 class="name">${c.name}</h2><a class="btn" href="#${S.theme}-c-${id}" style="padding-right:10px">맛과 가격${ic(I.right, 18, 2)}</a></div>
${faces(S.theme, id)}
${see(c.name, p)}
${pair(S.theme, id)}
${twin ? `<div><h2>${twin[0]}</h2><div class="twins">${twin[1].map(k => `<button data-cut="${k}" aria-pressed="${k === id}"><img src="${slabSrc(S.theme, k)}" alt="" width="240" height="170" decoding="async"><b>${t.cuts[k].name}</b><span>${SHAPE[S.theme][k][0]}</span></button>`).join('')}</div></div>` : ''}
<div><h2>${L.p[0]}</h2><p class="sub">눈앞의 ${c.name}${josa(c.name)} 가장 비슷한 그림을 누르세요.</p><div class="tiles">${L.p[1].map((x, i) => tile('p', i, x)).join('')}</div></div>
${L.c ? small(L.c, 'c') : ''}${L.f ? small(L.f, 'f') : ''}
<p class="tipbox">${p.tip}</p>
<button class="btn main big" data-do="add" data-with="${id}">${c.name} 가격 확인하기</button>
${p.ph ? `<h2>실제 사진</h2><div class="shots">${p.ph.map(k => `<figure><button data-shot="${k}" aria-label="사진 크게 보기"><img src="${PHOTO[k][0]}" alt="" width="400" height="300"></button><figcaption>${PHOTO[k][1]}</figcaption></figure>`).join('')}</div>` : ''}
<div class="rule" style="display:grid;gap:12px"><h2>살 때 확인할 것</h2><div class="switch">${shop.map(([n], i) => `<button data-shop="${i}" aria-pressed="${shop[i] === where}">${n}</button>`).join('')}</div><ul class="todo">${where[1].map(x => `<li>${x}</li>`).join('')}</ul></div>
<details><summary>자료와 출처</summary><p>정면과 측면, 마트 포장, 무늬 그림은 AI로 만든 것이며 실제로 찍은 사진이 아닙니다. 써는 방향과 두께, 가게마다 모양이 다를 수 있습니다. 피할 포장${L.c ? '과 색 비교는' : '은'} 이 부위 그림의 색을 바꾸고 물기를 그려 넣은 것입니다. ${p.ref ? '' : `이 부위만 따로 다룬 자료를 찾지 못해 ${t.name} 공통 기준을 맞춰 적었습니다. `}겉모습만으로 신선도를 모두 알 수는 없으니 냄새와 날짜도 함께 확인하세요.</p>${p.ref ? `<p>${c.name} 고르는 법을 다룬 자료</p><ul>${p.ref.map(k => `<li><a href="${esc(REF[k][1])}" target="_blank" rel="noopener">${REF[k][0]}</a></li>`).join('')}</ul><p>${t.name} 공통 자료</p>` : ''}<ul>${PICK_SRC[S.theme].concat(VIEW_SRC).map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ul>${by.length ? `<p>사진: Unsplash · ${by.join(', ')}</p>` : ''}</details></div><div id="answer">${lookBar()}</div>`;
};
const josa = (w, a = '과', b = '와') => { const c = w.charCodeAt(w.length - 1); return c >= 44032 && c <= 55203 && (c - 44032) % 28 ? a : b; };
const showBig = html => { document.body.insertAdjacentHTML('beforeend', `<dialog class="view">${html}<button class="icon" data-shut aria-label="닫기">${ic(I.close)}</button></dialog>`); const v = $('dialog.view'); v.addEventListener('close', () => v.remove()); v.showModal(); return v; };
/* 맛 지도 */
function place(ids) {
  const W = Math.min(480, innerWidth) - 40, H = 380, p = ids.map(id => { const [x, y] = T().cuts[id].xy; return { id, x: 34 + (x - 1) / 4 * (W - 68), y: 46 + (5 - y) / 4 * (H - 92) }; });
  for (let n = 0; n < 300; n++) { let moved = 0;
    for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) { const a = p[i], b = p[j], dx = b.x - a.x, dy = b.y - a.y, ox = 65 - Math.abs(dx), oy = 51 - Math.abs(dy);
      if (ox > 0 && oy > 0) { moved = 1; if (ox < oy) { const s = (dx < 0 ? -1 : 1) * ox / 2; a.x -= s; b.x += s; } else { const s = (dy < 0 ? -1 : 1) * oy / 2; a.y -= s; b.y += s; } } }
    for (const a of p) { a.x = Math.max(34, Math.min(W - 34, a.x)); a.y = Math.max(46, Math.min(H - 46, a.y)); }
    if (!moved) break; }
  return p;
}
PAGES.taste = () => {
  const t = T(), m = t.maps[S.map] || t.maps[0], id = m[1].includes(S.sel[S.theme]) ? S.sel[S.theme] : m[1][0], c = t.cuts[id];
  return head('맛 지도') + `</div><div class="box">${t.maps.length > 1 ? `<div class="switch">${t.maps.map((x, i) => `<button data-map="${i}" aria-pressed="${x === m}">${x[0]}</button>`).join('')}</div>` : ''}
<div class="map"><span class="t">쫄깃함</span><span class="b">부드러움</span>${place(m[1]).map(p => `<button data-cut="${p.id}" aria-pressed="${p.id === id}" style="left:${p.x.toFixed(0)}px;top:${p.y.toFixed(0)}px">${slice(S.theme, p.id, 46)}<span>${t.cuts[p.id].name}</span></button>`).join('')}</div><div class="row tiny" style="margin-top:-8px"><span>담백함</span><span>기름짐</span></div>
<div class="row"><div><h2 style="font-size:var(--f22)">${c.name}</h2><p class="sub">${esc(c.kind || c.alt)}</p></div><div class="score">${step('score:' + id, scoreOf(S.theme, id).toFixed(1), '맛 점수', 'decimal')}</div></div><p>${c.d}</p><div class="row"><p class="tiny">점수는 처음 값입니다. 드셔 보고 고치시면 됩니다.</p><a class="btn" href="#${S.theme}-c-${id}">자세히</a></div></div>`;
};
/* 어종 · 크기 · 등급 */
const kindRow = (pic, name, alt, text, extra = '') => `<li class="kind"><span class="pic">${pic}</span><div><h2>${name} <small>${alt}</small></h2><p>${text}</p>${extra ? `<p class="tiny">${extra}</p>` : ''}</div></li>`;
PAGES.kind = () => {
  const h = head(T().kindTitle) + '</div>';
  if (S.theme === 'tuna') {
    const eaten = new Set(S.visits.filter(v => v.theme === 'tuna').flatMap(v => v.items.flatMap(i => i.cuts)));
    const my = k => { const n = Object.entries(T().cuts).filter(([id, c]) => eaten.has(id) && c.kind === k).map(([, c]) => c.name); return n.length ? '내 기록: ' + n.join(' · ') + (k === '눈다랑어' ? ' (추정)' : '') : '내 기록 없음'; };
    return h + hueCompare() + `<div class="box rule"><h2>어종마다 부위별로 보기</h2><p class="sub">위에서부터 횟감 등급이 높은 순서입니다. 황새치는 다른 종류라 따로 봅니다. 부위 그림을 누르면 크게 보입니다.</p></div><ul class="list">${Object.entries(SPECIES).map(([s, o]) => kindRow(fish(o.name), o.name, o.alt, o.d, my(o.name)).replace('</li>', `<p class="look">${o.look}</p>${hueRow(s)}</li>`)).join('')}</ul><div class="box" style="padding-top:0">${sources(hueNote, HUE_SRC)}</div>`;
  }
  if (S.theme === 'bangeo') return h + grownBox() + `<div class="box"><p>클수록 지방이 많아 맛이 좋습니다. 겨울에 가장 기름집니다.</p><div class="months" role="img" aria-label="제철은 12월과 1월">${[...Array(12)].map((_, i) => `<span class="${[0, 11].includes(i) ? 'on' : ''}"><i></i>${i + 1}</span>`).join('')}</div><p class="tiny">해양수산부 기준 제철은 12월과 1월입니다.</p></div>
<ul class="list">${kindRow(fish('대방어', 116), '대방어', '8kg 이상', '지방이 많고 부위마다 맛이 뚜렷하게 다릅니다.') + kindRow(fish('중방어', 92), '중방어', '6~8kg', '대방어보다 기름기가 적습니다.') + kindRow(fish('소방어', 68), '소방어', '3~6kg', '지방층이 얇아 부위별 맛 차이가 작습니다.')}</ul>
<div class="box" style="padding-top:0"><p class="tiny">무게는 식품의약품안전처 기준입니다. 가게에 따라 5kg이나 6kg부터 대방어라고 부르기도 하고, 11kg은 넘어야 대방어로 치는 곳도 있습니다. 값을 견줄 때는 이름보다 kg을 물어보세요.</p><div class="rule"><h2>방어와 부시리 구별하기</h2></div><table><thead><tr><th></th><th>방어${fish('방어', 96)}</th><th>부시리${fish('부시리', 96)}</th></tr></thead><tbody>${[['위턱 끝', '각이 졌습니다', '둥급니다'], ['몸', '가운데가 굵습니다', '납작하고 길쭉합니다'], ['살 색', '붉은빛이 많습니다', '더 밝습니다'], ['맛', '기름지고 고소합니다', '덜 기름지고 탱탱합니다'], ['제철', '겨울', '늦여름']].map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>${sources(grownNote)}</div>`;
  if (S.theme === 'gwang') return h + `<div class="box"><p>클수록 지방과 감칠맛이 늘어 2kg이 넘는 대광어를 높게 칩니다. 알을 낳는 3월에서 8월 사이에는 맛이 떨어집니다.</p><div class="months" role="img" aria-label="제철은 11월부터 3월">${[...Array(12)].map((_, i) => `<span class="${[10, 11, 0, 1, 2].includes(i) ? 'on' : ''}"><i></i>${i + 1}</span>`).join('')}</div><p class="tiny">한국경제 기사에서 전문가가 꼽은 제철은 11월에서 3월입니다.</p></div>
<ul class="list">${kindRow(fish('대광어', 116), '대광어', '2kg 이상', '살이 두껍고 기름집니다. 지느러미살도 굵어서 씹는 맛이 좋습니다. 무게당 값은 더 비쌉니다.') + kindRow(fish('광어', 84), '작은 광어', '2kg 미만', '살이 얇고 담백합니다. 한 마리를 잡으면 회로 먹는 살은 절반쯤 나옵니다.')}</ul>
<div class="box" style="padding-top:0"><div class="rule"><h2>자연산과 양식</h2></div><table><thead><tr><th></th><th>자연산</th><th>양식</th></tr></thead><tbody>${[['배 색', '전체가 하얗습니다', '검은 얼룩이 있습니다'], ['살', '단단합니다', '부드럽습니다'], ['맛', '담백합니다', '더 기름집니다'], ['지느러미살', '얇은 편입니다', '두툼합니다']].map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table><p class="sub">썰어 놓은 회로는 구별하기 어렵습니다. 맛으로 맞힌 비율이 절반쯤이었다는 실험도 있습니다. 자연산은 살아 있을 때 배를 보고 확인하세요.</p>
<div class="rule"><h2>광어와 도다리 구별하기</h2></div><table><thead><tr><th></th><th>광어${fish('광어', 96)}</th><th>도다리${fish('도다리', 96)}</th></tr></thead><tbody>${[['눈 자리', '마주 보면 왼쪽', '마주 보면 오른쪽'], ['입', '크고 이빨이 날카롭습니다', '작고 이빨이 없습니다'], ['제철', '겨울', '봄']].map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table><p class="tipbox">강도다리는 이름이 도다리여도 눈이 왼쪽에 있습니다. 지느러미에 검은 줄무늬가 있으면 강도다리입니다.</p>${sources('', PICK_SRC.gwang)}</div>`;
  if (S.theme === 'pork') return h + `<div class="box"><p>등급은 고기 무게와 등 쪽 지방 두께로 나눕니다. 마블링이나 맛의 순서가 아니어서, 등급보다 눈앞의 살과 지방을 보고 고르는 편이 낫습니다.</p><table><thead><tr><th>등급</th><th>고기 무게</th><th>등 지방 두께</th></tr></thead><tbody>${[['1+', '83~93kg', '17~25mm'], ['1', '80~93kg', '15~28mm'], ['2', '그 밖', '그 밖']].map(r => `<tr><th>${r[0]}등급</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>
<ul class="list" style="padding-top:18px">${kindRow(pig('#E9B4AA', '#CF8F86'), '흰 돼지', '가장 흔한 돼지고기', '따로 적혀 있지 않으면 대부분 이것입니다. 살이 많고 값이 쌉니다.') + kindRow(pig('#4A4346', '#2E292C'), '흑돼지', '제주·지리산 등', '천천히 자라고 지방이 두꺼운 편입니다. 등급은 같은 기준으로 매깁니다.') + kindRow(pig('#4A4346', '#2E292C'), '우리흑돈·난축맛돈', '국내에서 만든 흑돼지', '난축맛돈은 살 속 지방이 많아 등심도 구이로 먹습니다.')}</ul><div class="box" style="padding-top:0">${sources()}</div>`;
  if (S.theme === 'lamb') return h + grownBox() + `<div class="box"><p>양고기는 나이에 따라 이름이 다릅니다. 어릴수록 부드럽고 냄새가 약합니다.</p></div><ul class="list">${kindRow(sheep(78), '램', '12개월 미만', '부드럽고 냄새가 약합니다. 마트와 양갈비집에서 파는 것은 대부분 램입니다.') + kindRow(sheep(94), '호겟', '10~18개월쯤', '램과 머튼의 중간입니다. 국내에서는 따로 적지 않는 곳이 많습니다.') + kindRow(sheep(110), '머튼', '그보다 나이 든 양', '맛과 냄새가 진하고 질긴 편입니다. 오래 익히는 요리에 씁니다.')}</ul>
<div class="box" style="padding-top:0"><p class="tiny">나누는 달수는 나라마다 조금 다릅니다.</p><p class="tipbox">양 냄새는 주로 지방에 쌓입니다. 냄새가 걱정되면 어린 양을 고르고 겉 지방을 떼어 달라고 하세요.</p><div class="rule"><h2>나이를 짐작하는 법</h2></div><table><thead><tr><th></th><th>어린 양</th><th>나이 든 양</th></tr></thead><tbody>${[['살 색', '밝은 분홍빛', '검붉은색'], ['뼈 단면', '분홍빛', '하얀색'], ['냄새', '약합니다', '진합니다'], ['씹는 맛', '부드럽습니다', '질긴 편입니다']].map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>${sources(grownNote)}</div>`;
  const G = [['1++', '7 · 8 · 9번', '마블링이 가장 많습니다. 팔 때 7, 8, 9번 가운데 하나를 함께 적습니다.'], ['1+', '6번', '마블링이 많아 구이로 좋습니다.'], ['1', '4 · 5번', '마블링과 살맛이 고르게 있습니다.'], ['2', '2 · 3번', '살코기 맛이 앞섭니다. 국과 불고기에 알맞습니다.'], ['3', '1번', '지방이 거의 없고 담백합니다.']];
  return h + `<div class="box"><p>등급은 주로 마블링 양으로 나눕니다. 맛의 순서가 아니라서, 담백한 고기가 좋으면 낮은 등급이 맞을 수 있습니다.</p></div><ul class="list">${G.map(([n, no, d], i) => kindRow(slice('beef', 'g' + i, 104), n + '등급', no, d)).join('')}</ul><div class="box" style="padding-top:0"><p class="sub">1++A처럼 뒤에 붙는 A, B, C는 한 마리에서 나오는 고기 양입니다. 맛과는 관계가 적습니다.</p>${sources()}</div>`;
};
/* 가격 */
const seg = cur => `<div class="tabs" style="grid-template-columns:1fr 1fr;padding:0 var(--pad)">${[['price', '내 기록'], ['compare', '세트 비교']].map(([p, n]) => `<a href="#${S.theme}-${p}"${p === cur ? ' aria-current="true"' : ''}>${n}</a>`).join('')}</div>`;
const cutNames = (t, i) => i.cuts.map(c => cutOf(t, c).name).join(', ');
function itemRow(v, i, title) {
  const j = judge(S.visits, v.theme, v.place, i), m = !j.tag && market(v.theme, v.place, i), side = m && m.side;
  return `<button class="item" data-edit="${v.id}/${i.id}"><b>${esc(title || i.name || cutNames(v.theme, i) || '이름 없음')}</b><b class="num">${won(i.price)}</b><span class="sub num">${amountText(i)} · ${perText(i)}${i.kind ? ' · ' + esc(i.kind) : ''}</span><span class="tag ${j.tag || (side ? 'side' : 'no')}">${j.tag ? TAG[j.tag] : side ? SIDE[side] : j.n ? `기록 ${j.n}건째` : '비교 불가'}</span></button>`;
}
function visitList() {
  const q = S.q.trim(), vs = S.visits.filter(v => v.theme === S.theme).sort((a, b) => b.date.localeCompare(a.date) || b.updated - a.updated);
  const out = vs.map(v => { const all = !q || (v.shop + ' ' + v.memo).includes(q); return { v, items: v.items.filter(i => all || (i.name + ' ' + i.kind + ' ' + cutNames(v.theme, i)).includes(q)) }; }).filter(x => x.items.length || !q);
  if (!out.length) return `<p class="none">${q ? '찾는 기록이 없습니다.' : `아직 ${T().name} 가격 기록이 없습니다.<br>위의 가격 넣기를 눌러 첫 기록을 남겨 보세요.`}</p>`;
  return out.map(({ v, items }) => `<section class="visit"><div class="row"><h2>${dayText(v.date)} <small>${esc(v.shop || '')}${v.shop ? ' · ' : ''}${PLACE[v.place]}</small></h2><button class="btn line" data-visit="${v.id}">${v.shop ? '고치기' : '가게 이름 넣기'}</button></div>${v.photos.length ? `<div class="thumbs">${v.photos.map(p => `<button data-photo="${p}" aria-label="사진 크게 보기"><img data-img="${p}" alt=""></button>`).join('')}</div>` : ''}${v.memo ? `<p class="sub" style="padding-bottom:8px">${esc(v.memo)}</p>` : ''}${items.map(i => itemRow(v, i)).join('')}<button class="btn line" data-more="${v.id}">이 가게 메뉴 더 넣기</button></section>`).join('');
}
const newer = () => S.visits.filter(v => v.updated > S.backup.at).length;
PAGES.price = () => head('가격') + `</div>${seg('price')}<div class="box" style="padding-top:14px"><label class="find">${ic(I.search, 20)}<input type="search" data-q placeholder="가게, 메뉴, 부위로 찾기" aria-label="가게, 메뉴, 부위 찾기" value="${esc(S.q)}"></label></div><div id="visits">${visitList()}</div>
<div class="box"><div class="rule"><h2>백업</h2><p class="sub" style="margin:4px 0 10px">기록은 이 휴대폰에만 있습니다. ${S.backup ? `마지막 백업은 ${dayText(S.backup.day)}입니다.${newer() ? ` 그 뒤로 ${newer()}건이 바뀌었습니다.` : ''}` : '아직 백업한 적이 없습니다. 가끔 파일로 저장해 두세요.'}</p><div class="two" style="grid-template-columns:1fr 1fr"><button class="btn" data-do="backup">파일로 저장</button><label class="btn" style="cursor:pointer">불러오기<input type="file" data-restore accept=".json,application/json" style="position:absolute;opacity:0;width:1px;height:1px"></label></div></div></div>`;
PAGES.compare = () => {
  const vs = S.visits.filter(v => v.theme === S.theme).sort((a, b) => b.date.localeCompare(a.date)), usable = i => i.price && grams(i) && i.cuts.length > 1 && i.cuts.some(c => scoreOf(S.theme, c) != null);
  const groups = vs.filter(v => v.items.filter(usable).length > 1); if (S.from && !groups.some(v => v.id === S.from)) S.from = '';
  const list = vs.filter(v => !S.from || v.id === S.from).flatMap(v => v.items.filter(usable).map(i => ({ v, i }))), h = head('가격') + `</div>${seg('compare')}`;
  if (list.length < 2) return h + `<p class="none">부위가 두 가지 이상 든 세트를 두 건 넣으면<br>맛과 가격을 합쳐 순위를 매깁니다.</p>`;
  return h + `<div class="box" style="gap:6px;padding-top:14px">${groups.length && vs.length > 1 ? `<label class="fld" style="margin-bottom:8px">비교할 기록<select data-from><option value="">전체</option>${groups.map(v => `<option value="${v.id}"${v.id === S.from ? ' selected' : ''}>${dayText(v.date)} ${esc(v.shop)}</option>`).join('')}</select></label>` : ''}<div class="row"><b style="font-size:var(--f15)">맛 비중</b><b class="num" id="w">${S.w}%</b></div><input type="range" min="0" max="100" step="10" value="${S.w}" data-w aria-label="맛 비중"><div class="row tiny"><span>양 대비 가격 우선</span><span>맛 우선</span></div></div><ol class="list" id="rank">${ranking(list)}</ol>
<div class="box" style="padding-top:0"><div class="legend">${[...new Set(list.flatMap(x => x.i.cuts))].map(c => `<span><i style="background:${cutOf(S.theme, c).c}"></i>${esc(cutOf(S.theme, c).name)}</span>`).join('')}</div><p class="tiny">맛은 든 부위의 내 점수 평균, 가격은 같은 무게로 따진 값입니다. 부위가 하나인 단품과 무게를 모르는 메뉴는 뺐습니다.</p></div>`;
};
function ranking(list) {
  if (!list) { const usable = i => i.price && grams(i) && i.cuts.length > 1 && i.cuts.some(c => scoreOf(S.theme, c) != null); list = S.visits.filter(v => v.theme === S.theme && (!S.from || v.id === S.from)).flatMap(v => v.items.filter(usable).map(i => ({ v, i }))); }
  const avg = i => { const a = i.cuts.map(c => scoreOf(S.theme, c)).filter(x => x != null); return a.reduce((p, c) => p + c, 0) / a.length; }, per = i => i.price / grams(i);
  const best = Math.max(...list.map(x => avg(x.i))) || 1, low = Math.min(...list.map(x => per(x.i))), w = S.w / 100, many = new Set(list.map(x => x.v.id)).size > 1;
  return list.map(x => ({ ...x, s: 100 * (w * avg(x.i) / best + (1 - w) * low / per(x.i)) })).sort((a, b) => b.s - a.s).map(({ v, i, s }, n) => `<li><div class="rank"><span class="n">${n + 1}</span><span><b>${esc(i.name || cutNames(S.theme, i))}</b> <span class="sub num">${man(i.price)} · ${amountText(i)}${many ? ' · ' + esc(v.shop || dayText(v.date)) : ''}</span></span><span class="p num">${Math.round(s)}<span class="tiny">점</span></span><span class="strip" role="img" aria-label="구성: ${esc(cutNames(S.theme, i))}">${i.cuts.map(c => `<i style="background:${cutOf(S.theme, c).c}"></i>`).join('')}</span></div></li>`).join('');
}

/* 가격 넣기 */
const STEP = { price: 1000, amount: { p: 1, g: 10, s: 1 }, pw: 1 };
const blankItem = () => ({ id: newId(), name: '', price: 0, amount: 0, unit: T().unit, pw: T().piece, kind: '', cuts: [] });
/* 산 곳은 이 분야에서 마지막에 고른 곳으로 시작합니다 */
const recent = () => S.visits.filter(v => v.theme === S.theme).sort((a, b) => b.updated - a.updated || b.date.localeCompare(a.date)), lastPlace = () => recent()[0]?.place || (S.theme === 'tuna' ? 'shop' : 'mart');
function startDraft(kind, v, i) {
  S.draft = { kind, theme: v ? v.theme : S.theme, visit: v ? { id: v.id, date: v.date, shop: v.shop, place: v.place, memo: v.memo, photos: [...v.photos] } : { id: newId(), date: today(), shop: '', place: lastPlace(), memo: '', photos: [] }, item: i ? { ...i, cuts: [...i.cuts] } : blankItem(), fresh: [] };
  S.cq = ''; S.allCuts = false;
}
const keepDraft = () => store.put('kv', JSON.parse(JSON.stringify(S.draft)), 'draft').catch(() => {});
const touched = d => d.fresh.length || d.item.price || d.item.cuts.length > (d.brief ? 1 : 0) || d.item.name || d.visit.shop || d.visit.memo;
async function dropDraft() { const d = S.draft; S.draft = null; if (d) for (const p of d.fresh) await store.del('photos', p); await store.del('kv', 'draft'); }
function chips() {
  const t = T(), d = S.draft.item, q = S.cq.trim(), all = t.regions.flatMap(r => r.cuts).concat(Object.keys(t.cuts).filter(c => !t.cuts[c].region));
  const brief = S.draft.brief && !S.allCuts && !q, few = brief || S.theme === 'beef' && !S.allCuts && !q, ids = [...new Set([...d.cuts, ...(q ? all.filter(c => t.cuts[c].name.includes(q) || (t.cuts[c].alt || '').includes(q)) : brief ? [] : few ? t.maps[0][1] : all)])];
  const exact = q && Object.values(t.cuts).some(c => c.name === q);
  return `<div class="chips">${ids.map(c => `<button type="button" class="chip" data-pick="${esc(c)}" aria-pressed="${d.cuts.includes(c)}"><i style="background:${cutOf(S.theme, c).c}"></i>${esc(cutOf(S.theme, c).name)}</button>`).join('')}${q && !exact ? `<button type="button" class="chip" data-own="${esc(q)}">${ic(I.plus, 18, 2)}'${esc(q)}' 넣기</button>` : ''}</div>${few ? '<button type="button" class="btn line" data-do="allcuts">' + (brief ? '다른 부위도 고르기' : '모든 부위 보기') + '</button>' : ''}`;
}
const kindField = () => S.theme === 'tuna' && S.draft.item.cuts.length !== 1 ? '' : `<label class="fld">${T().kindLabel}<select data-f="kind"><option value="">모름</option>${T().kinds.map(k => `<option${k === S.draft.item.kind ? ' selected' : ''}>${k}</option>`).join('')}</select></label>`;
const amountField = () => { const i = S.draft.item; return `<div class="switch">${[['p', '피스 수'], ['g', '그램'], ['s', '인분']].map(([k, n]) => `<button type="button" data-unit="${k}" aria-pressed="${i.unit === k}">${n}</button>`).join('')}</div><div class="two"><div class="fld">가격(원)${step('price', i.price ? i.price.toLocaleString('ko-KR') : '', '가격')}</div><div class="fld">${{ p: '피스 수', g: '무게(g)', s: '몇 인분' }[i.unit]}${step('amount', i.amount || '', '양')}</div></div>${i.unit === 'p' ? `<div class="row"><span style="font-size:var(--f15)">한 피스 무게(g)<br><span class="tiny">모르면 그대로 두세요</span></span><div class="score">${step('pw', i.pw, '한 피스 무게')}</div></div>` : ''}`; };
function verdict() {
  const d = S.draft, i = d.item, j = judge(S.visits, S.theme, d.visit.place, i), x = j.x, pos = !j.tag ? 0 : Math.max(2, Math.min(98, x < .9 ? 40 - (.9 - x) * 80 : x > 1.1 ? 60 + (x - 1.1) * 80 : 40 + (x - .9) * 100));
  return `<div class="verdict ${j.tag || 'wait'}"><h2>가격 비교</h2>${j.tag ? `<div class="gauge"><i></i><i></i><i></i><b style="left:${pos}%"></b></div><div class="gl"><span>싼 편</span><span>보통</span><span>비싼 편</span></div>` : ''}${i.cuts.length === 1 ? ruler(S.theme, i.cuts[0], i) : ''}<p>${esc(why(S.theme, d.visit.place, i, j))}</p></div>`;
}
/* 저장 버튼 옆에 늘 보이는 결과 */
function quick() {
  const d = S.draft, i = d.item, j = judge(S.visits, S.theme, d.visit.place, i), m = !j.tag && market(S.theme, d.visit.place, i), side = m && m.side;
  const word = j.tag ? TAG[j.tag] : side ? SIDE[side] : !i.cuts.length ? '부위를 고르세요' : !i.price ? '가격을 넣으세요' : !i.amount ? '양을 넣으세요' : j.m ? `기록 ${j.n}건째` : '비교 불가';
  return `<b class="${j.tag || (side ? 'side' : 'wait')}">${word}</b><span class="num">${perText(i)}</span>`;
}
const photoBox = () => S.draft.visit.photos.map(p => `<div><button type="button" data-photo="${p}" style="width:100%;height:100%" aria-label="사진 크게 보기"><img data-img="${p}" alt=""></button><button type="button" class="del" data-unphoto="${p}" aria-label="사진 빼기">${ic(I.close, 24, 2)}</button></div>`).join('') + `<label>${ic(I.cam)}사진 추가<input type="file" accept="image/*" multiple data-photos></label>`;
PAGES.add = () => {
  const d = S.draft, v = d.visit, i = d.item, only = d.kind === 'visit', shops = [...new Set(recent().map(x => x.shop).filter(Boolean))].slice(0, 6);
  const where = `<div class="switch" aria-label="산 곳">${Object.entries(PLACE).map(([k, n]) => `<button type="button" data-place="${k}" aria-pressed="${v.place === k}">${n}</button>`).join('')}</div>`;
  return `<div class="formtop"><h1>${{ new: T().name + ' 가격 넣기', more: '메뉴 더 넣기', edit: '가격 고치기', visit: '가게와 사진 고치기' }[d.kind]}</h1><button class="icon" data-do="cancel" aria-label="닫기">${ic(I.close)}</button></div>
<form class="form" autocomplete="off" novalidate>${only ? '' : `${where}
<div class="fld"><label class="find">${ic(I.search, 20)}<input data-cq placeholder="들어 있는 부위 찾기" aria-label="들어 있는 부위 찾기" value="${esc(S.cq)}"></label><div id="chips">${chips()}</div></div>
<div id="amount" style="display:grid;gap:10px">${amountField()}</div><div id="kind">${kindField()}</div><div id="verdict">${verdict()}</div>
<div class="rule"><h2>기록 남기기</h2><p class="sub">비워 두고 저장해도 됩니다.</p></div>
<label class="fld">메뉴 이름<input data-f="name" maxlength="60" placeholder="예: 기본 세트" value="${esc(i.name)}"></label>`}
<div class="fld"><div class="two"><label class="fld">가게<input data-v="shop" maxlength="60" value="${esc(v.shop)}"></label><label class="fld">날짜<input type="date" data-v="date" value="${v.date}"></label></div>${shops.length ? `<div class="chips slide">${shops.map(s => `<button type="button" class="chip" data-shopname="${esc(s)}">${esc(s)}</button>`).join('')}</div>` : ''}</div>
${only ? where : ''}<div class="photos" id="photos">${photoBox()}</div>
<label class="fld">메모<textarea data-v="memo" maxlength="1000">${esc(v.memo)}</textarea></label>
${d.kind === 'edit' ? '<button type="button" class="btn warn" data-do="delitem">이 메뉴 지우기</button>' : only ? '<button type="button" class="btn warn" data-do="delvisit">이 방문 기록 모두 지우기</button>' : ''}</form>
<div class="save"><p class="err" id="err" role="alert"></p><div class="done">${only ? '' : `<p id="quick" aria-live="polite">${quick()}</p>`}<button class="btn main big" data-do="save">저장</button></div></div>`;
};

PAGES.body = bodyPage;

/* 그리기와 이동 */
async function pics(root = document) { for (const im of $$('img[data-img]', root)) { const id = im.dataset.img; if (!S.urls.has(id)) { const p = await store.get('photos', id); if (p) S.urls.set(id, URL.createObjectURL(p.blob)); } if (S.urls.has(id)) im.src = S.urls.get(id); else im.closest('button')?.remove(); } }
function draw() {
  document.documentElement.dataset.theme = S.theme;
  $('meta[name=theme-color]').content = getComputedStyle(document.documentElement).getPropertyValue('--band').trim();
  bodyShut(); const full = S.page === 'add' || S.page === 'c' || S.page === 'body', html = PAGES[S.page]();
  $('#app').innerHTML = (self !== top ? '<p class="notice">미리보기입니다. 오래 둘 기록은 설치한 앱에 넣어 주세요.</p>' : store.saving ? '' : '<p class="notice">이 브라우저에서는 기록이 저장되지 않습니다.</p>') + (full ? `<main style="display:flex;flex-direction:column;padding:0">${html}</main>` : `<main>${html}</main>${nav()}`); pics(); if (S.page === 'body') bodyOpen(); if (S.page === 'pick') { const row = $('.cuts'), on = $('.cuts [aria-pressed=true]'); row.scrollLeft = on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2; }
}
async function route() {
  const [t, p, a] = location.hash.slice(1).split('-'), was = S.theme + S.page + S.arg;
  if (THEMES[t]) S.theme = t; S.page = PAGES[p] && (p !== 'body' || CUT3D[S.theme]) ? p : 'cut'; S.arg = a || ''; if (S.page === 'pick' && PICK[S.theme][S.arg]) S.sel[S.theme] = S.arg;
  if (S.page === 'add') { if (!S.draft) startDraft('new'); S.theme = S.draft.theme; }
  draw(); store.put('kv', { theme: S.theme, sel: { ...S.sel } }, 'last').catch(() => {}); if (was !== S.theme + S.page + S.arg && !(S.page === 'cut' && was.endsWith('cut'))) scrollTo(0, 0);
}
const load = async () => { S.visits = await store.all('visits'); };
const leave = () => { S.theme = S.draft?.theme || S.theme; S.page = 'price'; S.arg = ''; location.replace(`#${S.theme}-price`); };
const fresh = () => { $('#verdict') && ($('#verdict').innerHTML = verdict(), $('#quick').innerHTML = quick()); if ($('#err')) $('#err').textContent = ''; keepDraft(); };
const setNum = (name, raw) => {
  let v = parseFloat(String(raw).replace(/[^\d.]/g, '')) || 0;
  if (name.startsWith('score:')) { v = Math.round(Math.max(0, Math.min(10, v)) * 10) / 10; S.scores[S.theme + '.' + name.slice(6)] = v; store.put('kv', { ...S.scores }, 'scores'); return v.toFixed(1); }
  if (name === 'pw') v = Math.max(1, v); if (name === 'price') v = Math.round(v); v = Math.min(v, 1e8); S.draft.item[name] = v; fresh(); return name === 'price' ? (v ? v.toLocaleString('ko-KR') : '') : v || '';
};
const curNum = name => name.startsWith('score:') ? scoreOf(S.theme, name.slice(6)) : S.draft.item[name];
const setCuts = cuts => { const i = S.draft.item; i.cuts = cuts; if (S.theme === 'tuna') i.kind = cuts.length === 1 ? i.kind || cutOf('tuna', cuts[0]).kind || '' : ''; $('#chips').innerHTML = chips(); $('#kind').innerHTML = kindField(); fresh(); };
async function save() {
  const d = S.draft, i = d.item, bad = d.kind === 'visit' ? '' : !i.price ? '가격을 넣어 주세요.' : !i.amount ? '양을 넣어 주세요.' : !i.cuts.length && !i.name.trim() ? '부위를 고르거나 메뉴 이름을 넣어 주세요.' : ''; if (!d.visit.date) d.visit.date = today();
  if (bad) { $('#err').textContent = bad; return; }
  const old = S.visits.find(v => v.id === d.visit.id), items = old ? [...old.items] : [];
  i.name = i.name.trim(); d.visit.shop = d.visit.shop.trim();
  if (d.kind !== 'visit') { const n = items.findIndex(x => x.id === i.id); n < 0 ? items.push(i) : items[n] = i; }
  try { await store.put('visits', { ...d.visit, theme: d.theme, items, updated: Date.now() }); } catch (e) { $('#err').textContent = '저장하지 못했습니다. 휴대폰 저장 공간을 확인해 주세요.'; return; }
  for (const p of new Set([...(old?.photos || []), ...d.fresh])) if (!d.visit.photos.includes(p)) await store.del('photos', p);
  await store.del('kv', 'draft'); leave(); S.draft = null; S.q = ''; await load(); draw(); const j = d.kind !== 'visit' && judge(S.visits, d.theme, d.visit.place, i); toast(j.tag ? `저장했습니다. ${TAG[j.tag]}입니다.`.replace('보통입니다', '보통 값입니다') : '저장했습니다.');
}
async function removeVisit(v) { for (const p of v.photos) await store.del('photos', p); await store.del('visits', v.id); }

const DO = {
  async add(el) { const w = el.dataset.with; const keep = await store.get('kv', 'draft'); if (keep && !S.draft && THEMES[keep.theme]) S.draft = keep;
    if (S.draft && (S.draft.theme !== S.theme || S.draft.kind !== 'new' || w)) { if (S.draft.kind === 'new' && touched(S.draft) && !await ask(`쓰던 ${THEMES[S.draft.theme].name} 가격 기록이 있습니다. 지우고 새로 넣을까요?`, '새로 넣기')) { S.theme = S.draft.theme; return go('add'); } await dropDraft(); } if (!S.draft) startDraft('new'); else if (touched(S.draft)) toast('쓰던 내용을 이어서 엽니다.');
    if (w) { S.draft.brief = 1; S.draft.item.cuts = [w]; S.draft.item.kind = cutOf(S.theme, w).kind || ''; if (S.theme !== 'tuna') S.draft.item.kind = ''; } go('add'); },
  async cancel() { if (S.draft && S.draft.kind === 'new' && touched(S.draft) && !await ask('넣던 내용을 지우고 닫을까요?', '지우기')) return; await dropDraft(); history.length > 1 ? history.back() : go('price'); },
  back(el, e) { if (history.length > 1) { e.preventDefault(); history.back(); } },
  find() { const v = document.createElement('dialog'); v.className = 'finder'; v.innerHTML = `<div class="formtop"><label class="find">${ic(I.search, 20)}<input type="search" data-findq placeholder="부위 이름 찾기" aria-label="부위 이름 찾기"></label><button class="icon" data-shut aria-label="닫기">${ic(I.close)}</button></div><div id="found">${found('')}</div>`; document.body.append(v); v.addEventListener('close', () => v.remove()); v.showModal(); },
  save, allcuts() { S.allCuts = true; $('#chips').innerHTML = chips(); },
  async delitem() { const d = S.draft, v = S.visits.find(x => x.id === d.visit.id); if (!await ask('이 메뉴를 지울까요?', '지우기')) return; const items = v.items.filter(x => x.id !== d.item.id); items.length || v.photos.length || v.memo ? await store.put('visits', { ...v, items, updated: Date.now() }) : await removeVisit(v); await dropDraft(); await load(); leave(); draw(); toast('지웠습니다.'); },
  async delvisit() { const v = S.visits.find(x => x.id === S.draft.visit.id); if (!await ask(`${dayText(v.date)} 기록과 사진을 모두 지울까요? 되돌릴 수 없습니다.`, '지우기')) return; await removeVisit(v); await dropDraft(); await load(); leave(); draw(); toast('지웠습니다.'); },
  async backup() { try { const a = document.createElement('a'); a.href = URL.createObjectURL(await makeBackup()); a.download = `food-backup-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); S.backup = { at: Date.now(), day: today() }; await store.put('kv', S.backup, 'backup'); if (S.page === 'price') { const y = scrollY; draw(); scrollTo(0, y); } toast('백업 파일을 내려받습니다.'); } catch (e) { toast('백업 파일을 만들지 못했습니다.'); } }
};
/* 부위를 바꿔 다시 그려도 누른 줄이 화면에서 움직이지 않게 합니다. 옆으로 민 자리도 그대로 둡니다 */
function stay(el, row) {
  const old = el.closest(row) || $(row), y = old?.getBoundingClientRect().top, x = old?.scrollLeft; draw();
  const now = $(row); if (!now || y === undefined) return;
  if (row !== '.cuts') now.scrollLeft = x; scrollBy(0, now.getBoundingClientRect().top - y);
}
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-b3step],[data-b3zone],[data-b3part],[data-b3again],[data-b3pick],[data-b3home],[data-do],[data-r],[data-cut],[data-view],[data-face],[data-map],[data-step],[data-unit],[data-place],[data-pick],[data-own],[data-photo],[data-unphoto],[data-edit],[data-visit],[data-more],[data-shut],[data-shot],[data-look],[data-big],[data-pair],[data-hue],[data-huecut],[data-shop],[data-goto],[data-shopname]'); if (!el) return; const d = el.dataset;
  if (d.b3step) return bodyGo(+d.b3step); if (d.b3zone) return bodyZone(d.b3zone); if (d.b3pick) return bodyGo(B3.step, d.b3pick, ''); if (d.b3part) return bodyGo(Math.max(5, B3.step), B3.pick, d.b3part); if ('b3again' in d) return bodyGo(B3.step); if ('b3home' in d) return B3.view?.home();
  if (d.do) return DO[d.do](el, e);
  if (d.r) { S.sel[S.theme] = T().regions.find(r => r.id === d.r).cuts[0]; if (d.r === 'steak' && el.closest('.tabs') && S.page === 'cut') S.view = 'bone'; return stay(el, '.tabs'); }
  if (d.cut) { S.sel[S.theme] = d.cut; return stay(el, el.closest('.twins') ? '.twins' : el.closest('.cuts') ? '.cuts' : el.closest('.chips') ? '.chips' : '.art'); }
  if (d.face) { S.face = d.face; const w = el.closest('[data-faces]'), id = w.dataset.faces; w.outerHTML = faces(S.theme, id); return $(`[data-face=${d.face}]`).focus({ preventScroll: true }); }
  if (d.view) { S.view = d.view; return draw(); } if (d.map) { S.map = +d.map; return draw(); }
  if (d.step) { const by = d.step.startsWith('score') ? .5 : d.step === 'amount' ? STEP.amount[S.draft.item.unit] : STEP[d.step]; $('input', el.parentNode).value = setNum(d.step, Math.max(0, curNum(d.step) + by * d.dir)); return; }
  if (d.unit) { S.draft.item.unit = d.unit; $('#amount').innerHTML = amountField(); return fresh(); }
  if (d.place) { S.draft.visit.place = d.place; $$('[data-place]').forEach(b => b.setAttribute('aria-pressed', b === el)); return fresh(); }
  if (d.pick) { const c = S.draft.item.cuts; return setCuts(c.includes(d.pick) ? c.filter(x => x !== d.pick) : [...c, d.pick]); }
  if (d.own) { S.cq = ''; $('[data-cq]').value = ''; return setCuts([...new Set([...S.draft.item.cuts, 'x:' + d.own.slice(0, 20)])]); }
  if (d.unphoto) { S.draft.visit.photos = S.draft.visit.photos.filter(p => p !== d.unphoto); $('#photos').innerHTML = photoBox(); pics(); return keepDraft(); }
  if (d.photo) return pics(showBig(`<img data-img="${d.photo}" alt="등록한 사진">`));
  if (d.shot) return showBig(`<img src="${PHOTO[d.shot][0]}" alt="${esc(PHOTO[d.shot][1])}">`);
  if ('pair' in d) return void showBig(`<div class="zoom">${['mart', 'bad'].map((f, i) => `<img src="${faceSrc(S.theme, S.sel[S.theme], f)}" alt="" width="640" height="453"><h2>${['먼저 집기', '피하기'][i]}</h2><p>${PAIR[S.theme][i].join('. ')}.</p>`).join('')}</div>`);
  if (d.huecut) { const x = $('.chips3', $('#huebox')).scrollLeft; S.hue = d.huecut; $('#huebox').outerHTML = S.theme === 'tuna' ? hueCompare() : grownBox(); $('.chips3', $('#huebox')).scrollLeft = x; return; }
  if (d.hue) return void showBig(bigHue(d.hue));
  if (d.big) { const id = S.sel[S.theme], [k, name, , , look] = looks().p[1][d.big]; return void showBig(`<div class="zoom">${slab(S.theme, id, +d.big)}<h2>${T().cuts[id].name} · ${name}</h2><p>${look}</p>${REAL(k, name) ? `<img src="${tileSrc(k)}" alt="" width="480" height="360"><p>이런 무늬를 가까이에서 찍은 실제 사진입니다. 어두운 그늘은 밝게 고쳤고, 부위는 다를 수 있습니다.</p>` : ''}</div>`); }
  if (d.look) { const g = d.look[0], i = +d.look.slice(1); S.look[g] = S.look[g] === i ? null : i; S.look.last = g; $$('[data-look]').forEach(b => b.setAttribute('aria-pressed', S.look[b.dataset.look[0]] === +b.dataset.look.slice(1))); return void ($('#answer').innerHTML = lookBar()); }
  if (d.shop) { S.shop = +d.shop; const y = scrollY; draw(); return scrollTo(0, y); }
  if ('shut' in d) return el.closest('dialog').close();
  if (d.goto) { el.closest('dialog').close(); location.hash = '#' + d.goto; return; }
  if (d.shopname) { S.draft.visit.shop = d.shopname; $('[data-v=shop]').value = d.shopname; return keepDraft(); }
  if (d.edit || d.visit || d.more) { const [vid, iid] = (d.edit || d.visit || d.more).split('/'), v = S.visits.find(x => x.id === vid); await dropDraft(); startDraft(d.edit ? 'edit' : d.visit ? 'visit' : 'more', v, iid && v.items.find(x => x.id === iid)); return go('add'); }
});
document.addEventListener('input', e => {
  const el = e.target, d = el.dataset;
  if ('q' in d) { S.q = el.value; $('#visits').innerHTML = visitList(); pics($('#visits')); }
  else if ('findq' in d) $('#found').innerHTML = found(el.value.trim());
  else if ('cq' in d) { S.cq = el.value; $('#chips').innerHTML = chips(); }
  else if ('w' in d) { S.w = +el.value; $('#w').textContent = S.w + '%'; $('#rank').innerHTML = ranking(); }
  else if (d.f) { S.draft.item[d.f] = el.value; fresh(); } else if (d.v) { S.draft.visit[d.v] = el.value; keepDraft(); }
  else if (d.num && !d.num.startsWith('score')) { const v = setNum(d.num, el.value); if (d.num === 'price') el.value = v; }
});
document.addEventListener('focusin', e => { if (e.target.dataset?.num) setTimeout(() => e.target.select?.()); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input:not([type=file])')) { e.preventDefault(); e.target.blur(); } });
document.addEventListener('submit', e => e.preventDefault());
document.addEventListener('change', async e => {
  const el = e.target, d = el.dataset;
  if (d.num) el.value = setNum(d.num, el.value);
  if ('from' in d) { S.from = el.value; draw(); }
  if ('photos' in d) { const files = [...el.files], dr = S.draft; let miss = 0; for (const f of files) { try { const id = newId(); await store.put('photos', { id, blob: await shrink(f) }); dr.fresh.push(id); dr.visit.photos.push(id); } catch (x) { miss++; } } if (S.draft === dr && $('#photos')) { $('#photos').innerHTML = photoBox(); pics(); keepDraft(); } if (miss) toast(`사진 ${miss}장을 넣지 못했습니다.`); }
  if ('restore' in d && el.files[0]) { try { const b = await readBackup(el.files[0]); if (await ask(`방문 기록 ${b.visits.length}건과 사진 ${b.photos.length}장을 불러올까요? 지금 기록에 더합니다.`, '불러오기')) { const n = await applyBackup(b); S.scores = await store.get('kv', 'scores') || {}; await load(); draw(); toast(`방문 기록 ${n}건을 불러왔습니다.`); } } catch (x) { toast(x.message); } el.value = ''; }
});
let lastW = innerWidth; addEventListener('resize', () => { if (innerWidth !== lastW) { lastW = innerWidth; if (S.page === 'taste') draw(); } });

(async () => {
  await store.init();
  if (!await store.get('kv', 'started')) { await store.put('visits', { ...FIRST_VISIT, updated: 0 }); await store.put('kv', 1, 'started'); }
  S.scores = await store.get('kv', 'scores') || {}; S.backup = await store.get('kv', 'backup'); const last = await store.get('kv', 'last'); if (last) { if (THEMES[last.theme]) S.theme = last.theme; for (const t in S.sel) if (THEMES[t].cuts[last.sel?.[t]]) S.sel[t] = last.sel[t]; } const d = await store.get('kv', 'draft'); if (d && THEMES[d.theme] && location.hash.endsWith('-add')) S.draft = d;
  await load(); addEventListener('hashchange', route); await route();
  if ('serviceWorker' in navigator && location.protocol === 'https:' || location.hostname === 'localhost') navigator.serviceWorker?.register('sw.js').catch(() => {});
})();
