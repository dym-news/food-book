/* 참치 어종별 살 색. c의 순서는 부위 탭과 같고, 값은 [색, 그림 파일]입니다. 색이 없으면 그 부위로 부를 만한 살이 거의 없는 어종입니다.
   그림은 tools/real/tiles.py가 만듭니다(황새치 뱃살은 species.py). 모양은 부위를, 색은 어종을 가릅니다 */
const SPECIES = {
  blue: { name: '참다랑어', alt: '혼마구로', d: '횟감 최상급입니다. 풍미가 진하고 뱃살이 고소합니다.', look: '속살은 진한 붉은색이고, 뱃살로 갈수록 지방이 늘어 분홍색이 됩니다.', c: { aka: ['진한 붉은색', 'k-blue-aka'], chu: ['붉은 살에서 분홍색으로', 'k-blue-chu'], oto: ['옅은 분홍색', 'k-blue-oto'], kama: ['기름진 분홍색', 'k-blue-kama'], bae: ['분홍 살과 흰 지방 겹', 'k-blue-bae'], tail: ['진한 붉은색', 'k-blue-tail'] } },
  south: { name: '남방참다랑어', alt: '미나미마구로', d: '인도마구로라고도 부릅니다. 참다랑어처럼 대뱃살이 나오고 지방의 단맛이 진합니다.', look: '속살이 참다랑어만큼 짙거나 더 짙습니다. 색이 빨리 변하는 편이라 썬 뒤에는 바로 드세요.', c: { aka: ['검은빛이 도는 붉은색', 'k-south-aka'], chu: ['진한 분홍색', 'k-south-chu'], oto: ['분홍색에 또렷한 지방', 'k-south-oto'], kama: ['진한 분홍색', 'k-south-kama'], bae: ['진한 분홍과 흰 지방 겹', 'k-south-bae'], tail: ['검은빛이 도는 붉은색', 'k-south-tail'] } },
  eye: { name: '눈다랑어', alt: '메바치', d: '눈이 큽니다. 참치집과 마트에서 흔한 대중적인 참치회입니다.', look: '속살이 밝고 선명한 붉은색입니다. 뱃살에도 붉은 기가 남고, 대뱃살이라고 부를 만한 부위는 거의 없습니다.', c: { aka: ['선명한 붉은색', 'k-eye-aka'], chu: ['붉은 기가 강한 분홍색', 'k-eye-chu'], oto: 0, kama: ['붉은 기가 도는 분홍색', 'k-eye-kama'], bae: ['붉은 분홍에 가는 흰 겹', 'k-eye-bae'], tail: ['선명한 붉은색', 'k-eye-tail'] } },
  yellow: { name: '황다랑어', alt: '키하다', d: '지느러미가 노랗습니다. 무한리필과 뷔페에 많이 쓰입니다.', look: '살 색이 원래 옅습니다. 속살이 분홍빛이라 다른 참치의 중뱃살처럼 보일 수 있지만 지방은 적습니다.', c: { aka: ['분홍빛이 도는 옅은 붉은색', 'k-yellow-aka'], chu: ['옅은 분홍색', 'k-yellow-chu'], oto: 0, kama: ['옅은 분홍색', 'k-yellow-kama'], bae: ['아주 옅은 분홍색', 'k-yellow-bae'], tail: ['옅은 붉은색', 'k-yellow-tail'] } },
  sword: { name: '황새치', alt: '메까', d: '다랑어가 아니라 새치입니다. 뱃살이 가장 맛있습니다.', look: '붉은 다랑어와 달리 살이 우윳빛입니다. 뱃살은 더 희고 붉은 점이 있으며, 주황빛이 도는 것도 있습니다.', c: { mek: ['우윳빛 살색', 'tuna-mek'], belly: ['흰빛에 붉은 점', 'k-sword-belly'] } }
};
/* 어종마다 다르게 부르는 이름. 자료가 없는 이름은 쓰지 않습니다 */
const CALL = { 'eye.aka': '속살(아까미)', 'eye.chu': '뱃살(복육)', 'yellow.aka': '속살', 'yellow.chu': '뱃살', 'sword.mek': '몸통살', 'sword.belly': '뱃살(메까도로)' };
const callOf = (s, c) => CALL[`${s}.${c}`] || THEMES.tuna.cuts[c].name;
/* 눈다랑어로 적은 두 부위는 같은 자리끼리 견줍니다 */
const sameCut = id => ({ akami: 'aka', bok: 'chu' })[id] || id;
const hueTile = (s, c, title) => { const x = SPECIES[s].c[c]; return x ? `<button data-hue="${s}.${c}"><img src="d/${x[1]}.webp" alt="" width="320" height="226" loading="lazy" decoding="async"><b>${title}</b><span>${x[0]}</span></button>` : `<div class="off"><i>거의 없음</i><b>${title}</b><span>${THEMES.tuna.cuts[c].name}라고 부를 만한 살이 거의 없습니다</span></div>`; };
/* 부위마다 생김새가 달라 색과 따로 봅니다 */
const SHAPE_OF = { aka: '네모지게 다듬은 덩이입니다. 흰 줄이 거의 없습니다.', chu: '흰 줄이 가늘고 나란합니다.', oto: '굵은 흰 줄이 휘어 지나가고 살 색이 옅습니다.', kama: '세모난 덩이입니다. 지방이 그물처럼 퍼져 있습니다.', bae: '두꺼운 흰 지방 사이에 분홍 살이 갈라져 있습니다. 끝에 검붉은 살이 붙기도 합니다.', tail: '둥근 토막입니다. 가운데 등뼈가 있고 힘줄이 나이테처럼 보입니다.' };
/* 어종 탭 맨 위: 부위 하나를 골라 네 어종을 나란히 봅니다 */
const hueCompare = () => { const c = SHAPE_OF[S.hue] ? S.hue : 'aka'; return `<div class="box" id="huebox"><h2>같은 부위를 어종끼리 비교</h2>${chips3(Object.keys(SHAPE_OF).map(k => [k, THEMES.tuna.cuts[k].name]), c, 'huecut')}<p class="sub">${SHAPE_OF[c]}</p><div class="hues" style="margin-top:0">${['blue', 'south', 'eye', 'yellow'].map(v => hueTile(v, c, SPECIES[v].name)).join('')}</div></div>`; };
function hues(id) {
  const c = sameCut(id), sword = c === 'mek', list = sword ? ['mek', 'belly'].map(k => hueTile('sword', k, callOf('sword', k))) : ['blue', 'south', 'eye', 'yellow'].map(s => hueTile(s, c, SPECIES[s].name));
  return `<div class="rule"><h2>${sword ? '황새치 부위별 살 색' : '어종별 살 색'}</h2><p class="sub">${sword ? SPECIES.sword.look : `같은 ${THEMES.tuna.cuts[c].name} 자리도 어종에 따라 색이 다릅니다. ${SHAPE_OF[c]} 누르면 크게 보입니다.`}</p><div class="hues">${list.join('')}</div></div>`;
}
const bigHue = key => { if (GROWN[key.split('.')[0]]) return bigGrown(key); const [s, c] = key.split('.'), o = SPECIES[s]; return `<div class="zoom"><img src="d/${o.c[c][1]}.webp" alt="" width="640" height="453"><h2>${o.name} ${callOf(s, c)}</h2><p><strong>${o.c[c][0]}</strong></p>${SHAPE_OF[c] ? `<p>${SHAPE_OF[c]}</p>` : ''}<p>${o.look}</p></div>`; };
/* 어종 탭: 어종마다 부위를 모두 늘어놓습니다 */
const hueRow = s => `<div class="hue">${Object.entries(SPECIES[s].c).filter(x => x[1]).map(([c, x]) => `<button data-hue="${s}.${c}"><img src="d/${x[1]}.webp" alt="" width="108" height="76" loading="lazy" decoding="async">${callOf(s, c)}</button>`).join('')}</div>`;
const HUE_SRC = [['어종별 살 색 · 산큐', 'https://360life.shinyusha.co.jp/articles/-/3450'], ['어종별 살 색 · 마카로니', 'https://macaro-ni.jp/59601'], ['어종별 살 색 · 다카하시수산', 'https://r.goope.jp/takahashisuisan/menu'], ['어종별 살 색 · 마구로 고르는 법', 'https://ingredient-selection.com/tuna-selection/'], ['어종과 뱃살 · 가나가와현 어련', 'https://www.kngyoren.com/pages/230/'], ['황새치 뱃살 · 위키트리', 'https://www.wikitree.co.kr/articles/1180909']];
const hueNote = '어종별 그림은 자료에 적힌 색 설명에 맞춰 AI로 만든 것이며, 색을 잰 값이나 실제 사진이 아닙니다. 가마와 배꼽, 꼬리는 어종별 자료를 찾지 못해 그 어종의 속살과 뱃살 색에서 미루어 그렸습니다. 같은 어종도 크기와 신선도, 조명에 따라 다르게 보입니다.';
/* 방어는 크기, 양은 나이에 따라 살 색이 다릅니다. 그림은 tools/real/grow.py가 만듭니다 */
const GROWN = {
  bangeo: { title: '크기별 살 색', parts: { bae: ['뱃살', '클수록 흰 지방이 많아 뽀얗습니다. 작은 방어의 뱃살은 등살과 비슷하게 붉습니다.'], deung: ['등살', '작을수록 붉고, 클수록 지방이 섞여 옅어집니다.'] }, of: { deung: 'deung', jung: 'bae', bae: 'bae', baekkop: 'bae' },
    kinds: { big: ['대방어', '8kg 이상', { bae: '뽀얀 분홍색', deung: '옅은 분홍색' }], mid: ['중방어', '6~8kg', { bae: '분홍색', deung: '분홍색' }], small: ['소방어', '3~6kg', { bae: '붉은 기가 도는 분홍색', deung: '붉은 분홍색' }], bush: ['부시리', '다른 종류', { bae: '맑고 밝은 분홍색', deung: '밝은 살구색' }] } },
  lamb: { title: '나이별 살 색', parts: { french: ['프렌치랙', '나이가 들수록 살이 검붉어집니다. 뼈를 자른 자리도 분홍빛에서 하얀색으로 바뀝니다.'], deungsim: ['등심', '나이가 들수록 살 색이 진해지고 결이 거칠어집니다.'] }, of: { french: 'french', deungsim: 'deungsim', shoulder: 'french', tbone: 'french', ansim: 'deungsim' },
    kinds: { lamb: ['램', '12개월 미만', { french: '밝은 붉은 분홍색', deungsim: '밝은 붉은 분홍색' }], hogget: ['호겟', '10~18개월쯤', { french: '붉은색', deungsim: '붉은색' }], mutton: ['머튼', '그보다 나이 든 양', { french: '검붉은색', deungsim: '검붉은색' }] } }
};
const grownTiles = (g, c) => `<div class="hues" style="margin-top:0">${Object.entries(g.kinds).map(([k, [n, a, look]]) => `<button data-hue="${S.theme}.${k}.${c}"><img src="d/k-${S.theme}-${k}-${c}.webp" alt="" width="320" height="226" loading="lazy" decoding="async"><b>${n}</b><span>${a}, ${look[c]}</span></button>`).join('')}</div>`;
const grownBox = () => { const g = GROWN[S.theme], c = g.parts[S.hue] ? S.hue : Object.keys(g.parts)[0]; return `<div class="box" id="huebox"><h2>${g.title} 비교</h2>${chips3(Object.entries(g.parts).map(([k, [n]]) => [k, n]), c, 'huecut')}<p class="sub">${g.parts[c][1]}</p>${grownTiles(g, c)}</div>`; };
const grownOf = id => { const g = GROWN[S.theme], c = g?.of[id]; return c ? `<div class="rule"><h2>${g.title}</h2><p class="sub">${g.parts[c][1]} 누르면 크게 보입니다.</p>${grownTiles(g, c).replace('margin-top:0', 'margin-top:12px')}</div>` : ''; };
const bigGrown = key => { const [t, k, c] = key.split('.'), g = GROWN[t], [n, a, look] = g.kinds[k]; return `<div class="zoom"><img src="d/k-${t}-${k}-${c}.webp" alt="" width="640" height="453"><h2>${n} ${g.parts[c][0]}</h2><p><strong>${look[c]}</strong></p><p>${a}입니다. ${g.parts[c][1]}</p></div>`; };
const grownNote = '크기와 나이에 따른 살 색 그림은 자료의 말에 맞춰 AI 그림의 색을 바꾼 것이며, 색을 잰 값이나 실제 사진이 아닙니다. 모양은 같은 그림이라 색만 비교하세요. 신선도와 조명에 따라 다르게 보입니다.';
