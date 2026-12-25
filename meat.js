/* 고기 비교 그림. 부위 자료(pick.js의 pic)를 받아 좋은 것과 피할 것을 그립니다. */
const MW = 360, MH = 270;
const hash = (x, y) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const noise = (x, y) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v), p = hash(a, b), q = hash(a + 1, b), r = hash(a, b + 1), w = hash(a + 1, b + 1); return p + (q - p) * s + (r - p) * t + (p - q - r + w) * s * t; };
const ridge = (x, y) => 1 - Math.abs(2 * noise(x, y) - 1), soft = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const SHAPES = {
  saku: ['M44 84Q46 70 62 69L292 58Q312 58 314 74L322 176Q322 194 304 196L62 206Q42 206 42 188Z'],
  steak: ['M52 128C46 84 84 52 140 48C206 40 292 52 314 102C330 146 304 196 248 208C190 220 128 214 94 194C66 178 54 156 52 128Z'],
  strip: ['M34 116C38 76 76 62 128 58C196 52 280 56 318 84C338 102 328 140 298 152C246 168 214 176 162 192C112 206 60 200 42 168C34 152 32 134 34 116Z'],
  round: ['M72 134C70 82 116 48 180 48C246 48 292 84 290 134C290 186 244 216 180 216C116 216 74 186 72 134Z'],
  slab: ['M40 104C42 82 62 72 96 68L266 56C300 54 322 72 324 100L320 150C318 178 300 190 270 194L92 208C58 210 42 194 40 170Z'],
  sheet: ['M26 126C40 96 78 94 116 88C170 78 232 82 282 72C316 66 336 86 334 114C332 146 300 156 262 164C206 176 150 180 100 190C62 198 30 186 24 160C22 148 22 136 26 126Z'],
  chunk: ['M50 110C58 70 104 62 150 54C206 44 270 54 302 88C326 116 318 164 292 188C258 216 196 212 146 214C98 216 58 204 48 168C42 148 44 130 50 110Z'],
  log: ['M34 122C40 88 72 80 110 76L268 64C306 62 330 88 330 122C330 158 308 176 272 180L104 196C64 198 32 168 34 122Z'],
  tri: ['M44 182C60 130 120 74 188 52C214 44 238 54 254 76C284 116 312 148 324 178C328 198 310 210 286 210L72 212C48 212 38 200 44 182Z'],
  rib: ['M70 74C120 56 262 52 306 70C328 82 330 180 306 196C260 214 122 216 70 198C48 190 48 82 70 74Z'],
  kama: ['M46 178C40 112 92 50 176 44C252 40 316 76 326 122C328 140 306 146 288 138C250 120 212 120 180 138C146 156 128 184 112 208C94 226 50 212 46 178Z'],
  strips: ['M40 78Q42 66 56 66L300 52Q314 52 314 64L314 82Q312 92 300 93L58 106Q42 106 40 94Z', 'M50 128Q52 116 66 116L310 102Q324 102 324 114L324 132Q322 142 310 143L68 156Q52 156 50 144Z', 'M38 178Q40 166 54 166L298 152Q312 152 312 164L312 184Q310 194 298 195L56 208Q40 208 38 196Z'],
  slices: ['M36 84C60 58 180 52 232 58C254 62 250 84 230 90C176 106 96 112 56 110C34 108 28 96 36 84Z', 'M92 128C118 104 246 98 306 104C330 108 326 132 304 138C246 152 154 158 112 156C88 154 82 140 92 128Z', 'M40 180C64 154 190 150 244 156C266 160 262 186 242 192C188 208 104 214 60 212C36 210 32 192 40 180Z'],
  chadol: ['M34 96C40 66 92 54 130 58C168 62 180 88 172 112C160 138 108 146 74 140C44 134 30 118 34 96Z', 'M190 88C200 60 250 50 288 58C322 66 332 94 320 116C304 140 256 144 222 136C196 128 184 108 190 88Z', 'M104 182C112 156 166 146 208 152C248 158 262 178 252 196C238 216 184 220 146 216C116 212 98 200 104 182Z']
};
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const ONE_MARK = { '물기': [302, 240], '살 색': [104, 158], '살': [104, 158], '힘줄': [206, 118], '가운데 힘줄': [206, 118], '지방': [214, 104], '지방 줄': [214, 104], '마블링': [214, 104], '겹': [214, 104], '결': [206, 112], '막': [262, 92], '막과 힘줄': [262, 92], '지방과 힘줄': [262, 92], '지방 색': [268, 160], '지방 두께': [268, 98], '경계': [104, 96], '붉은 띠': [110, 84], '붉은 부분': [206, 176], '탄력': [292, 178] };

function meat(canvas, P, rows, bad, seed) {
  canvas.width = MW; canvas.height = MH; const g = canvas.getContext('2d', { willReadFrequently: true });
  const label = rows.map(r => r[0]).join('|'), badText = rows.map(r => r[2]).join('|');
  /* 접시와 물기 */
  const drawTray = () => { g.fillStyle = '#E9EDEE'; g.fillRect(0, 0, MW, MH); g.fillStyle = '#F8FAFA'; g.beginPath(); g.roundRect(8, 8, MW - 16, MH - 16, 22); g.fill(); g.strokeStyle = '#DDE4E6'; g.lineWidth = 2; g.stroke(); };
  g.fillStyle = '#000'; for (const d of SHAPES[P.k]) g.fill(new Path2D(d));
  const M = g.getImageData(0, 0, MW, MH).data, N = MW * MH, D = new Float32Array(N), top = new Float32Array(MW).fill(1e3);
  for (let i = 0; i < N; i++) { D[i] = M[i * 4 + 3] > 127 ? 1e3 : 0; if (D[i] && (i / MW | 0) < top[i % MW]) top[i % MW] = i / MW | 0; }
  for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) { const i = y * MW + x; D[i] = Math.min(D[i], D[i - 1] + 1, D[i - MW] + 1, D[i - MW - 1] + 1.41, D[i - MW + 1] + 1.41); }
  for (let y = MH - 2; y > 0; y--) for (let x = MW - 2; x > 0; x--) { const i = y * MW + x; D[i] = Math.min(D[i], D[i + 1] + 1, D[i + MW] + 1, D[i + MW + 1] + 1.41, D[i + MW - 1] + 1.41); }

  drawTray(); const paths = SHAPES[P.k].map(d => new Path2D(d));
  const wet = bad && label.includes('물기');
  if (wet) { g.fillStyle = 'rgba(178,44,50,.34)'; g.beginPath(); g.moveTo(24, 196); g.bezierCurveTo(30, 256, 120, 250, 190, 252); g.bezierCurveTo(262, 256, 338, 262, 342, 214); g.bezierCurveTo(346, 178, 320, 150, 300, 150); g.lineTo(40, 160); g.fill(); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(268, 236, 24, 4, -.1, 0, 7); g.ellipse(120, 238, 16, 3, .1, 0, 7); g.fill(); }
  const thin = ['slices', 'strips', 'chadol', 'sheet'].includes(P.k), side = thin ? 6 : 13;
  const body = bad && /살 색|살\||변/.test(label + badText) ? mix(P.c, [112, 66, 54], .34) : P.c;
  g.save(); g.shadowColor = 'rgba(30,20,20,.28)'; g.shadowBlur = 12; g.shadowOffsetY = side + 3; g.fillStyle = `rgb(${mix(body, [30, 10, 12], .42).map(Math.round)})`; for (const p of paths) g.fill(p); g.restore();
  for (let s = side; s > 0; s--) { g.save(); g.translate(0, s); g.fillStyle = `rgb(${mix(body, [36, 12, 14], .3 + .02 * s).map(Math.round)})`; for (const p of paths) g.fill(p); g.restore(); }

  const fat = bad ? (/누렇/.test(badText) ? P.k === 'saku' || P.k === 'kama' ? [230, 212, 172] : [226, 200, 140] : [232, 216, 190]) : [250, 238, 228];
  const film = P.film || P.tendonNet ? (bad ? 0 : P.film ? .55 : 0) : bad && /막|지방이 붙어/.test(badText) ? 1 : 0;
  const mushy = bad && /물렁|흐물|뭉개|흐릿|흐트/.test(badText), cx = 180, cy = 132, si = P.sinew, bandC = P.band && (bad ? [92, 54, 42] : P.band);
  const img = g.getImageData(0, 0, MW, MH), O = img.data;
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
    const i = y * MW + x, a = M[i * 4 + 3] / 255; if (!a) continue;
    const X = x + seed, w1 = noise(X / 46, y / 46) - .5, w2 = noise(X / 38 + 90, y / 38) - .5, d = D[i], up = y - top[x];
    let c = body, k = .92 + .16 * noise(X / 5, y / 5) + .12 * (noise(X / 30, y / 30) - .5), f = 0, fc = fat;
    /* 살결 */
    if (P.grain) { const an = P.grain[0], s = P.grain[1], uu = x * Math.cos(an) + y * Math.sin(an), vv = -x * Math.sin(an) + y * Math.cos(an) + w1 * (mushy ? 60 : 14); k += (noise(vv / 2.6, uu / 46) - .5) * .55 * s * (mushy ? .5 : 1); f = Math.max(f, .5 * s * soft(.86, .97, ridge(vv / 9, uu / 90)) * (mushy ? .4 : 1)); }
    else k += (noise(X / 2.4, y / 9) - .5) * .12;
    /* 마블링 */
    if (P.marb) { const [am, sc] = P.marb;
      if (bad && /몰림|뭉|박힘|많|두꺼|퍼짐/.test(badText)) { const q = Math.hypot((x - 214) / 74, (y - 104 + w1 * 60) / 38); f = Math.max(f, soft(1.02, .82, q + w2 * .9), .7 * soft(.93, .97, ridge(X / 40, y / 40 + 7)) * (am > .3 ? 1 : .3)); }
      else { const s = 13 * sc, r1 = ridge((x + w1 * 40) / s + seed, (y + w2 * 40) / (s * .8)), r2 = ridge((x + w2 * 26) / (s * .55) + 50, (y + w1 * 26) / (s * .5) + seed), th = .985 - am * .3; f = Math.max(f, soft(th, th + .1, r1) * soft(.25, .5, noise(X / 17, y / 17 + 30) + am * .35), (si ? .3 : .75) * soft(th + .03, th + .12, r2) * (am > .2 ? 1 : .5)); } }
    /* 생선 힘줄 */
    if (si) { let v, sp = si[0], wd = si[1], al = P.k === 'saku' && !P.marb && si[1] < 1.5 ? .5 : .8, col = [255, 238, 234];
      const messy = bad && /힘줄|들쭉|뭉치|흐릿/.test(label + badText);
      if (P.rings) { v = Math.hypot((x - cx) * .8, y - cy) + w1 * 18; } else v = (y - .16 * x) + w1 * sp * si[2] * 4;
      if (messy) { if (P.rings) v += w2 * 30; else v = Math.hypot(x - 250, (y - 236) * 1.1) + w1 * (/들쭉|도드라/.test(badText) ? 70 : 22); sp *= P.rings ? .8 : /촘촘/.test(badText) ? .36 : .8; sp = Math.max(sp, 19); wd = Math.max(wd * 1.7, 2.6); al = .9; }
      const q = Math.abs(((v / sp) % 1 + 1) % 1 - .5) * sp; let l = soft(wd + 1.1, wd * .3, q) * al; if (messy) l *= .5 + .5 * soft(.3, .5, noise(X / 26, y / 26)); f = Math.max(f, l * (d > 2 ? 1 : .4)); if (!bad) fc = col; }
    if (P.rings && !si) { const v = Math.hypot((x - cx) * .8, y - cy) + w1 * 26, q = Math.abs(((v / 22) % 1) - .5) * 22; f = Math.max(f, .45 * soft(2.4, .4, q)); }
    if (P.fade) c = mix(c, [176, 40, 50], .55 * soft(150, 205, y + w1 * 30));
    /* 살과 지방 겹 */
    if (P.layers) { const [n, ra, wo] = P.layers, h = (P.k === 'sheet' ? 88 : 132) / n, v = (y - 60 + .1 * x + w1 * wo * 5) / h, q = v - Math.floor(v), m = Math.floor(v), rr = bad ? (m % 2 ? .78 : .3) : ra, e = bad ? .16 : .05; f = Math.max(f, soft(rr + e, rr - e, q) * soft(-.02, .05, q)); }
    /* 차돌: 굵은 지방 띠 */
    if (P.k === 'chadol') { const o = y > 146 ? [178, 184] : x < 182 ? [104, 100] : [256, 98], yy = y - o[1] + (x - o[0]) * .12 + w1 * 26, wd = bad ? 23 : 12, e = bad ? 9 : 2.5; f = Math.max(f, soft(wd + e, wd - e, Math.abs(yy)), .7 * soft(.92, .97, ridge(X / 24, y / 24))); }
    /* 가운데 힘줄 */
    if (P.tendon) { const yy = Math.abs(y - (118 + 5 * Math.sin(x / 40)) - (206 - x) * .06), wd = P.tendon * (bad ? 3 : .8); let l = soft(wd + 1.2, wd - .6, yy + w1 * 3); if (bad) l = Math.max(l, soft(.93, .97, ridge(X / 30, y / 22)) * soft(62, 20, yy)); if (l > f) { f = l; fc = bad ? [226, 214, 196] : [246, 232, 226]; } }
    if (P.tendonNet && !bad) { const l = .85 * soft(.88, .95, ridge((x + w1 * 30) / 44, (y + w2 * 30) / 34)); if (l > f) { f = l; fc = [226, 176, 166]; } }
    /* 등심의 지방 줄, 떡심, 채끝의 지방 띠 */
    if (P.eye) { const q = Math.abs(Math.hypot((x - 176) / 84, (y - 128) / 54) - 1) * 60 + w1 * 8; f = Math.max(f, soft(7, 4, q) * soft(-40, 30, x - 150)); }
    if (P.tteok) { const q = Math.hypot((x - 262) / 22, (y - 132) / 13); if (q < 1.15) { f = Math.max(f, soft(1.12, .95, q)); fc = [232, 200, 118]; } }
    if (P.cap && up < 26) f = Math.max(f, soft(bad ? 25 : 15, bad ? 21 : 12, up + w1 * 8));
    /* 붉은 띠와 붉은 부분 */
    if (P.band) { const e = bad ? 12 : 4, t = soft(27 + e, 27 - e, up + w1 * 16); c = mix(c, bandC, t); f *= 1 - t * .9; }
    if (P.blood) { const q = Math.hypot((x - 206) / 40, (y - 178) / 20) + w1 * .5, e = bad ? .4 : .08, t = soft(1 + e, 1 - e, q); c = mix(c, bad ? [104, 64, 48] : [158, 34, 40], t); f *= 1 - t; }
    /* 뼈 */
    if (P.k === 'rib') { const q = Math.hypot((x - 92) / 34, (y - 136) / 54) + w1 * .1; if (q < 1.12) { const t = soft(1.1, .98, q); c = mix(c, q < .72 ? [206, 142, 122] : [240, 226, 206], t); f *= 1 - t; k = k * (1 - t) + t * (.94 + .12 * noise(X / 3, y / 3)); } else if (q < 1.24) f = Math.max(f, .8); }
    /* 가마 껍질 */
    if (P.k === 'kama' && d < 11 && y < 150 - (x - 180) * .1) { c = mix([176, 190, 196], [84, 104, 116], noise(X / 9, y / 9)); f = 0; }
    /* 얇은 막 */
    if (film) { const q = Math.hypot((x - 262) / (film > .9 ? 70 : 52), (y - 92) / (film > .9 ? 46 : 34)) + w1 * .7; const t = film * soft(1.05, .8, q) * (.62 + .38 * ridge(X / 12, y / 30)); if (t > f) { f = t; fc = [238, 228, 220]; } }
    if (bad) { const t = soft(.5, .72, noise((X + w2 * 50) / 50 + 3, (y + w1 * 50) / 36) + soft(26, 0, d) * .22); if (/갈색|거뭇|검|칙칙|뿌옇|변/.test(badText)) c = mix(c, [96, 60, 46], t * .68); if (mushy) k += .05 * (noise(X / 12, y / 12) - .5); }
    c = [c[0] * k, c[1] * k, c[2] * k]; if (f > 0) c = mix(c, fc.map(v => v * (.95 + .08 * noise(X / 4, y / 4))), Math.min(1, f));
    /* 핏점 */
    if (bad && P.c[1] < 60 && si) for (const [px, py, r] of [[118, 176, 5], [150, 96, 4], [284, 150, 6]]) { const t = soft(r + 1.5, r - 1, Math.hypot(x - px, (y - py) * 1.3)); if (t) c = mix(c, [44, 10, 14], t * .85); }
    /* 입체감과 윤기 */
    const lx = (D[i + 1] || 0) - (D[i - 1] || 0), ly = (D[i + MW] || 0) - (D[i - MW] || 0); if (d < 9) { const s = (1 - d / 9) * .16 * (ly * .5 + lx * .3); c = mix(c, s > 0 ? [255, 244, 238] : [40, 10, 12], Math.min(.4, Math.abs(s) * 1.6)); }
    if (!bad) { const s = soft(.8, .95, noise(X / 26 + 11, y / 10 + 5)) * .34 + soft(.9, .98, noise(X / 6, y / 4)) * .22; c = mix(c, [255, 250, 248], s); } else c = mix(c, [150, 140, 134], .1);
    const j = i * 4; for (let n = 0; n < 3; n++) O[j + n] = O[j + n] * (1 - a) + c[n] * a;
  }
  g.putImageData(img, 0, 0);
}
/* 숫자를 찍을 자리: 서로 겹치면 아래로 비켜 놓습니다 */
function marks(P, rows) {
  const out = []; for (const r of rows) { let [x, y] = ONE_MARK[r[0]]; if (P.k === 'chadol' && r[0] === '지방 색') [x, y] = [180, 186]; if (P.k === 'rib' && r[0] === '살 색') [x, y] = [170, 172]; if (P.k === 'kama' && r[0].startsWith('살')) [x, y] = [96, 166]; if (P.k === 'kama' && r[0] === '지방') [x, y] = [206, 88]; if (P.k === 'kama' && r[0] === '탄력') [x, y] = [280, 112];
    while (out.some(o => Math.hypot(o[0] - x, o[1] - y) < 56)) { y += 30; x -= 34; } out.push([x, y]); } return out;
}
