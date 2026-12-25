/* 그림. 모두 직접 그린 SVG입니다. data-r이 붙은 조각을 누르면 그 부위가 골라집니다. */
const INK = '#13262E', DEEP = '#24465A';
const ic = (d, s = 24, w = 1.75) => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  cut: '<path d="M2.5 12c3.5-4.5 9-6 13-3.5l5-3.5-1.5 7 1.5 7-5-3.5c-4 2.5-9.5 1-13-3.5z"/><path d="M9.5 7.5c1.2 3 1.2 6 0 9M14 8c.8 2.7.8 5.3 0 8"/>',
  meat: '<path d="M5 8c3-4 9-4 13-2 4 2 4 7 1 10-3 4-9 4-13 2-4-2-4-6-1-10z"/><circle cx="9" cy="11" r="2"/><path d="M13 9c2 0 3 1 4 2M12 14.5c2 .5 3 0 4-1"/>',
  taste: '<path d="M4 20V4M4 20h16"/><circle cx="9" cy="14.5" r="1.6"/><circle cx="13" cy="9" r="1.6"/><circle cx="18" cy="6" r="1.6"/><circle cx="17" cy="14" r="1.6"/>',
  kind: '<path d="M5 5h14M5 12h14M5 19h14"/><circle cx="9" cy="5" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="8" cy="19" r="2" fill="#fff"/>',
  fish: '<path d="M3 7.5c3-3 7-3 10-.6l3.5-2-.8 3.2.8 3.2-3.5-2c-3 2.2-7 1.2-10-1.8z"/><path d="M8 17c3-3 7-3 10-.6l3-1.8-.7 3 .7 3-3-1.8c-3 2-7 1.2-10-1.8z"/>',
  price: '<path d="M12 3.5l8.5 8.5-8 8L4 11.5V3.5z"/><circle cx="8.3" cy="7.8" r="1.3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', back: '<path d="M20 12H4M10 6l-6 6 6 6"/>', search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  cam: '<path d="M4 8h3l1.5-2.5h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.3"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>', right: '<path d="M9 5l7 7-7 7"/>'
};
const lbl = (x, y, t, c = '#fff', s = 13) => `<text x="${x}" y="${y}" fill="${c}" font-size="${s}" font-weight="700" text-anchor="middle" pointer-events="none">${t}</text>`;
let clipNo = 0;
/* 몸 모양 안에 부위 조각을 깔고, 고른 부위에 굵은 테두리를 두릅니다 */
function zones(body, Z, colors, sel) {
  const n = ++clipNo, one = Z[sel];
  return `<g>${Object.entries(Z).map(([k, d]) => `<path data-r="${k}" d="${d}" fill="${colors[k]}" stroke="#fff" stroke-width="2"/>`).join('')}</g>` +
    (one ? `<g pointer-events="none" fill="none" stroke="${INK}"><path d="${one}" stroke-width="4" stroke-linejoin="round"/><clipPath id="z${n}"><path d="${one}"/></clipPath><path d="${body}" clip-path="url(#z${n})" stroke-width="7"/></g>` : '');
}
const colorsOf = t => Object.fromEntries(Object.entries(THEMES[t].cuts).map(([k, c]) => [k, c.c]));

const ART = {};
ART.tuna = {
  side(sel) {
    const B = 'M16 110C50 78 100 50 160 48C225 47 285 78 332 99L332 115C285 134 225 164 160 166C100 166 50 140 16 110Z';
    const Z = { aka: 'M92 30C104 60 107 82 104 104L288 107L288 30Z', tail: 'M288 30L288 180L340 180L340 30Z', kama: 'M104 104L132 105C137 128 134 150 126 178L78 184C98 156 105 130 104 104Z', oto: 'M132 105L212 106L212 146C184 152 158 150 132 143C135 130 135 118 132 105Z', bae: 'M131 143C158 150 184 152 212 146L212 184L122 184C127 168 130 156 131 143Z', chu: 'M212 106L288 107L288 184L212 184Z' };
    const fin = [[262, 71, 143], [278, 77, 137], [294, 84, 131], [310, 90, 125]].map(([x, a, b]) => `<path d="M${x} ${a}l9 -7l-2 9z"/><path d="M${x} ${b}l9 7l-2 -9z"/>`).join('');
    return `<svg role="img" aria-label="참다랑어 옆모습과 부위 위치" viewBox="0 6 390 200"><g fill="${DEEP}"><path d="M326 100C346 92 358 66 376 36C370 74 364 92 361 107C364 122 370 142 376 178C358 150 346 122 326 114Z"/><path d="M138 52C146 34 158 26 172 24C168 34 172 42 184 50Z"/></g><g fill="#4A5560"><path d="M218 56C222 38 232 28 244 23C238 38 239 50 244 62Z"/><path d="M212 156C218 174 228 184 240 190C234 174 234 162 239 148Z"/></g><g fill="#E2B437">${fin}</g><clipPath id="tb"><path d="${B}"/></clipPath><g clip-path="url(#tb)"><path d="M0 0H390V210H0Z" fill="${DEEP}"/><path d="M10 112C40 116 70 118 110 112L90 190L0 190Z" fill="#B9CBD3"/>${zones(B, Z, colorsOf('tuna'), sel)}<g fill="none" pointer-events="none"><path d="M16 110C50 78 100 50 160 48C225 47 285 78 332 99" stroke="${DEEP}" stroke-width="13"/><path d="M332 115C285 134 225 164 160 166C100 166 50 140 16 110" stroke="#DCE7EB" stroke-width="7"/></g></g><path d="M93 62C107 84 107 128 90 153" fill="none" stroke="#fff" stroke-width="2"/><path d="M18 112C30 114 38 117 46 121" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><circle cx="56" cy="97" r="8" fill="#fff"/><circle cx="56" cy="97" r="5" fill="${INK}"/>${lbl(196, 82, '적신')}${lbl(246, 130, '주도로', INK)}${lbl(172, 131, '오도로', INK)}${lbl(117, 136, '가마', INK, 12)}${lbl(168, 161, '배꼽', INK)}${lbl(307, 111, '꼬리')}</svg>`;
  },
  cross: sel => cross('참다랑어 몸통 단면. 등뼈 둘레가 적신, 바깥쪽이 주도로, 배 아래쪽이 오도로', { out: ['chu', '#D9707A'], core: ['aka', '#A3252F'], low: ['oto', '#F0A8A6'], dark: ['', '#5A1419'] }, sel, [['aka', '적신', 74], ['chu', '주도로', 134], ['oto', '오도로', 180]], '혈합육')
};
/* 몸통 단면: 바깥 살, 등뼈 둘레, 아래 뱃살, 혈합 */
function cross(label, p, sel, right, left) {
  const E = 'M195 14C250 14 276 62 274 106C272 152 236 196 195 200C154 196 118 152 116 106C114 62 140 14 195 14Z';
  const z = ([k, c], d) => `<path ${k ? `data-r="${k}"` : ''} d="${d}" fill="${c}" ${k && k === sel ? ` stroke="${INK}" stroke-width="3"` : ''}/>`;
  return `<svg role="img" aria-label="${label}" viewBox="0 6 390 200"><clipPath id="sb"><path d="${E}"/></clipPath><path d="${E}" fill="${DEEP}"/><g clip-path="url(#sb)" transform="translate(195 106) scale(.94) translate(-195 -106)">${z(p.out, 'M100 0H290V210H100Z')}${z(p.core, 'M195 26C232 30 254 66 252 104C250 128 226 146 195 148C164 146 140 128 138 104C136 66 158 30 195 26Z')}${z(p.low, 'M118 150C150 164 240 164 272 150L272 210L118 210Z')}${z(p.dark, 'M112 92C140 98 164 102 182 106C164 110 140 114 112 120ZM278 92C250 98 226 102 208 106C226 110 250 114 278 120Z')}<g fill="none" stroke="#fff" stroke-width="1.5" opacity=".6" pointer-events="none"><path d="M195 14V92M195 120V200M195 40C216 44 234 66 238 92M195 40C174 44 156 66 152 92M195 62C208 66 218 78 220 94M195 62C182 66 172 78 170 94M140 158C160 172 230 172 250 158M150 172C170 184 220 184 240 172"/></g><circle cx="195" cy="106" r="11" fill="#F6EFE6"/><circle cx="195" cy="106" r="4" fill="#C9B9A6"/></g><g fill="none" stroke="${INK}" stroke-width="1.2"><path d="M222 74H300M262 134H300M214 180H300M136 106H92"/></g><g fill="${INK}" font-size="14" font-weight="700">${right.map(([k, t, y]) => `<text data-r="${k}" x="305" y="${y + 5}">${t}</text>`).join('')}<text ${p.dark[0] ? `data-r="${p.dark[0]}"` : ''} x="88" y="111" text-anchor="end">${left}</text></g></svg>`;
}
ART.bangeo = {
  side(sel) {
    const B = 'M14 110C44 80 98 54 162 52C228 52 292 82 334 101L334 114C292 134 228 170 162 171C98 171 44 146 14 110Z';
    const Z = { deung: 'M98 40C106 62 109 84 107 103L290 106L290 40Z', kkori: 'M290 40L290 180L342 180L342 40Z', gama: 'M107 103L134 104C139 126 136 150 124 186L80 188C101 154 108 128 107 103Z', jung: 'M134 104L290 106L290 190L238 190L238 122C200 126 166 125 137 120C137 115 136 110 134 104Z', bae: 'M137 120C166 125 200 126 238 122L238 145C202 149 166 148 135 143C137 136 138 129 137 120Z', baekkop: 'M135 143C166 148 202 149 238 145L238 190L122 190C129 172 133 157 135 143Z', bol: 'M50 118C58 104 86 104 95 118C92 138 62 140 50 118Z' };
    return `<svg role="img" aria-label="방어 옆모습과 부위 위치" viewBox="0 10 390 200"><g fill="#D9A92B"><path d="M328 103C346 96 360 74 378 46C370 80 362 96 354 108C362 120 370 138 378 170C360 142 346 120 328 113Z"/></g><path d="M178 56C184 40 194 34 206 34C230 44 264 60 300 84L286 88C250 70 214 60 178 56Z" fill="#3E6070"/><path d="M212 164C220 177 230 182 240 182C258 170 280 152 302 130L288 128C262 146 238 159 212 164Z" fill="#C9A23A"/><clipPath id="bb"><path d="${B}"/></clipPath><g clip-path="url(#bb)"><path d="M0 0H390V210H0Z" fill="#3B6A82"/><path d="M0 108C40 112 70 112 112 108L92 190L0 190Z" fill="#D3DFE3"/>${zones(B, Z, colorsOf('bangeo'), sel)}<g fill="none" pointer-events="none"><path d="M14 110C44 80 98 54 162 52C228 52 292 82 334 101" stroke="#2F5C74" stroke-width="13"/><path d="M334 114C292 134 228 170 162 171C98 171 44 146 14 110" stroke="#E3EBEE" stroke-width="6"/><path d="M20 105C60 99 86 98 100 99" stroke="#E0B63C" stroke-width="5"/></g></g><path d="M97 70C109 90 109 128 94 149" fill="none" stroke="#fff" stroke-width="2"/><path d="M15 113C26 116 34 118 42 122" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><circle cx="48" cy="98" r="7" fill="#fff"/><circle cx="48" cy="98" r="4.5" fill="${INK}"/>${lbl(196, 84, '등살')}${lbl(264, 129, '중뱃살', INK)}${lbl(188, 140, '뱃살', INK)}${lbl(121, 138, '가마', INK, 12)}${lbl(178, 162, '배꼽살', INK, 12)}${lbl(309, 112, '꼬리')}${lbl(74, 125, '볼살', INK, 12)}</svg>`;
  },
  cross: sel => cross('방어 몸통 단면. 위가 등살, 옆이 중뱃살, 아래가 뱃살, 등뼈 옆 붉은 살이 사잇살', { out: ['jung', '#E2938B'], core: ['deung', '#D0706C'], low: ['bae', '#F3C3B8'], dark: ['sai', '#8E2F35'] }, sel, [['deung', '등살', 74], ['jung', '중뱃살', 134], ['bae', '뱃살', 180]], '사잇살')
};
ART.beef = {
  side(sel) {
    const COW = 'M20 98C18 86 27 72 36 60C42 51 56 46 72 48C92 46 110 43 128 45C190 51 250 49 306 45C328 45 342 58 344 80C346 106 338 126 330 146L328 200L305 200L301 162C295 152 287 148 276 148C240 158 190 160 143 150L139 200L116 200L112 148C96 140 84 124 76 110C60 112 44 118 30 114C22 112 20 106 20 98Z';
    const D = { mok: ['M78 30L118 30L122 86L96 128L104 156L84 144L66 100Z', '#9E3A33', 97, 80], deung: ['M118 30L214 30L214 84L122 86Z', '#B8453B', 168, 70], chae: ['M214 30L268 30L268 80L214 84Z', '#C75B4C', 241, 70], an: ['M206 84L268 80L268 102L206 104Z', '#8C2A2A', 237, 97], gal: ['M136 85L206 84L206 126L136 126Z', '#D98674', 171, 110, INK], ap: ['M122 86L136 85L136 150L104 156L96 128Z', '#A9493F', 119, 122, '#fff', 11], yang: ['M136 126L206 126L206 104L268 102L282 170L136 170Z', '#EDB3A1', 222, 136, INK], seol: ['M268 30L308 30L304 160L282 170L268 102Z', '#B5524A', 287, 100], woo: ['M308 30L350 30L350 152L304 152Z', '#9A3B38', 325, 100], sa: ['M104 156L142 150L142 204L104 204ZM296 152L340 152L340 204L296 204Z', '#7E2B2B', 317, 180] };
    const Z = {}, C = {}; for (const k in D) { Z[k] = D[k][0]; C[k] = D[k][1]; }
    return `<svg role="img" aria-label="소 옆모습과 대분할 10개 부위 위치" viewBox="0 20 390 200"><path d="M342 66C356 80 356 108 352 136" fill="none" stroke="#6E4A3A" stroke-width="5" stroke-linecap="round"/><path d="M350 130l8 18-12 0z" fill="#6E4A3A"/><path d="M58 50C52 38 44 34 36 36C42 42 46 48 50 54ZM70 50C78 40 90 40 96 46C90 54 80 58 70 58Z" fill="#6E4A3A"/><path d="M150 140L172 144L168 196L150 196ZM272 140L296 146L292 196L274 196Z" fill="#6E4A3A"/><clipPath id="cb"><path d="${COW}"/></clipPath><g clip-path="url(#cb)"><path d="M0 0H390V210H0Z" fill="#8A5F4B"/>${zones(COW, Z, C, sel)}<path d="M100 192H150V206H100ZM296 192H340V206H296Z" fill="${INK}"/></g><path d="M150 189H169L168 196H150ZM274 189H293L292 196H274Z" fill="${INK}"/><circle cx="46" cy="76" r="3.5" fill="${INK}"/><path d="M24 104C30 106 34 106 40 104" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>${THEMES.beef.regions.map(r => lbl(D[r.id][2], D[r.id][3], r.name, D[r.id][4], D[r.id][5] || 12)).join('')}</svg>`;
  }
};
/* 회 한 점, 고기 한 조각 */
function slice(theme, c, w) {
  const h = Math.round(w * .62), open = `<svg aria-hidden="true" width="${w}" height="${h}" viewBox="0 0 96 60">`;
  if (theme !== 'beef') {
    let L = ''; for (let i = 0; i < c.f; i++) { const x = 16 + i * 66 / c.f; L += `<path d="M${x | 0} 49C${x + 5 | 0} 38 ${x - 1 | 0} 26 ${x + 9 | 0} 10"/>`; }
    return open + `<path d="M10 26L14 48Q15 57 25 57L82 51Q92 50 91 41L88 20Z" fill="${c.c}" style="filter:brightness(.82)"/><path d="M15 11L73 5Q84 4 86 13L90 36Q91 45 81 46L24 52Q14 53 12 43L7 21Q6 12 15 11Z" fill="${c.c}"/>${c.edge ? '<path d="M15 11L73 5Q84 4 86 13L87 18L8 26L7 21Q6 12 15 11Z" fill="#8E2F35" opacity=".85"/>' : ''}<g fill="none" stroke="#FFF6F2" stroke-width="${c.f > 6 ? 2.2 : 1.4}" stroke-linecap="round" opacity="${c.f > 3 ? .75 : .32}">${L}</g></svg>`;
  }
  const S = 'M14 14C28 4 52 5 70 8C86 11 92 22 89 34C86 47 70 53 50 53C30 53 12 50 8 37C5 27 7 19 14 14Z', id = 's' + (++clipNo); let m = '', r = 7;
  const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 6; i++) rnd();
  if (c.st === 'layer') m = '<path d="M0 17C30 12 60 20 96 14M0 29C30 25 60 33 96 27M0 41C30 38 60 45 96 40" stroke-width="5"/>';
  else if (c.st === 'stripe') m = '<path d="M0 25C24 15 44 35 66 24C78 19 88 24 96 21" stroke-width="13"/><path d="M10 44C30 40 60 46 84 41" stroke-width="2"/>';
  else if (c.st === 'tendon') m = '<path d="M6 31C30 25 60 35 92 28" stroke-width="3.5"/><path d="M28 29L22 14M44 30L40 12M60 31L62 14M34 31L30 47M52 32L52 48M70 31L74 44" stroke-width="1.3"/>';
  else if (c.st === 'grain') for (let i = 0; i < 9; i++) m += `<path d="M${6 + i * 10} 58C${12 + i * 10} 40 ${8 + i * 10} 22 ${18 + i * 10} 2" stroke-width="${1 + c.f * .12}" opacity=".6"/>`;
  if (c.st !== 'stripe' && c.st !== 'layer') for (let i = 0; i < c.f * 5; i++) { const x = 8 + rnd() * 78, y = 8 + rnd() * 44, a = rnd() * 9 - 4, b = 4 + rnd() * 6; m += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${a.toFixed(1)} ${(-b / 2).toFixed(1)} ${b.toFixed(1)} ${(a / 2).toFixed(1)}" stroke-width="${(1 + rnd()).toFixed(1)}"/>`; }
  return open + `<g transform="translate(0 4)"><path d="${S}" fill="${c.c}" style="filter:brightness(.78)"/></g><clipPath id="${id}"><path d="${S}"/></clipPath><path d="${S}" fill="${c.c}"/><g clip-path="url(#${id})" fill="none" stroke="#FBEDE4" stroke-linecap="round" opacity=".88">${m}</g>${c.st === 'rib' ? '<path d="M10 20C6 28 6 36 11 44L24 42C21 35 21 28 24 21Z" fill="#F3E7D6" stroke="#D8C4AA" stroke-width="1.5"/>' : c.f > 3 && !c.st ? `<path d="M14 14C28 4 52 5 70 8" fill="none" stroke="#F8E9DC" stroke-width="5" stroke-linecap="round"/>` : ''}</svg>`;
}
/* 어종 그림 */
function fish(kind, w = 124) {
  const h = Math.round(w / 2);
  if (kind === '황새치') return `<svg aria-hidden="true" width="${w}" height="${h}" viewBox="0 0 200 100"><path d="M2 54L62 47C90 34 130 38 168 49L190 24C186 40 184 48 183 54C184 60 188 70 194 84L168 58C130 70 92 68 62 58Z" fill="#47566B"/><path d="M62 55C92 66 130 66 168 55L168 58C130 70 92 68 62 58L30 53Z" fill="#C9D3DA"/><path d="M84 40C86 24 92 14 104 8C100 22 102 32 110 39ZM92 64C96 76 104 82 114 86C108 76 108 70 110 65Z" fill="#33404F"/><circle cx="74" cy="51" r="4.5" fill="#fff"/><circle cx="74" cy="51" r="3" fill="${INK}"/></svg>`;
  if (kind.endsWith('방어') || kind === '부시리') {
    const bu = kind === '부시리', y = bu ? .84 : 1;
    return `<svg aria-hidden="true" width="${w}" height="${h}" viewBox="0 0 200 100"><g transform="translate(0 ${50 * (1 - y)}) scale(1 ${y})"><path d="M166 47C176 42 184 30 194 14C190 34 186 42 181 50C186 58 190 68 194 86C184 70 176 58 166 53Z" fill="#D9A92B"/><path d="M92 25C98 17 108 16 116 20L156 38L150 41C130 32 112 27 92 25Z" fill="#3E6070"/><path d="M110 74C116 81 124 80 130 77L156 61L150 59C136 67 124 72 110 74Z" fill="#C9A23A"/><path d="M6 52C24 34 52 23 84 23C116 24 146 38 170 46L170 54C146 62 116 76 84 76C52 76 24 68 6 52Z" fill="#3B6A82"/><path d="M6 52C50 52 120 52 170 51L170 54C146 62 116 76 84 76C52 76 24 68 6 52Z" fill="#D8E3E7"/><path d="M12 50C60 46 120 48 170 50" fill="none" stroke="#E0B63C" stroke-width="${bu ? 5 : 3.5}"/></g><path d="M48 34C55 44 55 58 46 67" fill="none" stroke="#fff" stroke-width="1.5"/><circle cx="26" cy="46" r="4" fill="#fff"/><circle cx="26" cy="46" r="2.5" fill="${INK}"/></svg>`;
  }
  const [top, fin, eye, long] = { '참다랑어': [DEEP, '#4A5560', 4, 0], '눈다랑어': ['#3B4C66', '#8A7A3C', 7, 0], '황다랑어': ['#2F5A66', '#F0C020', 4, 1] }[kind];
  const f1 = long ? 'M118 28C120 14 128 4 142 -2C134 12 134 22 136 32Z' : 'M118 28C121 18 126 12 134 8C130 18 131 24 134 32Z', f2 = long ? 'M116 74C120 88 128 98 142 104C133 90 133 80 134 70Z' : 'M116 74C120 83 126 89 134 93C130 84 131 78 134 70Z', r = long ? .88 : 1;
  return `<svg aria-hidden="true" width="${w}" height="${h}" viewBox="0 -4 200 110"><g transform="translate(0 ${50 * (1 - r)}) scale(1 ${r})"><path d="M168 48C178 44 184 30 192 14C189 34 186 42 185 51C186 60 189 70 192 88C184 72 178 58 168 54Z" fill="${top}"/><path d="M8 52C26 34 52 24 82 24C114 24 146 38 170 47L170 55C146 64 114 78 82 78C52 78 26 70 8 52Z" fill="${top}"/><path d="M8 52C50 58 120 58 170 53L170 55C146 64 114 78 82 78C52 78 26 70 8 52Z" fill="#C9D8DE"/></g><g fill="${fin}"><path d="${f1}"/><path d="${f2}"/></g><g fill="#E2B437"><path d="M142 35l6-4-1 6zM152 39l6-4-1 6zM142 67l6 4-1-6zM152 63l6 4-1-6z"/></g><path d="M50 32C57 42 57 60 48 70" fill="none" stroke="#fff" stroke-width="1.5"/><circle cx="30" cy="46" r="${eye}" fill="#fff"/><circle cx="30" cy="46" r="${eye * .62}" fill="${INK}"/></svg>`;
}
