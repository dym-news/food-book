/* 3D로 잘라 보기: 통째에서 마트 포장까지의 글과 자리, 그리고 그 화면입니다. 입체로 그리는 일은 body/scene.js가 이 화면을 열 때만 맡습니다.
   chunks 통째를 가르는 자리: z 구간 이름, x 몸길이 자리(머리가 -), y 높이, cap 자른 면에 입힐 단면
   zones 구간: sec 단면 그림(body/s-이름.webp, main은 body/분야-cut.webp), x 단면을 볼 자리, disc 다리처럼 둥근 토막, blocks 나눈 덩이, also 이 단면에 안 보이는 부위
   덩이: lay 눕히는 각도, mid 가운데, loaf 뼈째 썬 장마다의 단면. reg는 body/분야.json 안의 다각형 이름
   조각: k 이름(부위 id와 같으면 그 부위로 이어짐, 다르면 link), at 그 조각 안의 한 점, by 자르는 길, to 이름표가 놓일 쪽
   단면의 자리는 (가운데에서 옆으로, 높이)이고 높이는 등이 1, 배가 -1입니다. yc는 십자의 가로선 높이 */
const KBEEF = ['소고기 부위 설명 · 한우자조금', 'https://k-beef.or.kr/web/kor/contents/M040-04'], SWAT = ['고기 몸통의 구조 · 겔프대', 'https://animalbiosciences.uoguelph.ca/~swatland/ch4_1.htm'];
const CUT3D = {
  tuna: { yc: .02, inner: '#C4474C', cavity: ['#E9CFCA', '#F4E9E4'], wet: 1, apart: .4, view0: [-34, 12],
    whole: '참치 한 마리를 구간마다 잘라 떼어 놓았습니다. 앞쪽 배가 가장 기름지고 꼬리로 갈수록 담백해집니다. 보고 싶은 구간을 누르세요.',
    chunks: [{ x: [-99, -1.35], cap: [0, 'tuna-kama'] }, { z: 'kama', x: [-1.35, -.75], cap: ['tuna-kama', 'tuna-kama'] }, { z: 'front', x: [-.75, .65], cap: ['main', 'main'] }, { z: 'rear', x: [.65, 2.3], cap: ['tuna-rear', 'tuna-rear'] }, { z: 'tail', x: [2.3, 99], cap: ['tuna-tail', 0] }],
    zones: [
      { id: 'kama', name: '가마', sec: 'tuna-kama', x: -1.35, what: '아가미 바로 뒤, 가슴지느러미가 붙은 자리', cuts: ['kama'],
        front: '아가미 바로 뒤를 자른 면입니다. 배 쪽에 활처럼 휜 어깨뼈가 지나가고, 뼈와 껍질 사이의 살이 가마입니다. 한 마리에서 왼쪽과 오른쪽 두 개만 나옵니다.',
        four: '아래쪽 덩이가 가마이고, 위쪽은 등살의 맨 앞부분입니다.',
        tags: [['어깨뼈', .48, -.35, 1.3, .9], ['등뼈', -.05, .04, -1.5, -.9], ['내장이 있던 자리', -.12, -.5, -1.2, .7], ['등살', .3, .45, 1.6, -.9]],
        blocks: [{ id: 'low', short: '가마 덩이', lay: -75, mid: [.42, -.42], view3: [-74, 14], view4: [-70, 20], say: '껍질을 바닥에 대고 눕혔습니다. 휜 뼈가 살 사이를 지나갑니다.', tags: [['어깨뼈', .5, -.42, -.2, -1.8], ['내장이 닿던 벽', .37, -.5, -1, -1.5], ['껍질', .66, -.52, .3, 1.2], ['배 쪽 끝', .1, -.95, -.5, -1.2]], parts: '뼈와 껍질을 붙인 채 덩이로 팝니다. 배 쪽 살은 기름지고 등 쪽으로 갈수록 붉습니다. 살만 발라내면 세모난 덩이가 됩니다.', pieces: [{ k: 'kama', say: '뼈 둘레의 살입니다. 겉은 기름지고 속은 쫄깃합니다.', at: [.6, -.3], to: [.6, -1.6] }] },
          { id: 'up', short: '등살 앞쪽', lay: 75, mid: [.42, .45], view3: [-74, 14], view4: [-70, 20], say: '앞토막 등살과 이어지는 덩이입니다.', tags: [['껍질', .5, .74, 0, -.9], ['등뼈', .05, .06, .6, .7], ['붉은 속살', .3, .4, -.9, 1.5]], parts: '껍질 바로 아래는 분홍 살, 속은 붉은 적신입니다.', pieces: [{ k: 'chu', say: '껍질 아래에 얇게 붙은 분홍 살입니다.', at: [.3, .8], to: [-.6, -1], by: [[[.6, .02], [.46, .42], [0, .8]]] }, { k: 'aka', say: '등뼈에 가까운 붉은 살입니다.', at: [.25, .35], to: [.3, 1.4], by: [[[.6, .02], [.46, .42], [0, .8]]] }] }] },
      { id: 'front', name: '앞토막', sec: 'main', x: -.75, what: '배가 가장 두툼하고 기름진 자리', cuts: ['oto', 'bae', 'chu', 'aka'],
        front: '배가 가장 두툼한 자리를 자른 면입니다. 가운데가 등뼈, 그 아래 빈 곳이 내장이 있던 자리입니다. 흰 십자대로 자르면 네 덩이가 됩니다.',
        four: '오른쪽 아래가 뱃살 덩이, 오른쪽 위가 등살 덩이입니다. 왼쪽 두 덩이는 거울처럼 똑같습니다.', tags: [['등', 0, .97, .6, -1], ['등뼈', -.04, .04, -1.5, -.9], ['내장이 있던 자리', -.12, -.68, -1.3, .5], ['옆구리', .76, .02, .9, .5], ['배 한가운데', 0, -.98, .5, .9]],
        blocks: [{ id: 'low', name: '아래쪽 · 뱃살 덩이', short: '뱃살 덩이', lay: -75, mid: [.42, -.42], view3: [-74, 14, 3.9], view4: [-70, 20, 5],
      say: '껍질을 바닥에 대고 눕혔습니다. 가게에서 뱃살을 잘라 보여 줄 때 자주 놓는 모습입니다.',
      ends: [['왼쪽', '배 한가운데', '얇고 기름진 끝입니다. 맨 끝이 배꼽입니다.'], ['가운데', '내장이 닿던 벽', '움푹한 흰 막입니다. 그 아래 살이 오도로입니다.'], ['오른쪽', '옆구리', '아래 모서리가 옆구리 껍질, 위 모서리가 등뼈입니다.']],
      tags: [['배 한가운데', .03, -.95, -.5, -1.1], ['내장이 닿던 벽', .24, -.6, -.1, -1.7], ['등뼈', .05, -.03, -.4, -1.2], ['혈합육', .36, -.02, 1.3, -1.2], ['옆구리', .72, 0, .8, .4], ['껍질', .52, -.71, -.3, .8]],
      parts: '배 끝에서 등뼈 쪽으로 갈수록 기름이 줄고 살이 붉어집니다. 등뼈 쪽 검붉은 살(혈합육)은 보통 떼어 냅니다.',
      pieces: [{ k: 'bae', say: '배 맨 아래 끝입니다. 힘줄이 많아 꼬들꼬들합니다.', at: [.08, -.955], to: [-.4, -1], by: [[[.13, -.9], [.24, -.98]]] },
        { k: 'oto', say: '내장이 닿던 벽 바깥쪽 살입니다. 흰 기름줄이 촘촘합니다.', at: [.35, -.72], to: [-.5, .95], by: [[[.24, -.54], [.72, -.5]], [[.13, -.9], [.24, -.98]]] },
        { k: 'chu', say: '옆구리 껍질을 따라 붙은 분홍 살입니다.', at: [.66, -.25], to: [.5, .95], by: [[[.56, .02], [.36, -.26], [.1, -.42]], [[.24, -.54], [.72, -.5]]] },
        { k: 'aka', say: '등뼈에 가까운 속살입니다. 기름이 적고 가장 붉습니다.', at: [.25, -.2], to: [.7, -1.2], by: [[[.56, .02], [.36, -.26], [.1, -.42]]] }] }, { id: 'up', name: '위쪽 · 등살 덩이', short: '등살 덩이', lay: 75, mid: [.42, .45], view3: [-74, 14, 3.9], view4: [-70, 20, 4.8],
      say: '등살 덩이는 껍질이 위로 오게 놓았습니다. 내장이 닿는 벽이 없어 속까지 살로 차 있습니다.',
      ends: [['왼쪽', '등 한가운데', '등지느러미가 있던 쪽입니다.'], ['가운데', '두툼한 붉은 살', '껍질에서 멀어질수록 기름이 줄어듭니다.'], ['오른쪽', '옆구리', '위 모서리가 옆구리 껍질, 아래 모서리가 등뼈입니다.']],
      tags: [['등 한가운데', .04, .95, -.3, -1], ['껍질', .5, .74, 0, -.9], ['옆구리', .74, .05, .7, -.6], ['등뼈', .05, .06, .6, .7], ['붉은 속살', .3, .36, -.9, 1.5]],
      parts: '껍질 바로 아래 분홍 살은 등 쪽 주도로, 등뼈 쪽 붉은 살은 적신입니다. 오도로는 배 쪽에만 있습니다.',
      pieces: [{ k: 'chu', say: '껍질 아래에 얇게 붙은 분홍 살입니다. 배 쪽 주도로보다 담백합니다.', at: [.3, .76], to: [-.6, -1], by: [[[.56, .02], [.42, .4], [0, .74]]] }, { k: 'aka', say: '등뼈에 가까운 속살입니다. 덩이가 크고 색이 고릅니다.', at: [.25, .3], to: [.3, 1.4], by: [[[.56, .02], [.42, .4], [0, .74]]] }] }],
        also: [['akami', '눈다랑어를 같은 방법으로 자른 등살입니다.'], ['bok', '눈다랑어를 같은 방법으로 자른 뱃살입니다.']] },
      { id: 'rear', name: '뒷토막', sec: 'tuna-rear', x: .65, what: '내장 자리가 끝나는 뒤쪽 몸통', cuts: ['chu', 'aka'],
        front: '내장이 있던 자리가 거의 끝난 뒤쪽을 자른 면입니다. 배에도 살이 꽉 차 있습니다. 앞토막보다 기름이 적어 오도로는 나오지 않습니다.',
        four: '위아래 덩이가 비슷하게 생겼습니다. 배 쪽 덩이의 껍질 가까운 살이 조금 더 기름집니다.',
        tags: [['등', 0, .97, .6, -1], ['등뼈', -.04, .04, -1.5, -.9], ['혈합육', .4, .02, 1.6, .3], ['배 쪽 기름', .2, -.86, .9, .8]],
        blocks: [{ id: 'low', short: '뱃살 덩이', lay: -75, mid: [.42, -.45], view3: [-74, 14], view4: [-70, 20], say: '껍질을 바닥에 대고 눕혔습니다. 앞토막과 달리 움푹 파인 벽이 거의 없습니다.', tags: [['배 한가운데', .03, -.95, -.5, -1.1], ['등뼈', .05, -.03, -.4, -1.2], ['혈합육', .4, -.02, 1.1, -1.2], ['껍질', .52, -.75, -.3, .8]], parts: '껍질 쪽 분홍 살이 주도로, 등뼈 쪽 붉은 살이 적신입니다.', pieces: [{ k: 'chu', say: '배 껍질을 따라 붙은 분홍 살입니다. 앞토막보다 기름이 적습니다.', at: [.42, -.75], to: [-.4, 1], by: [[[.62, .02], [.5, -.42], [0, -.5]]] }, { k: 'aka', say: '등뼈에 가까운 붉은 살입니다.', at: [.25, -.25], to: [.5, -1.4], by: [[[.62, .02], [.5, -.42], [0, -.5]]] }] },
          { id: 'up', short: '등살 덩이', lay: 75, mid: [.42, .45], view3: [-74, 14], view4: [-70, 20], say: '껍질이 위로 오게 놓았습니다. 속까지 붉은 살로 차 있습니다.', tags: [['등 한가운데', .04, .95, -.3, -1], ['껍질', .5, .74, 0, -.9], ['등뼈', .05, .06, .6, .7], ['붉은 속살', .3, .4, -.9, 1.5]], parts: '껍질 아래 분홍 살이 얇아지고, 대부분이 적신입니다.', pieces: [{ k: 'chu', say: '껍질 아래에 얇게 붙은 분홍 살입니다.', at: [.3, .82], to: [-.6, -1], by: [[[.62, .02], [.48, .46], [0, .82]]] }, { k: 'aka', say: '덩이가 크고 색이 고른 붉은 살입니다.', at: [.25, .35], to: [.3, 1.4], by: [[[.62, .02], [.48, .46], [0, .82]]] }] }] },
      { id: 'tail', name: '꼬리', sec: 'tuna-tail', x: 2.3, disc: 1, what: '꼬리지느러미 앞의 가는 몸통', cuts: ['tail'],
        front: '꼬리지느러미 앞을 둥글게 자른 면입니다. 등뼈를 가운데 두고 네 덩이의 살이 둘러싸고, 힘줄이 나이테처럼 동그랗게 보입니다. 옆으로 난 검붉은 띠가 혈합육입니다.',
        tags: [['등뼈', 0, .03, -1.7, -1.1], ['혈합육', .4, .02, 1.6, .5], ['고리 모양 힘줄', .3, .62, 1.2, -1], ['껍질', -.55, -.68, -.9, .7]],
        blocks: [{ id: 'all', all: 1, both: 1, short: '꼬리 토막', view4: [-66, 14], parts: '십자로 나누지 않고 뼈째 둥글게 썰어 팝니다. 많이 움직이는 자리라 힘줄이 많아 주로 익혀 먹습니다.', pieces: [{ k: 'tail', say: '둥근 단면이 그대로 한 장이 됩니다.', to: [-1.3, -1.3] }] }],
        also: [['mek', '황새치 몸통을 꼬리처럼 둥글게 자른 살입니다. 다랑어가 아닙니다.']] }],
    src: [['십자로 나눈 참치와 부위 · 교군', 'https://gyogun.net/blog/visiting/maguro_bui/'], ['참치 부위 · 혼마구로', 'https://honmaguro.official.ec/p/00004'], ['참치 부위 · 마루코수산', 'https://www.maruko-fish.co.jp/tuna-bui.html'], ['참다랑어 해체 · Cooking Issues', 'https://cookingissues.com/2009/10/20/kindai-tuna-breakdown-how-to-cut-up-and-serve-a-whole-sustainable-bluefin/'], ['참치 가마살 · YTN', 'https://www.ytn.co.kr/_ln/0120_201501141006418009']] },
  beef: { yc: .29, inner: '#B5353A', cavity: ['#B8433F', '#EBD9C6'], ribs: 1, gap: [.47, .57, '#A62A2E'], bare: ['#F1E4D3', '#FFFDF6'], apart: .42, low: .3, view0: [-36, 11],
    whole: '소 한 마리를 구간마다 잘라 떼어 놓았습니다. 많이 움직이는 목과 다리는 살이 단단하고, 등과 허리는 부드럽습니다. 보고 싶은 구간을 누르세요.',
    chunks: [{ x: [-99, -1.85], cap: [0, 'beef-chuck'] }, { z: 'chuck', x: [-1.85, -.38], y: [-1.12, 99], cap: ['beef-chuck', 'beef-chuck'] }, { z: 'rib', x: [-.38, .45], y: [-1.6, 99], cap: ['main', 'main'] }, { z: 'loin', x: [.45, 1.2], cap: ['beef-loin1', 'beef-loin3'] }, { z: 'hip', x: [1.2, 1.78], y: [-.95, 99], cap: ['beef-hip', 'beef-hip'] }, { z: 'round', x: [1.78, 99], y: [-.95, 99], cap: ['beef-hip', 0] }, { z: 'shank', x: [-1.7, -.38], y: [-99, -1.12] }, { z: 'shank', x: [1.2, 99], y: [-99, -.95] }],
    zones: [
      { id: 'chuck', name: '목과 앞다리', sec: 'beef-chuck', x: -1.2, what: '어깨뼈와 앞쪽 갈비뼈가 있는 자리', cuts: ['wit', 'salchi', 'buchae', 'bon', 'chadol'],
        front: '어깨뼈가 지나가는 앞쪽을 자른 면입니다. 바깥에 앞다리살이 붙고, 그 안쪽에 등심과 갈비가 있습니다. 작은 근육이 가장 많이 모인 자리입니다.',
        four: '바깥의 앞다리, 위의 등심, 안쪽의 갈비, 아래의 양지 네 덩이로 떼어 냅니다. 왼쪽 절반은 거울처럼 똑같습니다.',
        tags: [['등뼈', 'spine'], ['어깨뼈', 'scap'], ['갈비뼈', 'ribs'], ['내장이 있던 자리', -.12, -.2, -1.2, .6]],
        blocks: [{ id: 'front', reg: 'front', short: '앞다리', lay: -78, view3: [-76, 16], view4: [-74, 20], say: '어깨뼈를 둘러싼 덩이입니다. 어깨뼈 바깥쪽과 안쪽에 서로 다른 근육이 붙어 있습니다.', parts: '어깨뼈의 튀어나온 줄기를 사이에 두고 위가 꾸리살, 아래가 부채살입니다. 안쪽을 덮은 것이 부채덮개살입니다.', pieces: [{ k: 'kkuri', reg: 'kkuri', say: '어깨뼈 줄기 위쪽의 둥근 살입니다. 기름이 적습니다.' }, { k: 'buchae', reg: 'buchae', say: '어깨뼈 줄기 아래쪽 살입니다. 가운데로 힘줄 한 줄이 지나갑니다.' }, { k: 'deopgae', reg: 'deopgae', say: '어깨뼈 안쪽을 덮은 살입니다.' }, { k: 'apdari', reg: 'apdari', say: '팔 위쪽의 큰 살입니다.' }, { k: 'deot', reg: 'deot', say: '갈비 바깥쪽에 얇게 덮인 살입니다.' }, { k: 'scap', n: '어깨뼈', reg: 'scap', say: '발라낸 뼈입니다.' }] },
          { id: 'loin', reg: 'loin', short: '윗등심', say: '등뼈 옆에 붙은 덩이입니다. 목에 가까운 등심이라 근육 여러 개가 모여 있습니다.', parts: '가운데 큰 살이 윗등심, 갈비 쪽에 납작하게 붙은 것이 살치살입니다. 등뼈 안쪽의 길쭉한 살이 제비추리입니다.', pieces: [{ k: 'wit', reg: 'wit', say: '근육 여러 개가 기름과 함께 모여 있습니다.' }, { k: 'salchi', reg: 'salchi', say: '갈비뼈 위쪽에 붙은 살입니다. 마블링이 촘촘합니다.' }, { k: 'jebi', reg: 'jebi', say: '목뼈와 등뼈 안쪽을 따라 길게 붙은 살입니다.' }, { k: 'spine', n: '등뼈', reg: 'spine', say: '발라낸 뼈입니다.' }] },
          { id: 'rib', reg: 'rib', short: '갈비', view4: [-66, 14], say: '1~5번째 갈비뼈와 그 바깥살입니다. 앞쪽 갈비라 뼈가 넓고 살이 두껍습니다.', parts: '뼈와 살을 함께 토막 내면 본갈비입니다.', pieces: [{ k: 'bon', reg: 'rib', say: '갈비뼈에 붙은 두툼한 살을 뼈째 자릅니다.' }] },
          { id: 'brisket', reg: 'brisket', short: '양지', say: '가슴 아래쪽 덩이입니다. 희고 단단한 기름이 살 사이에 박혀 있습니다.', parts: '가슴뼈 쪽의 희고 단단한 기름이 박힌 부분이 차돌박이, 그 바깥 살이 양지머리입니다.', pieces: [{ k: 'chadol', reg: 'chadol', say: '희고 단단한 기름띠가 살 사이를 지나갑니다. 얇게 썰어야 먹기 좋습니다.' }, { k: 'yangmeori', reg: 'yangmeori', say: '결이 굵은 살입니다. 오래 끓이면 국물이 진해집니다.' }] }],
        also: [['moksim', '이 단면보다 앞, 목뼈 7개를 둘러싼 살입니다.']] },
      { id: 'rib', name: '갈비', sec: 'main', x: -.38, what: '6~13번째 갈비뼈가 있는 몸통', cuts: ['kkot', 'toma', 'kkotgalbi', 'eopjin'],
        front: '여덟 번째 갈비뼈쯤을 자른 면입니다. 갈비뼈가 등뼈에서 배까지 둥글게 내려오고, 그 안이 내장이 있던 자리입니다. 소는 등뼈가 위쪽에 있어 십자의 가로선도 참치보다 위입니다.',
        four: '가죽을 벗기고 넷으로 나눴습니다. 위쪽이 등심 덩이, 아래쪽이 갈비와 업진살 덩이입니다. 왼쪽과 오른쪽은 거울처럼 똑같습니다.', tags: [['등', 0, .96, .6, -1], ['등뼈', -.05, .45, -1.6, -1.2], ['갈비뼈', -.56, -.05, -1, .3], ['내장이 있던 자리', .1, -.3, 2.3, 1.2], ['옆구리', .7, -.05, 1, -.4], ['배 한가운데', 0, -.98, -.9, .5]],
        blocks: [{ id: 'low', name: '아래쪽 · 갈비와 뱃살 덩이', short: '갈비와 뱃살 덩이', lay: -75, mid: [.48, -.42], view3: [-74, 16, 4.1], view4: [-70, 22, 4.8],
      say: '참치 뱃살과 같은 방향으로 바깥쪽을 바닥에 대고 눕혔습니다. 움푹한 쪽이 내장이 닿던 벽이고 갈비뼈가 줄지어 보입니다.',
      ends: [['왼쪽', '배 한가운데', '뼈 대신 물렁뼈와 층진 살이 있습니다. 업진살 자리입니다.'], ['가운데', '옆구리', '내장이 닿던 벽 바로 아래에 갈비뼈가 지나갑니다.'], ['오른쪽', '등 쪽 끝', '등심 덩이에서 잘라 낸 자리입니다.']],
      tags: [['배 한가운데', .03, -.9, -.2, -1], ['물렁뼈', .3, -.73, .1, -1.6], ['내장이 닿던 벽', .5, -.2, -.1, -1.4], ['등 쪽 끝', .55, .27, .3, -.9], ['갈비뼈', .56, -.12, .7, 1.5], ['바깥쪽 기름', .5, -.75, -.4, .8]],
      parts: '뼈가 있는 쪽이 갈비, 물렁뼈 아래로 살과 기름이 층진 쪽이 업진살입니다. 업진살은 물렁뼈를 떼고 팝니다.',
      pieces: [{ k: 'eopjin', say: '갈비 아래 배 쪽 살입니다. 살과 기름이 층층이 보입니다.', at: [.3, -.86], to: [-.3, 1.1], by: [[[.42, -.54], [.62, -.6]]] }, { k: 'kkotgalbi', say: '6~8번째 갈비뼈에 붙은 살입니다. 자른 면에 뼈와 살이 함께 보입니다.', at: [.62, -.1], to: [.2, 1.1], by: [[[.42, -.54], [.62, -.6]]] }] }, { id: 'up', name: '위쪽 · 등심 덩이', short: '등심 덩이', lay: 0, mid: [.33, .62], view3: [-70, 14, 3.05], view4: [-66, 18, 3.8],
      say: '등뼈 옆에 붙은 덩이를 선 모습 그대로 두었습니다. 둥근 살이 꽃등심입니다.',
      ends: [['왼쪽', '등뼈', '몸의 한가운데입니다. 등뼈를 반으로 갈랐습니다.'], ['가운데', '둥근 등심살', '마블링이 가장 잘 보이는 자리입니다.'], ['오른쪽', '옆구리 쪽', '바깥 기름과 갈비 덩이로 이어집니다.']],
      tags: [['등뼈', .04, .45, -1, .1], ['등심살', .26, .6, -1.7, -1.4], ['바깥쪽 기름', .32, .84, .6, -.8], ['갈비뼈', .3, .395, -.4, 1.3]],
      parts: '뼈를 발라낸 둥근 살이 꽃등심이고, 길게 남긴 갈비뼈를 붙인 채 자르면 토마호크입니다.',
      pieces: [{ k: 'kkot', say: '가운데 둥근 살과 그 위를 덮은 새우살이 보입니다.', at: [.3, .6], to: [.4, -1.7], by: [[[0, .92], [.03, .56], [.11, .5], [.14, .43], [.28, .415], [.42, .345], [.485, .29]]] }, { k: 'bone', link: 'toma', n: '등뼈와 갈비뼈', say: '발라낸 뼈입니다. 갈비뼈를 붙여 자른 것이 토마호크입니다.', dy: -.16, dz: -.3, at: [.05, .42], to: [-.2, 1.1], by: [[[0, .92], [.03, .56], [.11, .5], [.14, .43], [.28, .415], [.42, .345], [.485, .29]]] }] }],
        also: [['arae', '꽃등심 바로 뒤, 9~13번째 등뼈 자리의 등심입니다.'], ['cham', '9~13번째 갈비뼈에 붙은 뒤쪽 갈비입니다.'], ['galbisal', '갈비뼈와 갈비뼈 사이의 살을 발라낸 것입니다.'], ['maguri', '갈비뼈의 양쪽 끝을 잘라 낸 부분입니다.'], ['anchang', '내장 자리를 앞뒤로 가르는 가로막 살입니다. 갈비 안쪽 벽에 붙어 있습니다.'], ['tosi', '내장 자리 안, 등뼈 아래에 매달린 살입니다.']] },
      { id: 'loin', name: '허리', sec: 'beef-loin2', x: .45, what: '갈비뼈가 끝나고 엉덩이뼈가 시작되기 전', cuts: ['lbone', 'tbone', 'porter', 'chaekkeut', 'ansim', 'chima'],
        front: '갈비뼈가 끝난 허리를 자른 면입니다. 등뼈에서 옆으로 뻗은 뼈가 T자의 반쪽을 이룹니다. 뼈 위가 채끝, 뼈 아래 둥근 살이 안심입니다.',
        four: '위쪽이 채끝과 안심이 붙은 덩이, 아래쪽이 얇은 뱃살 덩이입니다. 왼쪽 절반은 거울처럼 똑같습니다.',
        tags: [['T자 뼈', 'bone'], ['채끝', 'chaekkeut'], ['안심', 'ansim', -2.2, 1.2], ['얇은 뱃살', 'chima'], ['내장이 있던 자리', -.12, -.3, -1.1, .6]],
        blocks: [{ id: 'bonein', reg: 'up', alt: 1, loaf: ['beef-loin1', 'beef-loin2', 'beef-loin3'], short: '뼈째 썰면', full: '뼈째 썬 허리', view4: [-76, 12], say: '뼈를 바르지 않고 앞에서 뒤로 세 번 자른 모습입니다. 뒤로 갈수록 뼈 아래의 안심이 커집니다.', parts: '안심이 거의 없는 앞쪽이 엘본, 안심이 작게 붙은 가운데가 티본, 안심이 큰 뒤쪽이 포터하우스입니다. 셋 다 뼈 위쪽 살은 채끝입니다.', pieces: [{ k: 'lbone', sec: 'beef-loin1', reg: 'up', say: '허리 맨 앞입니다. 안심이 없거나 아주 작아 뼈가 ㄴ자로 보입니다.', to: [-.3, -1.6] }, { k: 'tbone', sec: 'beef-loin2', reg: 'up', say: '허리 가운데입니다. 뼈 아래에 작은 안심이 붙습니다.', to: [0, 1.9] }, { k: 'porter', sec: 'beef-loin3', reg: 'up', say: '허리 뒤쪽입니다. 안심이 가장 큽니다.', to: [.3, -1.6] }] },
          { id: 'up', reg: 'up', short: '뼈를 바르면', full: '채끝과 안심 덩이', view3: [-68, 14], view4: [-66, 14], say: '같은 덩이에서 뼈를 발라내면 위아래 살이 따로 떨어집니다.', parts: '뼈 위의 넓은 살이 채끝, 뼈 아래의 둥근 살이 안심입니다. 엘본과 티본에 붙은 살이 바로 이 둘입니다.', pieces: [{ k: 'chaekkeut', reg: 'chaekkeut', say: '등심에서 이어지는 살입니다. 한쪽 가장자리에 기름띠가 있습니다.' }, { k: 'ansim', reg: 'ansim', say: '거의 움직이지 않는 살이라 가장 부드럽습니다.', dy: -.05 }, { k: 'bone', n: 'T자 뼈', reg: 'bone', say: '발라낸 뼈입니다.' }, { k: 'fatin', n: '떼어 낸 기름', reg: 'fatin', say: '안심 옆을 채운 기름입니다. 팔 때는 떼어 냅니다.' }] },
          { id: 'low', reg: 'low', short: '뱃살', lay: -75, view3: [-74, 16], view4: [-72, 24], gap: .75, say: '바깥쪽을 바닥에 대고 눕혔습니다. 얇은 근육이 겹겹이 포개져 있습니다.', parts: '겹친 근육을 한 겹씩 벗겨 냅니다. 바깥이 치마양지, 가운데가 치마살, 안쪽이 업진안살이고 배 한가운데가 앞치마살입니다.', pieces: [{ k: 'chimayang', reg: 'chimayang', say: '가장 바깥 겹입니다. 국거리와 장조림에 씁니다.', dy: -.12 }, { k: 'chima', reg: 'chima', say: '가운데 겹입니다. 결이 굵고 뚜렷합니다.', dy: .06 }, { k: 'eopan', reg: 'eopan', say: '내장이 닿던 가장 안쪽 겹입니다.', dy: .24 }, { k: 'apchima', reg: 'apchima', say: '배 한가운데를 따라 난 살입니다.' }] }] },
      { id: 'hip', name: '엉덩이', sec: 'beef-hip', x: 1.2, what: '엉덩이뼈를 둘러싼 자리', cuts: ['bosup', 'samgak', 'seolmeori', 'ansim'],
        front: '엉덩이뼈가 지나가는 자리를 자른 면입니다. 뼈 위가 보섭살이고 아래로 넓적다리 살이 이어집니다. 뼈 안쪽에 안심의 굵은 머리 부분이 붙어 있습니다.',
        four: '위의 보섭, 안쪽의 안심 머리, 앞쪽의 도가니와 삼각, 아래의 우둔으로 나눕니다.',
        tags: [['엉덩이뼈', 'bone'], ['안심 머리', 'ansim'], ['보섭살', 'bosup'], ['우둔살', 'udun']],
        blocks: [{ id: 'top', reg: 'top', short: '위쪽', say: '허리의 채끝에서 이어지는 덩이입니다.', parts: '크고 연한 쪽이 보섭살, 옆에 붙은 것이 설깃머리살입니다.', pieces: [{ k: 'bosup', reg: 'bosup', say: '엉덩이 위쪽의 큰 살입니다. 스테이크로도 씁니다.' }, { k: 'seolmeori', reg: 'seolmeori', say: '설깃살의 윗머리입니다.' }] },
          { id: 'mid', reg: 'mid', short: '앞쪽', say: '넓적다리 앞쪽과 바깥쪽으로 이어지는 덩이입니다.', parts: '바깥 앞쪽의 세모난 살이 삼각살, 안쪽 큰 살이 도가니살입니다.', pieces: [{ k: 'samgak', reg: 'samgak', say: '세모난 납작한 살입니다.' }, { k: 'dogani', reg: 'dogani', say: '무릎뼈 위로 이어지는 살의 윗부분입니다.' }, { k: 'seolgit', reg: 'seolgit', say: '넓적다리 바깥쪽 살입니다.' }] },
          { id: 'psoas', reg: 'psoas', short: '안심 머리', say: '엉덩이뼈 안쪽에 붙은 덩이입니다.', parts: '안심의 가장 굵은 끝입니다. 뼈에서 떼어 냅니다.', pieces: [{ k: 'ansim', reg: 'ansim', say: '안심이 가장 두꺼운 자리입니다.' }, { k: 'bone', n: '엉덩이뼈', reg: 'bone', say: '발라낸 뼈입니다.' }] },
          { id: 'in_', reg: 'in_', short: '아래쪽', say: '넓적다리 안쪽으로 이어지는 덩이입니다.', parts: '기름이 거의 없는 우둔살의 시작 부분입니다.', pieces: [{ k: 'udun', reg: 'udun', say: '넓적다리 안쪽 살입니다.' }] }] },
      { id: 'round', name: '뒷다리', sec: 'beef-round', x: 1.78, disc: 1, what: '넓적다리를 가로로 자른 자리', cuts: ['udun', 'hongdu', 'seolgit', 'dogani'],
        front: '넓적다리를 가로로 자른 면입니다. 넓적다리뼈를 가운데 두고 큰 살 네 덩이가 둘러쌉니다. 근육 사이의 흰 막을 따라 칼을 넣으면 덩이가 떨어집니다.',
        tags: [['넓적다리뼈', 'bone'], ['흰 막을 따라 나눔', .32, .02, 1.2, -1.6]],
        blocks: [{ id: 'all', all: 1, short: '넓적다리', view4: [-76, 9], gap: .3, parts: '앞이 도가니살, 안쪽이 우둔살, 바깥쪽이 설깃살입니다. 그 사이의 둥근 기둥이 홍두깨살입니다.', pieces: [{ k: 'dogani', reg: 'dogani', say: '넓적다리 앞쪽, 무릎뼈 위의 살입니다.' }, { k: 'seolgit', reg: 'seolgit', say: '넓적다리 바깥쪽의 큰 살입니다. 결이 굵습니다.' }, { k: 'hongdu', reg: 'hongdu', say: '둥근 기둥 모양이라 어디를 잘라도 단면이 비슷합니다.' }, { k: 'udun', reg: 'udun', say: '넓적다리 안쪽의 가장 큰 살입니다. 기름이 거의 없습니다.' }, { k: 'bone', n: '넓적다리뼈', reg: 'bone', say: '발라낸 뼈입니다.' }] }] },
      { id: 'shank', name: '사태', sec: 'beef-shank', x: 1.78, disc: 1, what: '무릎 아래의 정강이', cuts: ['arong', 'mungchi', 'dwitsa'],
        front: '뒷다리 정강이를 가로로 자른 면입니다. 많이 쓰는 근육이라 희고 질긴 힘줄이 많습니다. 오래 익히면 이 힘줄이 쫀득해집니다.',
        tags: [['정강이뼈', 'bone'], ['힘줄', .02, .12, .6, -2.2]],
        blocks: [{ id: 'all', all: 1, short: '정강이', view4: [-76, 9], gap: .34, parts: '뒤쪽 큰 살이 뭉치사태이고, 그 안에 든 작고 단단한 살이 아롱사태입니다. 뼈 둘레가 뒷사태입니다.', pieces: [{ k: 'mungchi', reg: 'mungchi', say: '종아리의 큰 살입니다.' }, { k: 'arong', reg: 'arong', say: '뭉치사태 안쪽에 든 살입니다. 힘줄 무늬가 또렷합니다.' }, { k: 'dwitsa', reg: 'dwitsa', say: '정강이뼈를 둘러싼 살입니다.' }, { k: 'bone', n: '정강이뼈', reg: 'bone', say: '발라낸 뼈입니다.' }] }],
        also: [['apsa', '앞다리의 정강이 살입니다. 뒷사태와 생김새가 비슷합니다.'], ['sangbak', '앞다리 위쪽 뼈에 붙은 살입니다.']] }],
    src: [['소고기 부위 · 한우자조금', 'https://k-beef.or.kr/web/kor/contents/M040-04'], ['소 분할 기준 · 캐나다 식품검사청', 'https://inspection.canada.ca/en/food-labels/labelling/industry/meat-and-poultry-products/meat-cuts/beef'], SWAT, ['뒷다리를 가로로 자른 모습 · Clovegarden', 'https://clovegarden.com/ingred/ab_round.html']] },
  pork: { yc: .29, inner: '#DB8A85', cavity: ['#E0A09A', '#F3E2D2'], ribs: 1, gap: [.44, .54, '#DB8A85'], rib: [.33, -.49], bare: ['#EFCFBC', '#FBE9DE'], apart: .42, low: .3, view0: [-36, 11],
    whole: '돼지 한 마리를 구간마다 잘라 떼어 놓았습니다. 소보다 작아 부위를 크게 나눕니다. 보고 싶은 구간을 누르세요.',
    chunks: [{ x: [-99, -1.9], cap: [0, 'pork-shoulder'] }, { z: 'shoulder', x: [-1.9, -.42], y: [-1.02, 99], cap: ['pork-shoulder', 'pork-shoulder'] }, { z: 'trunk', x: [-.42, .62], cap: ['main', 'main'] }, { z: 'loin', x: [.62, 1.35], cap: ['pork-loin', 'pork-loin'] }, { z: 'ham', x: [1.35, 99], y: [-.98, 99], cap: ['pork-loin', 0] }, { z: 'shank', x: [-1.8, -.42], y: [-99, -1.02] }, { z: 'shank', x: [1.35, 99], y: [-99, -.98] }],
    zones: [
      { id: 'shoulder', name: '목과 앞다리', sec: 'pork-shoulder', x: -1.2, what: '어깨뼈와 앞쪽 갈비뼈가 있는 자리', cuts: ['moksim', 'gabeuri', 'hangjeong', 'apdari', 'galbi'],
        front: '어깨뼈가 지나가는 앞쪽을 자른 면입니다. 등뼈 옆이 목살, 바깥이 앞다리살, 안쪽이 갈비입니다. 살 사이사이에 기름이 섞여 있습니다.',
        four: '위의 목살, 바깥의 앞다리, 안쪽의 갈비 세 덩이로 나눕니다. 왼쪽 절반은 거울처럼 똑같습니다.',
        tags: [['등뼈', 'spine'], ['어깨뼈', 'blade'], ['갈비뼈', 'ribs'], ['내장이 있던 자리', -.12, -.2, -1.2, .6]],
        blocks: [{ id: 'neck', reg: 'neck', short: '목살 덩이', say: '등뼈 옆에 붙은 덩이입니다. 여러 근육이 기름과 함께 소용돌이처럼 모여 있습니다.', parts: '가운데 덩이가 목살이고, 그 위를 얇게 덮은 살이 가브리살입니다.', pieces: [{ k: 'moksim', reg: 'moksim', say: '근육 사이에 기름이 섞인 단면이 그대로 한 장이 됩니다.' }, { k: 'gabeuri', reg: 'gabeuri', say: '등심이 시작되는 위쪽에 덮인 얇은 살입니다.' }, { k: 'spine', n: '등뼈', reg: 'spine', say: '발라낸 뼈입니다.' }] },
          { id: 'leg', reg: 'leg', short: '앞다리', lay: -70, view3: [-76, 16], view4: [-74, 20], say: '어깨뼈 바깥쪽 덩이입니다. 껍질과 두꺼운 기름이 덮고 있습니다.', parts: '목에 가까운 바깥쪽 살이 항정살이고 나머지 큰 덩이가 앞다리살입니다.', pieces: [{ k: 'hangjeong', reg: 'hangjeong', say: '목덜미의 살입니다. 가는 기름이 촘촘히 박혀 있습니다.' }, { k: 'apdari', reg: 'apdari', say: '살코기가 많은 큰 덩이입니다.' }] },
          { id: 'rib', reg: 'galbiall', short: '갈비', view4: [-66, 14], say: '1~5번째 갈비뼈와 그 바깥살입니다.', parts: '뼈와 살을 함께 토막 내면 돼지갈비입니다.', pieces: [{ k: 'galbi', reg: 'galbiall', say: '갈비뼈에 붙은 살을 뼈째 자릅니다.' }] }] },
      { id: 'trunk', name: '몸통', sec: 'main', x: -.42, what: '갈비뼈가 있는 가운데 몸통', cuts: ['samgyeop', 'ogyeop', 'deungsim', 'deunggalbi'],
        front: '갈비가 있는 몸통을 자른 면입니다. 갈비뼈가 등뼈에서 둥글게 내려오고, 그 안이 내장이 있던 자리입니다. 돼지도 등뼈가 위쪽에 있어 십자의 가로선이 참치보다 위입니다.',
        four: '위쪽이 등심 덩이, 아래쪽이 삼겹살 덩이입니다. 왼쪽과 오른쪽은 거울처럼 똑같습니다.', tags: [['등', 0, .96, .6, -1], ['등뼈', -.05, .45, -1.6, -1.2], ['갈비뼈', -.53, -.05, -1.1, .3], ['내장이 있던 자리', .1, -.3, 2.4, 1.2], ['옆구리', .78, -.05, .9, -.4], ['배 한가운데', 0, -.98, -.9, .5]],
        blocks: [{ id: 'low', name: '아래쪽 · 삼겹살 덩이', short: '삼겹살 덩이', lay: -75, mid: [.48, -.42], view3: [-74, 16, 4.1], view4: [-70, 22, 4.9], gap: .3,
      say: '참치 뱃살과 같은 방향으로 껍질을 바닥에 대고 눕혔습니다. 움푹한 쪽이 내장이 닿던 벽입니다.',
      ends: [['왼쪽', '배 한가운데', '살과 기름이 번갈아 층을 이룹니다.'], ['가운데', '옆구리', '내장이 닿던 벽, 갈비뼈, 살과 기름, 껍질 차례입니다.'], ['오른쪽', '등 쪽 끝', '등심 덩이에서 잘라 낸 자리입니다.']],
      tags: [['배 한가운데', .03, -.85, -.2, -1.1], ['오돌뼈', .28, -.68, .1, -1.6], ['내장이 닿던 벽', .46, -.2, -.1, -1.4], ['등 쪽 끝', .6, .27, .4, -.9], ['갈비뼈', .53, -.1, .8, 1.6], ['껍질', .55, -.77, -.3, .8]],
      parts: '갈비뼈를 걷어 내면 남는 것이 삼겹살입니다. 갈비뼈 끝의 물렁뼈가 남은 것이 오돌뼈입니다. 껍질까지 붙여 팔면 오겹살입니다.',
      pieces: [{ k: 'samgyeop', say: '살과 기름이 번갈아 보이는 이 단면이 진열대의 삼겹살입니다.', at: [.65, -.25], to: [-.5, 1], by: ['rib'] }, { k: 'rib', n: '걷어 낸 갈비뼈', say: '삼겹살 안쪽에서 떼어 낸 뼈판입니다. 이 뼈의 등뼈 쪽 윗부분이 등갈비입니다.', dy: .3, at: [.5, -.1], to: [.3, -1.2], by: ['rib'] }] }, { id: 'up', name: '위쪽 · 등심 덩이', short: '등심 덩이', lay: 0, mid: [.36, .62], view3: [-70, 14, 3.05], view4: [-66, 18, 3.8],
      say: '등뼈 옆에 붙은 덩이를 선 모습 그대로 두었습니다. 둥근 살이 등심입니다.',
      ends: [['왼쪽', '등뼈', '몸의 한가운데입니다. 등뼈를 반으로 갈랐습니다.'], ['가운데', '둥근 등심살', '기름이 적고 색이 고릅니다.'], ['오른쪽', '옆구리 쪽', '등 기름과 껍질, 삼겹살 덩이로 이어집니다.']],
      tags: [['등뼈', .04, .45, -1, .1], ['등심살', .26, .57, -1.8, -1.3], ['등 기름', .35, .8, .7, -.9], ['갈비뼈', .3, .4, -.4, 1.3]],
      parts: '뼈를 발라낸 둥근 살이 등심이고, 등뼈 쪽 갈비를 살이 붙은 채 떼면 등갈비입니다. 등 기름은 대부분 깎아 냅니다.',
      pieces: [{ k: 'deungsim', say: '한 덩이로 둥근 살입니다. 기름이 바깥에만 있습니다.', at: [.3, .6], to: [.4, -1.7], by: [[[0, .82], [.03, .56], [.11, .5], [.14, .45], [.28, .43], [.4, .36], [.455, .29]]] }, { k: 'deunggalbi', say: '등뼈에 붙은 갈비 윗부분입니다. 등뼈는 따로 떼어 냅니다.', dy: -.16, dz: -.3, at: [.05, .42], to: [-.2, 1.1], by: [[[0, .82], [.03, .56], [.11, .5], [.14, .45], [.28, .43], [.4, .36], [.455, .29]]] }] }],
        also: [['ogyeop', '삼겹살에서 껍질을 벗기지 않고 그대로 썬 것입니다.'], ['galmaegi', '내장 자리를 앞뒤로 가르는 가로막 살입니다. 갈비 안쪽 벽에 붙어 있습니다.']] },
      { id: 'loin', name: '허리', sec: 'pork-loin', x: .62, what: '갈비뼈가 끝난 뒤쪽 몸통', cuts: ['ansim', 'deungsim', 'samgyeop'],
        front: '갈비뼈가 끝난 허리를 자른 면입니다. 옆으로 뻗은 뼈 위가 등심, 아래가 안심입니다. 배 쪽은 뼈가 없는 삼겹살입니다.',
        four: '위쪽이 등심과 안심이 붙은 덩이, 아래쪽이 삼겹살 덩이입니다. 왼쪽 절반은 거울처럼 똑같습니다.',
        tags: [['등뼈', 'bone'], ['등심', 'deungsim'], ['안심', 'ansim', -2.2, 1.3], ['삼겹살', 'samgyeop'], ['내장이 있던 자리', -.12, -.3, -1.1, .6]],
        blocks: [{ id: 'up', reg: 'up', short: '등심과 안심', view3: [-68, 14], view4: [-66, 14], say: '뼈를 사이에 두고 위에 등심, 아래에 안심이 붙어 있습니다.', parts: '등심은 넓고 둥근 단면, 안심은 작고 둥근 단면입니다. 안심이 더 부드럽습니다.', pieces: [{ k: 'deungsim', reg: 'deungsim', say: '색이 고르고 기름은 가장자리에만 있습니다.' }, { k: 'ansim', reg: 'ansim', say: '한 마리에 두 줄만 나오는 부드러운 살입니다.', dy: -.05 }, { k: 'bone', n: '등뼈', reg: 'bone', say: '발라낸 뼈입니다.' }, { k: 'fatin', n: '떼어 낸 기름', reg: 'fatin', say: '안심 옆을 채운 기름입니다.' }] },
          { id: 'low', reg: 'low', short: '삼겹살', lay: -75, view3: [-74, 16], view4: [-70, 20], say: '껍질을 바닥에 대고 눕혔습니다. 갈비뼈가 없는 자리라 처음부터 끝까지 살과 기름만 있습니다.', parts: '뒤쪽 삼겹살이라 오돌뼈가 없습니다.', pieces: [{ k: 'samgyeop', reg: 'samgyeop', say: '살과 기름이 층을 이룬 단면이 그대로 한 장이 됩니다.' }] }] },
      { id: 'ham', name: '뒷다리', sec: 'pork-ham', x: 1.35, disc: 1, what: '넓적다리를 가로로 자른 자리', cuts: ['dwitdari'],
        front: '넓적다리를 가로로 자른 면입니다. 뼈를 가운데 두고 큰 살 네 덩이가 둘러쌉니다. 기름은 바깥쪽에만 두껍습니다.',
        tags: [['넓적다리뼈', 'bone'], ['껍질과 기름', .96, .1, .3, -2.4]],
        blocks: [{ id: 'all', all: 1, short: '넓적다리', view4: [-76, 9], gap: .3, parts: '볼깃살, 설깃살, 도가니살, 홍두깨살로 나뉘지만 마트에서는 대개 묶어서 뒷다리살로 팝니다.', pieces: [{ k: 'bolgit', link: 'dwitdari', n: '볼깃살', reg: 'bolgit', say: '넓적다리 안쪽의 가장 큰 살입니다.' }, { k: 'seolgit', link: 'dwitdari', n: '설깃살', reg: 'seolgit', say: '넓적다리 바깥쪽 살입니다.' }, { k: 'dogani', link: 'dwitdari', n: '도가니살', reg: 'dogani', say: '넓적다리 앞쪽, 무릎 위의 살입니다.' }, { k: 'hongdu', link: 'dwitdari', n: '홍두깨살', reg: 'hongdu', say: '둥근 기둥 모양의 살입니다.' }, { k: 'bone', n: '넓적다리뼈', reg: 'bone', say: '발라낸 뼈입니다.' }] }] },
      { id: 'shank', name: '사태', sec: 'pork-shank', x: 1.35, disc: 1, what: '무릎 아래의 정강이', cuts: ['satae'],
        front: '정강이를 가로로 자른 면입니다. 뼈 두 개가 지나가고, 작은 근육들이 힘줄에 싸여 있습니다.',
        tags: [['정강이뼈', 'bone'], ['힘줄', .1, .1, .8, -2]],
        blocks: [{ id: 'all', all: 1, short: '정강이', view4: [-76, 9], gap: .5, parts: '뼈를 발라낸 살이 사태입니다. 힘줄이 많아 오래 삶습니다.', pieces: [{ k: 'satae', reg: 'satae', at: [.3, .2], say: '작은 근육 여러 개가 힘줄로 묶여 있습니다.', dz: .2 }, { k: 'bone', n: '정강이뼈', reg: 'bone', say: '발라낸 뼈입니다.', dz: -.5 }] }] }],
    src: [['돼지 분할 기준 · 캐나다 식품검사청', 'https://inspection.canada.ca/en/food-labels/labelling/industry/meat-and-poultry-products/meat-cuts/pork'], ['삼겹살을 이루는 근육 · 한국축산식품학회지', 'https://koreascience.kr/article/JAKO201519264065374.pdf'], ['고기 몸통의 구조 · 겔프대', 'https://animalbiosciences.uoguelph.ca/~swatland/ch4_1.htm']] }
};
for (const k in CUT3D) Object.assign(CUT3D[k], { shape: `body/${k}.json`, side: `body/${k}-side.webp`, fin: `body/${k}-fin.webp`, cut: `body/${k}-cut.webp` });
/* 부위마다 써는 법. 두께는 부위 화면의 마트 포장 설명과 같은 자료입니다 */
const SLICE3D = { saku: '네모난 덩어리로 다듬고 더 썰지 않습니다.', sashimi: '네모난 덩어리로 다듬은 뒤, 흰 줄을 가로질러 0.5cm 안팎으로 썹니다.', chunk: '더 썰지 않고 덩이째 겉만 다듬습니다.', steak: '덩이를 가로질러 1.5~4cm로 두껍게 썹니다.', gui: '덩이를 가로질러 0.5~1cm로 썹니다.', belly: '덩이를 가로질러 0.5~2cm로 썹니다. 앞에서 본 단면이 그대로 한 장이 됩니다.', thin: '덩이를 가로질러 1~3mm로 얇게 썹니다.', cubes: '한입 크기로 깍둑썰기합니다.', strips: '결을 따라 길게 나눕니다.', ribs: '뼈째 짧게 토막 냅니다.', la: '갈비뼈 서너 대를 가로질러 얇게 썹니다.', bone: '뼈를 발라내지 않고 뼈째 두껍게 자릅니다.' };

/* 화면 */
const STEP3D = ['통째', '단면', '나누기', '한 덩이', '부위', '포장'], B3 = { step: 0, zone: { tuna: 'front', beef: 'rib', pork: 'trunk' }, pick: '', part: '', on: '', arg: '', view: null, run: 0 };
const zone3 = () => CUT3D[S.theme].zones.find(z => z.id === B3.zone[S.theme]), block3 = () => { const z = zone3(); return z.blocks.find(b => b.id === B3.pick) || z.blocks[0]; };
const steps3 = z => z.disc ? [0, 1, 4, 5] : [0, 1, 2, 3, 4, 5], cutId3 = p => p.link || (THEMES[S.theme].cuts[p.k] ? p.k : ''), pieceName = p => p.n || THEMES[S.theme].cuts[p.k].name;
/* 포장할 수 있는 것: 지금 덩이의 조각과, 이 단면에 안 보이는 부위 */
const packs3 = () => [...block3().pieces.filter(cutId3).map(p => ({ k: p.k, id: cutId3(p), name: p.link && p.k !== 'bone' ? pieceName(p) : THEMES[S.theme].cuts[cutId3(p)].name })), ...(zone3().also || []).map(([id]) => ({ k: id, id, name: THEMES[S.theme].cuts[id].name, lone: 1 }))].filter((p, i, L) => L.findIndex(q => q.k === p.k) === i);
const part3 = () => { const L = packs3(); return L.find(p => p.k === B3.part) || L[0]; };
const SLICED = { 'tuna-bae': 'body/p-tuna-bae.webp' };       // 썬 장의 모습이 덩이의 정면과 다른 부위
function pack3() { const p = part3(), [form, use] = MART[S.theme][p.id], key = `${S.theme}-${p.id}`; return { key, src: SLICED[key] || faceSrc(S.theme, p.id, 'front'), form, use, name: THEMES[S.theme].cuts[p.id].name }; }
const chips3 = (L, on, d) => `<div class="chips3">${L.map(([k, n]) => `<button data-${d}="${k}" aria-pressed="${k === on}">${n}</button>`).join('')}</div>`;
const sold3 = (id, name, say, k) => `<li data-piece="${k}">${id ? `<button data-b3part="${k}"><img src="${faceSrc(S.theme, id, 'front')}" alt="" width="104" height="74"><div><b>${name}</b><p>${say}</p></div>${ic(I.right, 18, 2)}</button>` : `<div><b>${name}</b><p>${say}</p></div>`}</li>`;
function bodyText() {
  const c = CUT3D[S.theme], z = zone3(), w = block3(), s = B3.step, N = k => THEMES[S.theme].cuts[k].name;
  if (!s) return `<p>${c.whole}</p><ul class="zones3">${c.zones.map(v => `<li><button data-b3zone="${v.id}"${v.id === z.id ? ' class="on"' : ''}><div><b>${v.name}</b><p>${v.what}</p><p class="tiny">${v.cuts.map(N).join(' · ')}</p></div>${ic(I.right, 18, 2)}</button></li>`).join('')}</ul>`;
  const zones = chips3(c.zones.map(v => [v.id, v.name]), z.id, 'b3zone'), two = s > 2 && z.blocks.length > 1 ? `<div class="switch">${z.blocks.map(b => `<button data-b3pick="${b.id}" aria-pressed="${b === w}">${b.short}</button>`).join('')}</div>` : '';
  if (s === 5) { const p = part3(), [form, use] = MART[S.theme][p.id]; return `${zones}${two}${chips3(packs3().map(q => [q.k, q.name]), p.k, 'b3part')}<div><h2>${p.name}, 덩이에서 포장까지</h2><ol class="flow3"><li><b>덩이</b><p>${p.lone ? zone3().also.find(a => a[0] === p.id)[1] : `${w.full || w.short}에서 이 부위만 떼어 낸 모습입니다.`}</p></li><li><b>썰기</b><p>${SLICE3D[form]}</p></li><li><b>포장</b><p>${FORM[form][0]} 모양으로 담아 ${use}으로 팝니다.</p></li></ol></div><figure class="mart3"><img src="${faceSrc(S.theme, p.id, 'mart')}" alt="${p.name} 마트 포장" width="640" height="454" loading="lazy"><figcaption class="tiny">마트에서 보는 모습입니다. AI로 만든 그림입니다.</figcaption></figure><button class="btn" data-b3again>${ic(I.back, 18, 2)}써는 모습 다시 보기</button><a class="btn" href="#${S.theme}-c-${p.id}">${THEMES[S.theme].cuts[p.id].name} 맛과 고르는 법${ic(I.right, 18, 2)}</a>`; }
  const say = [0, z.front, z.four, w.say, w.parts][s], title = [0, `${z.name}의 단면`, '덩이로 나누기', w.full || w.short, `${w.full || w.short}에서 나오는 부위`][s];
  return `${zones}${two}<div><h2>${title}</h2><p style="margin-top:6px">${say}</p></div>${s === 3 && w.ends ? `<ul class="ends">${w.ends.map(([a, b, d]) => `<li><span>${a}</span><b>${b}</b><p>${d}</p></li>`).join('')}</ul>` : ''}${s === 4 ? `<ul class="sold">${w.pieces.map(p => sold3(cutId3(p), pieceName(p), p.say, p.k)).join('')}</ul>${z.also ? `<h3>이 단면에 안 보이는 부위</h3><ul class="sold">${z.also.map(([id, t]) => sold3(id, N(id), t, id)).join('')}</ul>` : ''}<p class="tiny">부위를 누르면 썰어서 포장에 담기는 모습이 나옵니다.</p>` : ''}`;
}
const bodyNav = (s = B3.step) => { const L = steps3(zone3()), i = L.indexOf(s), end = i === L.length - 1; return `<button class="btn" data-b3step="${L[i - 1] ?? 0}"${i ? '' : ' disabled'}>${ic(I.back, 18, 2)}이전</button><button class="btn main" data-b3step="${end ? 0 : L[i + 1]}">${end ? '다른 구간' : '다음'}${ic(I.right, 18, 2)}</button>`; };
const bodySteps = () => { const L = steps3(zone3()); return STEP3D.map((n, i) => L.includes(i) ? `<li><button data-b3step="${i}" aria-current="${i === B3.step ? 'step' : 'false'}"><i>${L.indexOf(i) + 1}</i>${n}</button></li>` : '').join(''); };
/* 부위 화면에서 바로 들어올 때: 그 부위가 나오는 구간과 덩이를 찾습니다 */
function find3(t, id) { const best = { chu: 'front', aka: 'front', ansim: t === 'beef' ? 'loin' : 0, deungsim: 'trunk', samgyeop: 'trunk' }[id]; for (const z of [...CUT3D[t].zones].sort((a, b) => (b.id === best) - (a.id === best))) { for (const b of z.blocks) { const p = b.pieces.find(p => (p.link || p.k) === id); if (p) return { zone: z.id, pick: b.id, part: p.k }; } if (z.also?.some(a => a[0] === id)) return { zone: z.id, pick: z.blocks[0].id, part: id }; } }
function bodyPage() {
  if (S.arg && S.arg !== B3.arg) { const f = find3(S.theme, S.arg); if (f) { B3.zone[S.theme] = f.zone; B3.pick = f.pick; B3.part = f.part; B3.step = 4; } } else if (!S.arg && B3.arg) B3.step = 0; B3.arg = S.arg; if (B3.theme !== S.theme && !S.arg) { B3.step = 0; B3.pick = B3.part = ''; } B3.theme = S.theme; const z = zone3(); if (!steps3(z).includes(B3.step)) B3.step = 1;
  return `<div class="band"><div class="top"><a class="icon" style="margin-left:-10px" href="#${S.theme}-cut" aria-label="부위 화면으로">${ic(I.back)}</a><h1 style="flex:1;font-size:var(--f22)">3D로 잘라 보기</h1></div><div class="themes">${Object.keys(CUT3D).map(k => `<a href="#${k}-body"${k === S.theme ? ' aria-current="true"' : ''}>${THEMES[k].name}</a>`).join('')}</div>
<div class="b3" role="img" aria-label="${THEMES[S.theme].name} 몸통을 자르는 입체 그림"><p class="b3wait">입체 그림을 여는 중입니다.</p><svg aria-hidden="true"></svg><div class="b3tags" aria-hidden="true"></div></div><p class="tiny" style="text-align:center;margin-top:4px">그림을 옆으로 밀면 돌아갑니다. <button class="home" data-b3home>제자리로</button></p></div>
<ol class="b3steps">${bodySteps()}</ol>
<div class="two even b3nav">${bodyNav()}</div>
<div class="box" id="b3text" aria-live="polite">${bodyText()}</div><div class="box" style="padding-bottom:28px"><details><summary>자료와 출처</summary><p>몸 안의 자리를 알기 쉽게 줄인 교육용 모형입니다. 부위의 순서와 자리는 아래 자료를 따랐고, 두께와 크기는 잰 값이 아닙니다. 살과 겉모습의 결은 AI로 만든 그림입니다. 실제 해체에서는 뼈를 따라 비스듬히 자르기도 하지만, 단면이 잘 보이도록 똑바로 잘랐습니다. 가게마다 자르는 자리와 이름이 다를 수 있습니다.</p><ul>${CUT3D[S.theme].src.map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ul></details></div>`;
}
/* 이름표: 가리키는 점을 화면 자리로 옮기고, 넘치거나 겹치지 않게 놓습니다. 놓일 쪽을 정하지 않은 것은 가운데에서 바깥쪽으로 냅니다 */
function bodyTags() {
  const v = B3.view, box = $('.b3'); if (!v || !box) return; const c = CUT3D[S.theme], z = zone3(), w = block3(), s = B3.step, W = box.clientWidth, H = box.clientHeight, off = Math.abs(v.state.yaw) > 48 || B3.busy;
  const own = t => typeof t[1] === 'string' ? [t[0], v.spot('reg', t[1]), t[2] === undefined ? 0 : [t[2], t[3]]] : [t[0], v.spot('face', 0, t[1], t[2]), [t[3], t[4]]], list = off ? [] : s === 0 ? c.zones.map(q => [q.name, v.spot('chunk', q.id), q.id === 'shank' ? [.9, .7] : [0, -1.7], q.id === z.id]) : s === 1 ? z.tags.map(own) : s === 2 ? z.blocks.filter(b => !b.alt).map(b => [b.full || b.short, v.spot('block', b.id), 0, b === w]) : s === 3 ? w.tags ? w.tags.map(t => [t[0], v.spot('block', w.id, t[1], t[2]), [t[3], t[4]]]) : w.loaf ? w.pieces.slice(0, 1).map(p => [pieceName(p), v.spot('block', w.id), [-1, -1.6]]) : w.pieces.map(p => [pieceName(p), v.spot('reg', p.reg), 0]) : s === 4 ? w.pieces.map(p => [pieceName(p), v.spot('piece', p.k), p.to || 0, p.k === B3.on]) : [['덩이', v.spot('pack', 'stock'), [.4, -1]], ['썬 장', v.spot('pack', 'slice'), [-1.4, -.6]], ['마트 포장', v.spot('pack', 'tray'), [-.5, .9]]];
  if (s === 3 && !w.tags && !w.loaf && (w.lay || 0)) list.forEach((t, i) => { t[1] = v.spot('piece', w.pieces[i].k); });
  const L = list.filter(t => t[1]), m = L.reduce((a, t) => [a[0] + t[1][0] / L.length, a[1] + t[1][1] / L.length], [0, 0]), el = $('.b3tags', box), key = [s, z.id, w.id, off, L.length].join(); if (el.dataset.key !== key) { el.dataset.key = key; el.innerHTML = L.map(t => `<span>${t[0]}</span>`).join(''); }
  const put = [], line = L.map((t, i) => { const [x, y] = t[1], e = el.children[i], a = e.offsetWidth, b = e.offsetHeight; let d = t[2]; if (!d) { const q = Math.hypot(x - m[0], y - m[1]) || 1; d = [(x - m[0]) / q * 1.35, ((y - m[1]) / q || -1) * 1.35]; } e.classList.toggle('on', !!t[3]); let X = x + d[0] * 42, Y = y + d[1] * 42; X = Math.max(a / 2 + 4, Math.min(W - a / 2 - 4, X)); Y = Math.max(b / 2 + 3, Math.min(H - b / 2 - 3, Y));
    const hit = (p, q) => put.some(r => Math.abs(r[0] - p) < (r[2] + a) / 2 + 3 && Math.abs(r[1] - q) < (r[3] + b) / 2 + 3); if (hit(X, Y)) { let best; for (let r = 6; r < 150 && !best; r += 6) for (let g = 0; g < 16; g++) { const p = X + Math.cos(g * Math.PI / 8) * r, q = Y + Math.sin(g * Math.PI / 8) * r; if (p < a / 2 + 4 || p > W - a / 2 - 4 || q < b / 2 + 3 || q > H - b / 2 - 3 || hit(p, q)) continue; best = [p, q]; break; } if (best) [X, Y] = best; }
    put.push([X, Y, a, b]); e.style.transform = `translate(${X - a / 2}px,${Y - b / 2}px)`; return `<path d="M${X.toFixed(1)} ${Y.toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2"/>`; });
  $('svg', box).innerHTML = line.join('');
}
const pose3 = () => ({ zone: zone3().id, pick: block3().id, part: part3()?.k, pack: B3.step === 5 ? pack3() : null });
async function bodyOpen() {
  const box = $('.b3'), run = ++B3.run, theme = S.theme, tight = !B3.step;
  try {
    const { open } = await import('./body/scene.js'), v = await open(box, CUT3D[theme], { step: B3.step, ...pose3(), tight, frame: (p, busy) => { if (B3.run !== run) return; B3.busy = busy; bodyTags(); }, tap: k => { if (B3.run !== run) return; const s = B3.step; if (s === 0) { if (k) bodyZone(k); } else if (s === 2) { const id = k.replace(/L$/, ''); if (zone3().blocks.some(b => b.id === id)) bodyGo(3, id); } else if (s === 4) { B3.on = k; bodyTags(); $$('[data-piece]').forEach(e => e.classList.toggle('on', e.dataset.piece === k)); } } });
    if (B3.run !== run) return v.close(); B3.view = v; $('.b3wait')?.remove(); bodyTags(); document.fonts?.ready.then(bodyTags); if (tight && B3.step === 0) setTimeout(() => { if (B3.run === run && B3.step === 0) v.show(0, pose3()); }, 650);
  } catch (e) { console.error(e); if (B3.run === run && $('.b3wait')) $('.b3wait').textContent = '이 휴대폰에서는 입체 그림을 열 수 없습니다. 아래 글과 부위 사진은 그대로 보실 수 있습니다.'; }
}
function bodyShut() { B3.run++; B3.view?.close(); B3.view = null; }
function bodyGo(step, pick = B3.pick, part = B3.part) {
  if (!steps3(zone3()).includes(step)) step = step < 4 ? 1 : 4; if (step === 5 && B3.on && !part && packs3().some(p => p.k === B3.on)) part = B3.on; const had = document.activeElement?.closest('.b3nav'), at = $('#b3text .chips3')?.scrollLeft; B3.step = step; B3.pick = pick; B3.part = part; B3.on = ''; $('#b3text').innerHTML = bodyText(); $('.b3nav').innerHTML = bodyNav(); $('.b3steps').innerHTML = bodySteps(); if (had) $('.b3nav .main').focus({ preventScroll: true }); if (at) $('#b3text .chips3').scrollLeft = at; B3.view?.show(step, pose3());
}
function bodyZone(id) { const at = $('#b3text .chips3')?.scrollLeft; B3.zone[S.theme] = id; bodyGo(B3.step || 1, '', ''); const q = $('#b3text .chips3'); if (q) { q.scrollLeft = at || 0; const e = $('[aria-pressed=true]', q); if (e.offsetLeft + e.offsetWidth > q.scrollLeft + q.clientWidth) q.scrollLeft = e.offsetLeft - 20; } }
