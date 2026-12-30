/* 3D로 잘라 보기: 몸통에서 파는 부위까지 다섯 장면의 글과 자리, 그리고 그 화면입니다. 입체로 그리는 일은 body/scene.js가 이 화면을 열 때만 맡습니다.
   단면의 자리는 (가운데에서 옆으로, 높이)이고 높이는 등이 1, 배가 -1입니다.
   yc 십자의 가로선 높이, lay 눕히는 각도, mid 덩이의 가운데, view [좌우, 위아래, 거리], tags [이름, 옆, 높이, 이름표가 놓일 쪽(가로, 세로)]
   pieces: k 이름(부위 id와 같으면 그 부위로 이어짐), at 그 조각 안의 한 점, by 자르는 길, to 이름표가 놓일 쪽 */
const CUT3D = {
  tuna: { yc: .02, inner: '#C4474C', cavity: ['#E9CFCA', '#F4E9E4'], wet: 1, view0: [-24, 9, 17.2], aim0: [.85, -.05, 0], view1: [-64, 10, 5.6], view2: [-72, 8, 6.4],
    whole: '참치 한 마리입니다. 배가 가장 두툼한 자리를 파란 판처럼 가로로 자르겠습니다.',
    front: '머리 쪽을 떼고 정면에서 본 모습입니다. 가운데가 등뼈, 그 아래 빈 곳이 내장이 있던 자리입니다. 흰 십자대로 자르면 네 덩이가 됩니다.',
    four: '오른쪽 아래(4사분면)가 뱃살 덩이, 오른쪽 위가 등살 덩이입니다. 왼쪽 두 덩이는 거울처럼 똑같습니다.',
    tags: [['등', 0, .97, .6, -1], ['등뼈', -.04, .04, -1.5, -.9], ['내장이 있던 자리', -.12, -.68, -1.3, .5], ['옆구리', .76, .02, .9, .5], ['배 한가운데', 0, -.98, .5, .9]],
    low: { name: '아래쪽 · 뱃살 덩이', short: '뱃살 덩이', lay: -75, mid: [.42, -.42], view3: [-74, 14, 3.9], view4: [-70, 20, 5],
      say: '껍질을 바닥에 대고 눕혔습니다. 가게에서 뱃살을 잘라 보여 줄 때 자주 놓는 모습입니다.',
      ends: [['왼쪽', '배 한가운데', '얇고 기름진 끝입니다. 맨 끝이 배꼽입니다.'], ['가운데', '내장이 닿던 벽', '움푹한 흰 막입니다. 그 아래 살이 오도로입니다.'], ['오른쪽', '옆구리', '아래 모서리가 옆구리 껍질, 위 모서리가 등뼈입니다.']],
      tags: [['배 한가운데', .03, -.95, -.5, -1.1], ['내장이 닿던 벽', .24, -.6, -.1, -1.7], ['등뼈', .05, -.03, -.4, -1.2], ['혈합육', .36, -.02, 1.3, -1.2], ['옆구리', .72, 0, .8, .4], ['껍질', .52, -.71, -.3, .8]],
      parts: '배 끝에서 등뼈 쪽으로 갈수록 기름이 줄고 살이 붉어집니다. 등뼈 쪽 검붉은 살(혈합육)은 보통 떼어 냅니다.',
      pieces: [{ k: 'bae', say: '배 맨 아래 끝입니다. 힘줄이 많아 꼬들꼬들합니다.', at: [.08, -.955], to: [-.4, -1], by: [[[.13, -.9], [.24, -.98]]] },
        { k: 'oto', say: '내장이 닿던 벽 바깥쪽 살입니다. 흰 기름줄이 촘촘합니다.', at: [.35, -.72], to: [-.5, .95], by: [[[.24, -.54], [.72, -.5]], [[.13, -.9], [.24, -.98]]] },
        { k: 'chu', say: '옆구리 껍질을 따라 붙은 분홍 살입니다.', at: [.66, -.25], to: [.5, .95], by: [[[.56, .02], [.36, -.26], [.1, -.42]], [[.24, -.54], [.72, -.5]]] },
        { k: 'aka', say: '등뼈에 가까운 속살입니다. 기름이 적고 가장 붉습니다.', at: [.25, -.2], to: [.7, -1.2], by: [[[.56, .02], [.36, -.26], [.1, -.42]]] }] },
    up: { name: '위쪽 · 등살 덩이', short: '등살 덩이', lay: 75, mid: [.42, .45], view3: [-74, 14, 3.9], view4: [-70, 20, 4.8],
      say: '등살 덩이는 껍질이 위로 오게 놓았습니다. 내장이 닿는 벽이 없어 속까지 살로 차 있습니다.',
      ends: [['왼쪽', '등 한가운데', '등지느러미가 있던 쪽입니다.'], ['가운데', '두툼한 붉은 살', '껍질에서 멀어질수록 기름이 줄어듭니다.'], ['오른쪽', '옆구리', '위 모서리가 옆구리 껍질, 아래 모서리가 등뼈입니다.']],
      tags: [['등 한가운데', .04, .95, -.3, -1], ['껍질', .5, .74, 0, -.9], ['옆구리', .74, .05, .7, -.6], ['등뼈', .05, .06, .6, .7], ['붉은 속살', .3, .36, -.9, 1.5]],
      parts: '껍질 바로 아래 분홍 살은 등 쪽 주도로, 등뼈 쪽 붉은 살은 적신입니다. 오도로는 배 쪽에만 있습니다.',
      pieces: [{ k: 'chu', say: '껍질 아래에 얇게 붙은 분홍 살입니다. 배 쪽 주도로보다 담백합니다.', at: [.3, .76], to: [-.6, -1], by: [[[.56, .02], [.42, .4], [0, .74]]] }, { k: 'aka', say: '등뼈에 가까운 속살입니다. 덩이가 크고 색이 고릅니다.', at: [.25, .3], to: [.3, 1.4], by: [[[.56, .02], [.42, .4], [0, .74]]] }] },
    src: [['십자로 나눈 참치와 부위 · 교군', 'https://gyogun.net/blog/visiting/maguro_bui/'], ['참치 부위 · 혼마구로', 'https://honmaguro.official.ec/p/00004'], ['참치 부위 · 마루코수산', 'https://www.maruko-fish.co.jp/tuna-bui.html'], ['참다랑어 해체 · Cooking Issues', 'https://cookingissues.com/2009/10/20/kindai-tuna-breakdown-how-to-cut-up-and-serve-a-whole-sustainable-bluefin/']] },
  beef: { yc: .29, inner: '#A62A2E', cavity: ['#B8433F', '#EBD9C6'], ribs: 1, gap: [.47, .57, '#A62A2E'], bare: ['#F1E4D3', '#FFFDF6'], view0: [-24, 9, 11.8], aim0: [-.2, -.7, 0], view1: [-64, 10, 5.6], view2: [-72, 8, 6.4],
    whole: '소 한 마리입니다. 앞다리 바로 뒤, 여덟 번째 갈비뼈쯤을 파란 판처럼 가로로 자르겠습니다.',
    front: '앞쪽을 떼고 정면에서 본 모습입니다. 갈비뼈가 등뼈에서 배까지 둥글게 내려오고, 그 안이 내장이 있던 자리입니다. 소는 등뼈가 위쪽에 있어 십자의 가로선도 참치보다 위입니다.',
    four: '가죽을 벗기고 넷으로 나눴습니다. 위쪽이 등심 덩이, 아래쪽이 갈비와 업진살 덩이입니다. 왼쪽과 오른쪽은 거울처럼 똑같습니다.',
    tags: [['등', 0, .96, .6, -1], ['등뼈', -.05, .45, -1.6, -1.2], ['갈비뼈', -.56, -.05, -1, .3], ['내장이 있던 자리', .1, -.3, 2.3, 1.2], ['옆구리', .7, -.05, 1, -.4], ['배 한가운데', 0, -.98, -.9, .5]],
    low: { name: '아래쪽 · 갈비와 뱃살 덩이', short: '갈비와 뱃살 덩이', lay: -75, mid: [.48, -.42], view3: [-74, 16, 4.1], view4: [-70, 22, 4.8],
      say: '참치 뱃살과 같은 방향으로 바깥쪽을 바닥에 대고 눕혔습니다. 움푹한 쪽이 내장이 닿던 벽이고 갈비뼈가 줄지어 보입니다.',
      ends: [['왼쪽', '배 한가운데', '뼈 대신 물렁뼈와 층진 살이 있습니다. 업진살 자리입니다.'], ['가운데', '옆구리', '내장이 닿던 벽 바로 아래에 갈비뼈가 지나갑니다.'], ['오른쪽', '등 쪽 끝', '등심 덩이에서 잘라 낸 자리입니다.']],
      tags: [['배 한가운데', .03, -.9, -.2, -1], ['물렁뼈', .3, -.73, .1, -1.6], ['내장이 닿던 벽', .5, -.2, -.1, -1.4], ['등 쪽 끝', .55, .27, .3, -.9], ['갈비뼈', .56, -.12, .7, 1.5], ['바깥쪽 기름', .5, -.75, -.4, .8]],
      parts: '뼈가 있는 쪽이 갈비, 물렁뼈 아래로 살과 기름이 층진 쪽이 업진살입니다. 업진살은 물렁뼈를 떼고 팝니다.',
      pieces: [{ k: 'eopjin', say: '갈비 아래 배 쪽 살입니다. 살과 기름이 층층이 보입니다.', at: [.3, -.86], to: [-.3, 1.1], by: [[[.42, -.54], [.62, -.6]]] }, { k: 'kkotgalbi', say: '6~8번째 갈비뼈에 붙은 살입니다. 자른 면에 뼈와 살이 함께 보입니다.', at: [.62, -.1], to: [.2, 1.1], by: [[[.42, -.54], [.62, -.6]]] }] },
    up: { name: '위쪽 · 등심 덩이', short: '등심 덩이', lay: 0, mid: [.33, .62], view3: [-70, 14, 3.05], view4: [-66, 18, 3.8],
      say: '등뼈 옆에 붙은 덩이를 선 모습 그대로 두었습니다. 둥근 살이 꽃등심입니다.',
      ends: [['왼쪽', '등뼈', '몸의 한가운데입니다. 등뼈를 반으로 갈랐습니다.'], ['가운데', '둥근 등심살', '마블링이 가장 잘 보이는 자리입니다.'], ['오른쪽', '옆구리 쪽', '바깥 기름과 갈비 덩이로 이어집니다.']],
      tags: [['등뼈', .04, .45, -1, .1], ['등심살', .26, .6, -1.7, -1.4], ['바깥쪽 기름', .32, .84, .6, -.8], ['갈비뼈', .3, .395, -.4, 1.3]],
      parts: '뼈를 발라낸 둥근 살이 꽃등심이고, 길게 남긴 갈비뼈를 붙인 채 자르면 토마호크입니다.',
      pieces: [{ k: 'kkot', say: '가운데 둥근 살과 그 위를 덮은 새우살이 보입니다.', at: [.3, .6], to: [.4, -1.7], by: [[[0, .92], [.03, .56], [.11, .5], [.14, .43], [.28, .415], [.42, .345], [.485, .29]]] }, { k: 'bone', link: 'toma', n: '등뼈와 갈비뼈', say: '발라낸 뼈입니다. 갈비뼈를 붙여 자른 것이 토마호크입니다.', dy: -.16, dz: -.3, at: [.05, .42], to: [-.2, 1.1], by: [[[0, .92], [.03, .56], [.11, .5], [.14, .43], [.28, .415], [.42, .345], [.485, .29]]] }] },
    src: [['소고기 부위 · 한우자조금', 'https://k-beef.or.kr/web/kor/contents/M040-04'], ['소 분할 기준 · 캐나다 식품검사청', 'https://inspection.canada.ca/en/food-labels/labelling/industry/meat-and-poultry-products/meat-cuts/beef']] },
  pork: { yc: .29, inner: '#DB8A85', cavity: ['#E0A09A', '#F3E2D2'], ribs: 1, gap: [.44, .54, '#DB8A85'], rib: [.33, -.49], bare: ['#EFCFBC', '#FBE9DE'], view0: [-24, 9, 13.4], aim0: [-.3, -.4, 0], view1: [-64, 10, 5.6], view2: [-72, 8, 6.4],
    whole: '돼지 한 마리입니다. 앞다리와 뒷다리 사이, 갈비가 있는 몸통을 파란 판처럼 가로로 자르겠습니다.',
    front: '앞쪽을 떼고 정면에서 본 모습입니다. 갈비뼈가 등뼈에서 둥글게 내려오고, 그 안이 내장이 있던 자리입니다. 돼지도 등뼈가 위쪽에 있어 십자의 가로선이 참치보다 위입니다.',
    four: '위쪽이 등심 덩이, 아래쪽이 삼겹살 덩이입니다. 왼쪽과 오른쪽은 거울처럼 똑같습니다.',
    tags: [['등', 0, .96, .6, -1], ['등뼈', -.05, .45, -1.6, -1.2], ['갈비뼈', -.53, -.05, -1.1, .3], ['내장이 있던 자리', .1, -.3, 2.4, 1.2], ['옆구리', .78, -.05, .9, -.4], ['배 한가운데', 0, -.98, -.9, .5]],
    low: { name: '아래쪽 · 삼겹살 덩이', short: '삼겹살 덩이', lay: -75, mid: [.48, -.42], view3: [-74, 16, 4.1], view4: [-70, 22, 4.9], gap: .3,
      say: '참치 뱃살과 같은 방향으로 껍질을 바닥에 대고 눕혔습니다. 움푹한 쪽이 내장이 닿던 벽입니다.',
      ends: [['왼쪽', '배 한가운데', '살과 기름이 번갈아 층을 이룹니다.'], ['가운데', '옆구리', '내장이 닿던 벽, 갈비뼈, 살과 기름, 껍질 차례입니다.'], ['오른쪽', '등 쪽 끝', '등심 덩이에서 잘라 낸 자리입니다.']],
      tags: [['배 한가운데', .03, -.85, -.2, -1.1], ['오돌뼈', .28, -.68, .1, -1.6], ['내장이 닿던 벽', .46, -.2, -.1, -1.4], ['등 쪽 끝', .6, .27, .4, -.9], ['갈비뼈', .53, -.1, .8, 1.6], ['껍질', .55, -.77, -.3, .8]],
      parts: '갈비뼈를 걷어 내면 남는 것이 삼겹살입니다. 갈비뼈 끝의 물렁뼈가 남은 것이 오돌뼈입니다. 껍질까지 붙여 팔면 오겹살입니다.',
      pieces: [{ k: 'samgyeop', say: '살과 기름이 번갈아 보이는 이 단면이 진열대의 삼겹살입니다.', at: [.65, -.25], to: [-.5, 1], by: ['rib'] }, { k: 'rib', n: '걷어 낸 갈비뼈', say: '삼겹살 안쪽에서 떼어 낸 뼈판입니다. 이 뼈의 등뼈 쪽 윗부분이 등갈비입니다.', dy: .3, at: [.5, -.1], to: [.3, -1.2], by: ['rib'] }] },
    up: { name: '위쪽 · 등심 덩이', short: '등심 덩이', lay: 0, mid: [.36, .62], view3: [-70, 14, 3.05], view4: [-66, 18, 3.8],
      say: '등뼈 옆에 붙은 덩이를 선 모습 그대로 두었습니다. 둥근 살이 등심입니다.',
      ends: [['왼쪽', '등뼈', '몸의 한가운데입니다. 등뼈를 반으로 갈랐습니다.'], ['가운데', '둥근 등심살', '기름이 적고 색이 고릅니다.'], ['오른쪽', '옆구리 쪽', '등 기름과 껍질, 삼겹살 덩이로 이어집니다.']],
      tags: [['등뼈', .04, .45, -1, .1], ['등심살', .26, .57, -1.8, -1.3], ['등 기름', .35, .8, .7, -.9], ['갈비뼈', .3, .4, -.4, 1.3]],
      parts: '뼈를 발라낸 둥근 살이 등심이고, 등뼈 쪽 갈비를 살이 붙은 채 떼면 등갈비입니다. 등 기름은 대부분 깎아 냅니다.',
      pieces: [{ k: 'deungsim', say: '한 덩이로 둥근 살입니다. 기름이 바깥에만 있습니다.', at: [.3, .6], to: [.4, -1.7], by: [[[0, .82], [.03, .56], [.11, .5], [.14, .45], [.28, .43], [.4, .36], [.455, .29]]] }, { k: 'deunggalbi', say: '등뼈에 붙은 갈비 윗부분입니다. 등뼈는 따로 떼어 냅니다.', dy: -.16, dz: -.3, at: [.05, .42], to: [-.2, 1.1], by: [[[0, .82], [.03, .56], [.11, .5], [.14, .45], [.28, .43], [.4, .36], [.455, .29]]] }] },
    src: [['돼지 분할 기준 · 캐나다 식품검사청', 'https://inspection.canada.ca/en/food-labels/labelling/industry/meat-and-poultry-products/meat-cuts/pork'], ['삼겹살을 이루는 근육 · 한국축산식품학회지', 'https://koreascience.kr/article/JAKO201519264065374.pdf'], ['고기 몸통의 구조 · 겔프대', 'https://animalbiosciences.uoguelph.ca/~swatland/ch4_1.htm']] }
};
for (const k in CUT3D) Object.assign(CUT3D[k], { shape: `body/${k}.json`, side: `body/${k}-side.webp`, fin: `body/${k}-fin.webp`, cut: `body/${k}-cut.webp` });

/* 화면 */
const STEP3D = ['통째', '정면', '4등분', '한 덩이', '파는 부위'], B3 = { step: 0, pick: 'low', on: '', view: null, run: 0 };
const pieceName = (t, p) => p.n || THEMES[t].cuts[p.k].name;
function bodyText() {
  const t = S.theme, c = CUT3D[t], w = c[B3.pick], s = B3.step, two = s > 2 ? `<div class="switch">${['low', 'up'].map(k => `<button data-b3pick="${k}" aria-pressed="${k === B3.pick}">${c[k].short}</button>`).join('')}</div>` : '';
  const say = [c.whole, c.front, c.four, w.say, w.parts][s], title = ['어디를 자르나', '정면에서 본 단면', '십자로 네 덩이', w.short, w.short + '에서 나오는 부위'][s];
  return `${two}<div><h2>${title}</h2><p style="margin-top:6px">${say}</p></div>${s === 3 ? `<ul class="ends">${w.ends.map(([a, b, d]) => `<li><span>${a}</span><b>${b}</b><p>${d}</p></li>`).join('')}</ul>` : ''}${s === 4 ? `<ul class="sold">${w.pieces.map(p => { const id = p.link || (THEMES[t].cuts[p.k] ? p.k : ''), body = `${id ? `<img src="${faceSrc(t, id, 'front')}" alt="" width="104" height="74">` : ''}<div><b>${pieceName(t, p)}</b><p>${p.say}</p></div>`; return `<li data-piece="${p.k}">${id ? `<a href="#${t}-c-${id}">${body}${ic(I.right, 18, 2)}</a>` : body}</li>`; }).join('')}</ul><p class="tiny">사진을 누르면 그 부위의 정면, 측면, 마트 포장을 볼 수 있습니다.</p>` : ''}`;
}
const bodyNav = (s = B3.step) => `<button class="btn" data-b3step="${s - 1}"${s ? '' : ' disabled'}>${ic(I.back, 18, 2)}이전</button><button class="btn main" data-b3step="${s < 4 ? s + 1 : 0}">${s < 4 ? '다음' : '처음부터'}${s < 4 ? ic(I.right, 18, 2) : ''}</button>`;
const bodyPage = () => `<div class="band"><div class="top"><a class="icon" style="margin-left:-10px" href="#${S.theme}-cut" aria-label="부위 화면으로">${ic(I.back)}</a><h1 style="flex:1;font-size:var(--f22)">3D로 잘라 보기</h1></div><div class="themes">${Object.keys(CUT3D).map(k => `<a href="#${k}-body"${k === S.theme ? ' aria-current="true"' : ''}>${THEMES[k].name}</a>`).join('')}</div>
<div class="b3" role="img" aria-label="${THEMES[S.theme].name} 몸통을 자르는 입체 그림"><p class="b3wait">입체 그림을 여는 중입니다.</p><svg aria-hidden="true"></svg><div class="b3tags" aria-hidden="true"></div></div><p class="tiny" style="text-align:center;margin-top:4px">그림을 옆으로 밀면 돌아갑니다. <button class="home" data-b3home>제자리로</button></p></div>
<ol class="b3steps">${STEP3D.map((n, i) => `<li><button data-b3step="${i}" aria-current="${i === B3.step ? 'step' : 'false'}"><i>${i + 1}</i>${n}</button></li>`).join('')}</ol>
<div class="two even b3nav">${bodyNav()}</div>
<div class="box" id="b3text" aria-live="polite">${bodyText()}</div><div class="box" style="padding-bottom:28px"><details><summary>자료와 출처</summary><p>몸 안의 자리를 알기 쉽게 줄인 교육용 모형입니다. 부위의 순서와 자리는 아래 자료를 따랐고, 두께와 크기는 잰 값이 아닙니다. 살과 겉모습의 결은 AI로 만든 그림입니다. 갈비뼈는 뒤로 비스듬히 누워 있지만 한 단면에 다 보이도록 이어 그렸습니다. 가게마다 자르는 자리와 이름이 다를 수 있습니다.</p><ul>${CUT3D[S.theme].src.map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ul></details></div>`;
/* 이름표: 가리키는 점을 화면 자리로 옮기고, 넘치거나 겹치지 않게 놓습니다 */
function bodyTags() {
  const v = B3.view, box = $('.b3'); if (!v || !box) return; const c = CUT3D[S.theme], w = c[B3.pick], s = B3.step, W = box.clientWidth, H = box.clientHeight, turned = Math.abs(v.state.yaw) > 48 || B3.busy;
  const list = turned ? [] : s === 0 ? [['자를 자리', 0, 1.25, .5, -.6, '']] : s === 1 ? c.tags.map(t => [...t, '']) : s === 2 ? [[c.up.short, .3, .6, 1.4, -1.5, 'up'], [c.low.short, .55, -.5, 1.1, 1.6, 'low']] : s === 3 ? w.tags.map(t => [...t, '']) : w.pieces.map(p => [pieceName(S.theme, p), ...p.at, ...p.to, p.k]);
  const el = $('.b3tags', box), key = s + B3.pick + turned; if (el.dataset.key !== key) { el.dataset.key = key; el.innerHTML = list.map(t => `<span${s === 2 && t[5] === B3.pick || s === 4 && t[5] === B3.on ? ' class="on"' : ''}>${t[0]}</span>`).join(''); }
  const put = [], line = list.map((t, i) => { const [x, y] = v.place(t[5], t[1], t[2]), e = el.children[i], a = e.offsetWidth, b = e.offsetHeight; let X = x + t[3] * 42, Y = y + t[4] * 42; X = Math.max(a / 2 + 4, Math.min(W - a / 2 - 4, X)); Y = Math.max(b / 2 + 3, Math.min(H - b / 2 - 3, Y));
    for (let n = 0; n < 12 && put.some(p => Math.abs(p[0] - X) < (p[2] + a) / 2 + 3 && Math.abs(p[1] - Y) < (p[3] + b) / 2 + 3); n++) Y += (t[4] < 0 ? -1 : 1) * 6 * (Y < b || Y > H - b ? -1 : 1); put.push([X, Y, a, b]); e.style.transform = `translate(${X - a / 2}px,${Y - b / 2}px)`; return `<path d="M${X.toFixed(1)} ${Y.toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2"/>`; });
  $('svg', box).innerHTML = line.join('');
}
async function bodyOpen() {
  const box = $('.b3'), run = ++B3.run, theme = S.theme; if (!CUT3D[theme][B3.pick]) B3.pick = 'low';
  try {
    const { open } = await import('./body/scene.js'), v = await open(box, CUT3D[theme], { step: B3.step, pick: B3.pick, frame: (p, busy) => { if (B3.run !== run) return; B3.busy = busy; bodyTags(); }, tap: k => { if (B3.step === 2) bodyGo(3, k.slice(0, k.endsWith('L') ? -1 : 9)); else if (B3.step === 4) { B3.on = k; $('.b3tags').dataset.key = ''; bodyTags(); $$('[data-piece]').forEach(e => e.classList.toggle('on', e.dataset.piece === k)); } } });
    if (B3.run !== run) return v.close(); B3.view = v; $('.b3wait')?.remove(); bodyTags(); document.fonts?.ready.then(bodyTags);
  } catch (e) { console.error(e); if (B3.run === run && $('.b3wait')) $('.b3wait').textContent = '이 휴대폰에서는 입체 그림을 열 수 없습니다. 아래 글과 부위 사진은 그대로 보실 수 있습니다.'; }
}
function bodyShut() { B3.run++; B3.view?.close(); B3.view = null; }
function bodyGo(step, pick = B3.pick) {
  const had = document.activeElement?.closest('.b3nav'); B3.step = step; B3.pick = pick; B3.on = ''; $('#b3text').innerHTML = bodyText(); $('.b3nav').innerHTML = bodyNav(); if (had) $('.b3nav .main').focus({ preventScroll: true }); $$('.b3steps button').forEach((b, i) => b.setAttribute('aria-current', i === step ? 'step' : 'false')); B3.view?.show(step, pick);
}
