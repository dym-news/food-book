/* 도감 자료. 분야(테마)마다 한 묶음입니다. 새 분야는 묶음 하나와 art.js의 그림만 더하면 됩니다.
   b = [기름짐, 고소함, 부드러움, 쫄깃함] 1~5, s = 처음 맛 점수. 둘 다 참고용 초안입니다.
   lo, hi = 100g 시세(원). 시세를 못 찾은 부위에는 넣지 않습니다. */
const AXES = ['기름짐', '고소함', '부드러움', '쫄깃함'];
const THEMES = {};

THEMES.tuna = {
  name: '참치', kindTab: '어종', kindTitle: '어종 소개', kindLabel: '어종', piece: 10, unit: 'p',
  priceNote: '온라인 판매가를 모은 값',
  kinds: ['참다랑어', '남방참다랑어', '눈다랑어', '황다랑어', '황새치'],
  views: [['side', '옆모습'], ['cross', '자른 면']],
  regions: ['aka', 'chu', 'oto', 'kama', 'bae', 'tail'].map(id => ({ id, cuts: [id] })),
  cuts: {
    aka: { name: '적신', alt: '붉은 속살', where: '등 쪽', kind: '참다랑어', d: '담백하면서 진한 붉은 살입니다.', b: [1, 2, 4, 2], s: 7.5, lo: 6500, hi: 10000, xy: [1.6, 1.6], c: '#A3252F', f: 2 },
    chu: { name: '주도로', alt: '중뱃살', where: '배 가운데', kind: '참다랑어', d: '고소함과 살맛의 균형이 좋고, 힘줄이 있어 씹는 맛도 있습니다.', b: [4, 4, 4, 2], s: 9, lo: 8100, hi: 13440, xy: [3.7, 2.2], c: '#D9707A', f: 5 },
    oto: { name: '오도로', alt: '대뱃살', where: '배 앞쪽', kind: '참다랑어', d: '가장 기름지고 입에서 녹는 살입니다.', b: [5, 5, 5, 1], s: 9.5, lo: 13520, hi: 13520, xy: [4.9, 1.1], c: '#F0A8A6', f: 9 },
    kama: { name: '가마', alt: '아가미 옆 살', where: '가슴지느러미 자리', kind: '참다랑어', d: '겉은 녹고 속은 쫄깃합니다. 한 마리에서 몇 점만 나옵니다.', b: [5, 5, 4, 3], s: 9.5, lo: 9000, hi: 9000, xy: [4.8, 3.6], c: '#E58A88', f: 8, note: '가마 시세는 뼈가 붙은 덩어리 값일 수 있습니다.' },
    bae: { name: '배꼽', alt: '뱃살 맨 앞 끝', where: '배 앞쪽 아래', kind: '참다랑어', d: '기름지면서 꼬들꼬들하게 씹힙니다.', b: [4, 4, 2, 5], s: 9, lo: 10400, hi: 14640, xy: [4.3, 4.6], c: '#F5C4BC', f: 7 },
    tail: { name: '꼬리', alt: '꼬리 앞 살', where: '꼬리 쪽', kind: '', d: '지방이 적고 쫄깃한 살입니다.', b: [1, 2, 2, 4], s: 6.5, xy: [1.4, 4.5], c: '#9C2830', f: 3 },
    mek: { name: '메까', alt: '황새치 살', where: '몸통', kind: '황새치', d: '담백하고 부드럽습니다. 다랑어가 아니라 새치입니다.', b: [2, 3, 4, 2], s: 6, lo: 3600, hi: 3600, xy: [2.4, 2.3], c: '#F3D9C6', f: 3 },
    akami: { name: '아까미', alt: '눈다랑어 붉은 살', where: '등 쪽', kind: '눈다랑어', d: '담백하고 가벼운 붉은 살입니다.', b: [1, 1, 3, 3], s: 6, lo: 5440, hi: 5440, xy: [1, 3.4], c: '#C0282F', f: 1, note: '메뉴의 아까미를 눈다랑어로 본 것은 추정입니다.' },
    bok: { name: '복육', alt: '눈다랑어 뱃살', where: '배 쪽', kind: '눈다랑어', d: '적당히 고소한 뱃살입니다.', b: [3, 3, 3, 3], s: 7, xy: [3.2, 3.4], c: '#DA5E5C', f: 4, note: '메뉴의 복육을 눈다랑어로 본 것은 추정입니다.' }
  },
  maps: [['', ['aka', 'chu', 'oto', 'kama', 'bae', 'tail', 'mek', 'akami', 'bok']]],
  src: [['부위 · YTN', 'https://www.ytn.co.kr/_ln/0120_201501141006418009'], ['부위 설명', 'https://merriman-and-co.tistory.com/728'], ['어종 · YTN', 'https://www.ytn.co.kr/_ln/0120_201501131027587283'], ['시세 · 서림참치', 'https://www.foodspring.co.kr/seller/2188'], ['시세 · 튜나타임', 'https://tunatime.co.kr/cham/?idx=248'], ['시세 · G마켓', 'https://item.gmarket.co.kr/Item?goodscode=965065861']]
};

const BANG = { lo: 7380, hi: 17600 };
THEMES.bangeo = {
  name: '방어', kindTab: '크기', kindTitle: '크기와 제철', kindLabel: '크기', piece: 10, unit: 'g',
  priceNote: '부위 구분 없는 방어회 값. 덩어리가 싸고 썬 회가 비쌉니다',
  kinds: ['대방어', '중방어', '소방어', '부시리'],
  views: [['side', '옆모습'], ['cross', '자른 면']],
  regions: ['deung', 'jung', 'bae', 'baekkop', 'gama', 'kkori', 'bol', 'sai'].map(id => ({ id, cuts: [id] })),
  cuts: {
    deung: { ...BANG, name: '등살', alt: '등 쪽 살', where: '등 쪽', d: '담백하고 깔끔합니다. 살이 단단해 씹는 맛이 있습니다.', b: [2, 2, 3, 4], s: 7, xy: [1.8, 3.6], c: '#D0706C', f: 2, edge: 1, more: [['자리', '등지느러미 양옆, 붉은 띠 위쪽의 살입니다.'], ['먹는 법', '조금 도톰하게 썰어 회와 초밥으로 먹습니다. 기름진 부위보다 먼저 드시면 맛이 잘 느껴집니다.']] },
    jung: { ...BANG, name: '중뱃살', alt: '등살과 뱃살 사이', where: '옆구리', d: '등살과 뱃살 사이라 담백함과 고소함이 반반입니다.', b: [3, 4, 4, 3], s: 8, xy: [3.1, 2.8], c: '#E2938B', f: 4, edge: 1, more: [['자리', '옆구리를 따라 붉은 띠 바로 아래에 붙은 살입니다. 뒤쪽 배에서는 배 끝까지 이 살입니다.'], ['먹는 법', '회와 초밥에 두루 좋습니다. 처음 드시는 분에게 무난한 부위입니다.']] },
    bae: { ...BANG, name: '뱃살', alt: '흰빛이 도는 뱃살', where: '배 쪽', d: '지방이 많아 고소하고 부드럽습니다. 묵은지와 잘 어울립니다.', b: [5, 5, 5, 2], s: 9, xy: [4.8, 1.5], c: '#F3C3B8', f: 8, more: [['자리', '내장을 감싼 벽의 바깥쪽 살입니다. 앞쪽 배에만 있습니다.'], ['먹는 법', '묵은지나 김과 함께 먹으면 덜 느끼합니다. 겉만 살짝 구워도 좋습니다.']] },
    baekkop: { ...BANG, name: '배꼽살', alt: '내장을 감싸는 살', where: '배 아래쪽', d: '꼬들꼬들하고 고소합니다. 대방어에서도 몇 점만 나옵니다.', b: [4, 5, 2, 5], s: 9, xy: [4.4, 4.7], c: '#F7D8CC', f: 7, more: [['자리', '뱃살 맨 아래 끝의 얇은 살입니다.'], ['먹는 법', '질긴 편이라 얇게 썰어 먹습니다.']] },
    gama: { ...BANG, name: '가마살', alt: '목살', where: '아가미와 지느러미 사이', d: '지방이 많고 쫄깃합니다. 구이로도 먹습니다.', b: [5, 5, 4, 4], s: 9.5, xy: [4.7, 3.3], c: '#E9A99C', f: 8, more: [['자리', '아가미 바로 뒤, 가슴지느러미가 붙은 자리입니다. 한 마리에 두 개뿐입니다.'], ['먹는 법', '굵은 소금을 뿌려 굽는 것이 가장 흔합니다. 크고 싱싱한 것은 살만 발라 회로도 먹습니다.']] },
    kkori: { ...BANG, name: '꼬리살', alt: '꼬리 앞 살', where: '꼬리 쪽', d: '근육이 많아 탄탄하고 쫀득합니다.', b: [1, 2, 2, 5], s: 6.5, xy: [1.2, 4.7], c: '#C25F5E', f: 2, edge: 1, more: [['자리', '뒷지느러미가 끝나는 곳부터 꼬리지느러미 앞까지입니다.'], ['먹는 법', '힘줄이 많아 얇게 썰거나, 뼈째 토막 내어 굽고 매운탕에 넣습니다.']] },
    bol: { ...BANG, name: '볼살', alt: '머리에서 나오는 살', where: '머리', d: '머리에서만 조금 나오는 특수 부위입니다. 쫀득하게 씹힙니다.', b: [2, 3, 3, 4], s: 8, xy: [2.5, 4.3], c: '#D88F80', f: 3, more: [['자리', '머리에서 눈 아래, 아가미뚜껑 앞의 살입니다. 한 마리에 두 점뿐입니다.'], ['먹는 법', '회로 먹거나 머리째 구워 발라 먹습니다.']] },
    sai: { ...BANG, name: '사잇살', alt: '척추뼈에 붙은 붉은 살', where: '등뼈 둘레', d: '생김새와 맛이 육회와 비슷하고 붉은 살 맛이 진합니다.', b: [1, 3, 4, 2], s: 7, xy: [1.2, 1.6], c: '#8E2F35', f: 1, more: [['자리', '등뼈에서 옆구리로 뻗은 붉은 띠입니다. 옆구리로 갈수록 넓어집니다.'], ['먹는 법', '가장 빨리 변하니 뜬 자리에서 바로 드세요. 참기름과 소금에 찍으면 비린 맛이 덜합니다.']] }
  },
  maps: [['', ['deung', 'jung', 'bae', 'baekkop', 'gama', 'kkori', 'bol', 'sai']]],
  src: [['부위 · 에스콰이어', 'https://www.esquirekorea.co.kr/article/35753'], ['부위 · 푸드아이콘', 'https://www.foodicon.co.kr/news/articleView.html?idxno=5063'], ['부위 · 매일신문', 'https://www.imaeil.com/page/view/2016122904524567485'], ['크기와 부시리 구별 · 아이뉴스24', 'https://www.inews24.com/view/1429725'], ['시세 · 헤럴드경제', 'https://biz.heraldcorp.com/article/10970111']]
};

const GWANG = { lo: 10980, hi: 11933 };
THEMES.gwang = {
  name: '광어', kindTab: '종류', kindTitle: '종류와 제철', kindLabel: '종류', piece: 10, unit: 'g', day: '2026년 12월 30일',
  priceNote: '부위 구분 없는 광어회 덩이 값. 얼린 순살은 100g에 4,563원으로 더 쌉니다',
  kinds: ['양식 대광어', '양식 광어', '자연산 광어', '도다리'],
  views: [['side', '위에서'], ['cross', '자른 면']],
  regions: ['deung', 'bae', 'jineu', 'bol', 'seodeori'].map(id => ({ id, cuts: [id] })),
  cuts: {
    deung: { ...GWANG, name: '등살', alt: '등지느러미 쪽 살', where: '등뼈 위쪽', d: '가장 두툼한 살입니다. 담백하고 씹을수록 단맛이 납니다.', b: [1, 3, 3, 4], s: 8, xy: [1.5, 3.8], c: '#E9C9BE', f: 2, more: [['자리', '등뼈 위쪽, 등지느러미 쪽의 살입니다. 눈 있는 쪽 한 장이 네 장 가운데 가장 두껍습니다.'], ['먹는 법', '도톰하게 썰어 회로 먹습니다. 잡은 지 만 하루쯤 지나면 감칠맛이 늘어납니다.']] },
    bae: { ...GWANG, name: '뱃살', alt: '배지느러미 쪽 살', where: '등뼈 아래쪽', d: '등살보다 얇고 넓습니다. 조금 더 부드럽고 고소합니다.', b: [2, 4, 4, 3], s: 8, xy: [2.6, 2.6], c: '#F2DDD0', f: 3, more: [['자리', '등뼈 아래쪽, 배지느러미 쪽의 살입니다. 앞부분은 내장이 있던 자리라 더 얇습니다.'], ['먹는 법', '칼을 눕혀 얇고 넓게 썹니다. 초밥에도 많이 씁니다.']] },
    jineu: { name: '지느러미살', alt: '엔가와', where: '위아래 가장자리', lo: 14900, hi: 16900, note: '온라인몰의 지느러미살만 담은 값입니다.', d: '지느러미를 움직이는 살입니다. 꼬들꼬들하고 기름져 가장 고소합니다.', b: [4, 5, 2, 5], s: 9.5, xy: [4.5, 4.6], c: '#F6E7CF', f: 7, more: [['자리', '등지느러미와 배지느러미 뿌리를 따라 붙은 긴 살입니다. 한 마리에 네 줄 나옵니다.'], ['먹는 법', '힘줄이 두꺼워 칼집을 넣어 먹습니다. 초밥 위에 올려 겉만 살짝 굽기도 합니다.']] },
    bol: { name: '볼살', alt: '눈 뒤쪽 살', where: '머리', note: '따로 파는 값을 찾지 못했습니다.', d: '눈 뒤에서 조금만 나옵니다. 동그랗고 쫄깃합니다.', b: [2, 3, 3, 5], s: 8.5, xy: [2.4, 4.6], c: '#E3B9AC', f: 2, more: [['자리', '눈 뒤, 아가미뚜껑 앞의 동그란 살입니다.'], ['먹는 법', '회로 먹거나 버터에 살짝 구워 먹습니다.']] },
    seodeori: { name: '서더리', alt: '머리와 뼈', where: '머리와 등뼈', note: '횟집에서는 회를 뜨고 남은 것을 매운탕으로 끓여 줍니다. 따로 파는 값은 찾지 못했습니다.', d: '회를 뜨고 남은 머리와 뼈입니다. 매운탕이나 맑은탕으로 끓이면 국물이 시원합니다.', b: [2, 4, 4, 2], s: 7.5, xy: [2.4, 1.5], c: '#B9A184', f: 2, more: [['자리', '회를 뜨고 남은 머리, 등뼈, 지느러미입니다.'], ['먹는 법', '핏물을 씻어 내고 무와 함께 끓입니다. 매운탕과 맑은탕 모두 좋습니다.']] }
  },
  maps: [['', ['deung', 'bae', 'jineu', 'bol', 'seodeori']]],
  src: [['부위 · 에스콰이어', 'https://www.esquirekorea.co.kr/article/61003'], ['지느러미살과 크기 · ㅍㅍㅅㅅ', 'https://ppss.kr/news/articleView.html?idxno=227774'], ['지느러미살 · 델리시키친', 'https://delishkitchen.tv/articles/883'], ['볼살과 네 장 뜨기 · 어니스트푸드', 'https://honest-food.net/fillet-flat-fish-halibut-fluke/'], ['시세 · 헤럴드경제', 'https://biz.heraldcorp.com/article/10966263'], ['광어회 시세 · 컬리', 'https://www.kurly.com/goods/1000375626'], ['지느러미살 시세 · 컬리', 'https://www.kurly.com/goods/1000375624'], ['지느러미살 시세 · 컬리(다른 상품)', 'https://www.kurly.com/goods/1000125116'], ['얼린 순살 시세 · 컬리', 'https://www.kurly.com/goods/1002177450']]
};

const BUL = { lo: 4000, hi: 4000, note: '불고기용으로 묶어 파는 값입니다.' }, SAT = { lo: 4000, hi: 6980, note: '사태로 묶어 파는 값입니다.' }, YANG = { lo: 6000, hi: 6000, note: '양지로 묶어 파는 값입니다.' }, DS = { lo: 12000, hi: 12183, note: '등심으로 묶어 파는 값입니다.' }, JJIM = { lo: 9000, hi: 9000, note: '찜갈비 값이라 뼈 무게가 들어 있습니다.' };
THEMES.beef = {
  name: '소고기', kindTab: '등급', kindTitle: '소고기 등급', kindLabel: '등급', piece: 15, unit: 'g',
  priceNote: '한우 1등급 이상 판매가',
  kinds: ['한우 1++등급', '한우 1+등급', '한우 1등급', '한우 2·3등급', '수입'],
  views: [['side', '옆모습'], ['front', '정면'], ['cross', '자른 면'], ['bone', '뼈 스테이크']],
  regions: [
    { id: 'mok', name: '목심', where: '목', cuts: ['moksim'] },
    { id: 'deung', name: '등심', where: '등 앞쪽', cuts: ['kkot', 'salchi', 'wit', 'arae'] },
    { id: 'chae', name: '채끝', where: '등 뒤쪽', cuts: ['chaekkeut'] },
    { id: 'an', name: '안심', where: '허리뼈 안쪽', cuts: ['ansim'] },
    { id: 'gal', name: '갈비', where: '갈비뼈 둘레', cuts: ['kkotgalbi', 'galbisal', 'anchang', 'tosi', 'jebi', 'bon', 'cham', 'maguri'] },
    { id: 'ap', name: '앞다리', where: '어깨와 앞다리', cuts: ['buchae', 'kkuri', 'apdari', 'deot', 'deopgae'] },
    { id: 'yang', name: '양지', where: '가슴과 배', cuts: ['chadol', 'eopjin', 'chima', 'yangmeori', 'chimayang', 'eopan', 'apchima'] },
    { id: 'seol', name: '설도', where: '엉덩이 아래쪽', cuts: ['bosup', 'seolgit', 'dogani', 'samgak', 'seolmeori'] },
    { id: 'woo', name: '우둔', where: '엉덩이 안쪽', cuts: ['udun', 'hongdu'] },
    { id: 'sa', name: '사태', where: '다리', cuts: ['arong', 'mungchi', 'apsa', 'dwitsa', 'sangbak'] },
    { id: 'steak', name: '뼈 스테이크', where: '등뼈와 갈비뼈 둘레', cuts: ['toma', 'lbone', 'tbone', 'porter'] }
  ],
  cuts: {
    moksim: { ...BUL, name: '목심살', use: '국·불고기', d: '젤라틴이 많아 육즙이 풍부한 편입니다. 수육이나 전골에 씁니다.', b: [2, 3, 2, 4], s: 6.5, xy: [2.2, 3.7], c: '#9E3A33', f: 3 },
    kkot: { ...DS, name: '꽃등심살', use: '구이', d: '등심 가운데 부분입니다. 마블링이 고르게 퍼져 부드럽고 육즙이 많습니다.', b: [4, 5, 4, 2], s: 9, xy: [4.1, 2.2], c: '#C2473F', f: 7 },
    salchi: { name: '살치살', use: '구이', d: '비스듬한 빗살무늬 지방이 입에서 녹습니다. 양이 적어 비싼 편입니다.', b: [5, 5, 5, 1], s: 9.5, lo: 19000, hi: 19000, xy: [4.9, 1.1], c: '#D4605A', f: 10 },
    wit: { ...DS, name: '윗등심살', use: '구이·샤브샤브', d: '목에 가까운 등심입니다. 씹는 맛과 고소함이 함께 있습니다.', b: [3, 4, 3, 3], s: 8, c: '#BC443C', f: 5 },
    arae: { ...DS, name: '아래등심살', use: '구이·샤브샤브', d: '채끝에 가까운 등심입니다. 결이 고른 편입니다.', b: [3, 4, 4, 2], s: 8, c: '#BF4840', f: 5 },
    chaekkeut: { name: '채끝살', use: '구이·스테이크', d: '결이 곱고 부드럽습니다. 안심의 부드러움과 등심의 고소함을 함께 갖췄습니다.', b: [3, 4, 4, 2], s: 9, lo: 13000, hi: 13000, xy: [3.2, 1.9], c: '#C75B4C', f: 6 },
    ansim: { name: '안심살', use: '구이·스테이크', d: '가장 부드럽고 지방이 적어 담백합니다. 오래 익히면 퍽퍽해집니다.', b: [1, 3, 5, 1], s: 8.5, lo: 16000, hi: 16170, xy: [1.3, 1.1], c: '#A8302F', f: 2 },
    toma: { name: '토마호크', use: '스테이크', d: '꽃등심에 갈비뼈를 길게 남긴 스테이크입니다. 맛은 꽃등심과 같고, 두꺼워서 여럿이 나눠 먹기 좋습니다. 긴 뼈가 맛을 더하지는 않습니다.', b: [4, 5, 4, 2], s: 9, lo: 10873, hi: 10873, note: '한우 1등급 값이고 뼈 무게가 들어 있습니다. 육우는 7,655원, 미국산은 5,710원(세 가지 묶음 평균)이었습니다.', c: '#C2473F', f: 7, st: 'rib' },
    lbone: { name: '엘본', use: '스테이크', d: '허리 앞쪽을 뼈째 자른 스테이크입니다. ㄴ자 뼈에 채끝이 붙어 있고 안심은 없거나 아주 작습니다.', b: [3, 4, 4, 2], s: 8.5, note: '한우 값은 찾지 못했습니다. 미국산 토마호크·엘본·티본 묶음은 100g에 5,710원이었습니다. 뼈 무게가 들어 있습니다.', c: '#C75B4C', f: 6, st: 'rib' },
    tbone: { name: '티본', use: '스테이크', d: '허리 가운데를 뼈째 자른 스테이크입니다. T자 뼈 한쪽은 채끝, 다른 쪽은 작은 안심이라 두 가지 맛을 함께 봅니다.', b: [3, 4, 4, 2], s: 9, lo: 15571, hi: 15571, note: '한우 1+등급 값이고 뼈 무게가 들어 있습니다. 미국산은 5,710원(세 가지 묶음 평균)이었습니다.', c: '#C2473F', f: 6, st: 'rib' },
    porter: { name: '포터하우스', use: '스테이크', d: '허리 뒤쪽을 뼈째 자른 스테이크입니다. 티본과 뼈 모양이 같지만 안심이 훨씬 크고, 넷 가운데 가장 큰 편입니다.', b: [3, 4, 5, 2], s: 9, c: '#B8403A', f: 5, st: 'rib' },
    kkotgalbi: { name: '꽃갈비', use: '구이', d: '마블링이 좋고 살이 두툼합니다. 부드러우면서 쫄깃합니다.', b: [5, 5, 4, 3], s: 9.5, xy: [4.8, 2.7], c: '#CE5B52', f: 9 },
    galbisal: { name: '갈비살', use: '구이', d: '갈비뼈 사이 살을 발라낸 것입니다. 고소하고 씹는 맛이 있습니다.', b: [4, 5, 3, 4], s: 8.5, lo: 16000, hi: 16000, xy: [4, 3.6], c: '#C65049', f: 6 },
    anchang: { name: '안창살', use: '구이', d: '굵은 결이 쫄깃하고 육즙이 고소합니다. 내장 옆이라 향이 진합니다.', b: [3, 5, 3, 4], s: 9, lo: 21000, hi: 21000, xy: [3.1, 3.9], c: '#8F2A2C', f: 4, st: 'grain' },
    tosi: { name: '토시살', use: '구이', d: '지방이 적지만 부드럽고 풍미가 진합니다. 향이 강해 호불호가 있습니다.', b: [2, 4, 4, 3], s: 8.5, lo: 21000, hi: 21000, xy: [1.8, 2.9], c: '#7E2428', f: 2, st: 'grain' },
    jebi: { name: '제비추리', use: '구이', d: '길쭉한 살입니다. 기름기가 적고 쫄깃하지만 질기지 않습니다.', b: [1, 3, 3, 4], s: 8, lo: 15750, hi: 15750, note: '1++ 등급 값이라 다른 부위보다 높게 잡혔습니다.', xy: [1.2, 4.1], c: '#8A2A2E', f: 1, st: 'grain' },
    bon: { ...JJIM, name: '본갈비', use: '구이·찜', d: '앞쪽 갈비입니다. 살과 지방, 뼈가 함께 붙어 있습니다.', b: [4, 4, 3, 4], s: 8, c: '#C4504A', f: 6, st: 'rib' },
    cham: { ...JJIM, name: '참갈비', use: '찜·탕', d: '뒤쪽 갈비입니다. 오래 익히는 찜과 탕에 많이 씁니다.', b: [4, 4, 3, 4], s: 7.5, c: '#BF4C46', f: 6, st: 'rib' },
    maguri: { name: '마구리', use: '탕·장조림', d: '갈비 양쪽 끝부분입니다. 국물을 내기에 좋습니다.', b: [3, 3, 2, 4], s: 6, c: '#B34741', f: 4, st: 'rib' },
    buchae: { name: '부채살', use: '구이', d: '가운데 힘줄이 쫀득하고 씹을수록 감칠맛이 납니다. 낙엽살이라고도 합니다.', b: [3, 4, 4, 3], s: 8.5, lo: 14000, hi: 14000, xy: [2.8, 2.9], c: '#B8423D', f: 5, st: 'tendon' },
    kkuri: { name: '꾸리살', use: '육회·국', d: '지방이 적고 조금 쫄깃합니다. 육회로 많이 먹습니다.', b: [1, 3, 3, 3], s: 7.5, xy: [1.3, 2.8], c: '#A13430', f: 1 },
    apdari: { ...BUL, name: '앞다리살', use: '불고기·국', d: '많이 움직이는 근육이라 살맛이 진한 편입니다.', b: [2, 3, 3, 3], s: 6.5, xy: [2.4, 2.6], c: '#A9493F', f: 2 },
    deot: { name: '갈비덧살', use: '구이·장조림', d: '갈비 바깥쪽에 덮인 앞다리 살입니다.', b: [3, 4, 3, 3], s: 7.5, c: '#B0483F', f: 4 },
    deopgae: { name: '부채덮개살', use: '불고기·국', d: '부채살 안쪽을 덮은 얇은 살입니다.', b: [2, 3, 3, 3], s: 6.5, c: '#A8463D', f: 3 },
    chadol: { name: '차돌박이', use: '구이·샤브샤브', d: '희고 단단한 지방이 박혀 있어 얇게 썰어 굽습니다. 고소하고 꼬들합니다.', b: [5, 5, 2, 5], s: 8.5, lo: 9000, hi: 9000, xy: [4.8, 4.7], c: '#B6413B', f: 6, st: 'stripe' },
    eopjin: { name: '업진살', use: '구이·수육', d: '살과 지방이 층을 이룹니다. 육즙이 많고 고소합니다.', b: [5, 5, 4, 3], s: 9, lo: 18880, hi: 18880, xy: [4.5, 3.3], c: '#C04A42', f: 8, st: 'layer' },
    chima: { name: '치마살', use: '구이·육회', d: '결이 뚜렷하고 육즙이 풍부합니다. 은은한 단맛이 납니다.', b: [3, 4, 4, 3], s: 9, lo: 13000, hi: 13000, xy: [3.6, 2.9], c: '#C0504A', f: 5, st: 'grain' },
    yangmeori: { ...YANG, name: '양지머리', use: '국·수육', d: '단단한 편이지만 오래 끓이면 국물이 진해집니다.', b: [3, 4, 1, 5], s: 7, xy: [3.2, 4.8], c: '#A8453C', f: 4 },
    chimayang: { ...YANG, name: '치마양지', use: '국·장조림', d: '결대로 잘 찢어져 육개장이나 장조림에 씁니다.', b: [2, 4, 2, 4], s: 7, xy: [2.6, 4.3], c: '#A9483F', f: 3, st: 'grain' },
    eopan: { name: '업진안살', use: '구이·탕', d: '업진살 안쪽의 얇은 살입니다.', b: [4, 4, 3, 4], s: 8, c: '#B54840', f: 6, st: 'layer' },
    apchima: { name: '앞치마살', use: '구이·국', d: '치마살과 이어진 배 뒤쪽 살입니다.', b: [3, 4, 3, 4], s: 7.5, c: '#B24B43', f: 4, st: 'grain' },
    bosup: { ...BUL, name: '보섭살', use: '스테이크·산적', d: '엉덩이 위쪽 살입니다. 설도 가운데 부드러운 편입니다.', b: [2, 3, 3, 3], s: 7, xy: [2, 2.3], c: '#B0483F', f: 3 },
    seolgit: { ...BUL, name: '설깃살', use: '불고기·산적', d: '넓적다리 바깥쪽 살입니다. 결이 거칠고 담백합니다.', b: [1, 2, 2, 4], s: 6, xy: [1.7, 4], c: '#A6433B', f: 2 },
    dogani: { ...BUL, name: '도가니살', use: '불고기·국', d: '무릎뼈 위쪽 살입니다. 담백하고 씹는 맛이 강합니다.', b: [1, 2, 2, 4], s: 6, xy: [1.1, 4], c: '#A03E38', f: 1 },
    samgak: { name: '삼각살', use: '구이·불고기', d: '설도 앞쪽의 세모난 살입니다.', b: [3, 3, 3, 3], s: 7.5, c: '#B54B42', f: 4 },
    seolmeori: { name: '설깃머리살', use: '국·불고기', d: '설깃살에 붙은 작은 살입니다.', b: [1, 2, 2, 4], s: 6, c: '#A5423B', f: 2 },
    udun: { ...BUL, name: '우둔살', use: '육회·불고기·산적', d: '살코기가 많고 지방이 거의 없어 담백합니다.', b: [1, 2, 3, 3], s: 6.5, xy: [1.1, 3.2], c: '#A63A36', f: 1 },
    hongdu: { name: '홍두깨살', use: '육회·장조림', d: '결이 거칠지만 고르고 단단합니다. 장조림과 육회에 씁니다.', b: [1, 2, 2, 4], s: 6.5, lo: 5000, hi: 5000, xy: [1.2, 4.6], c: '#A9403A', f: 1, st: 'grain' },
    arong: { ...SAT, name: '아롱사태', use: '수육·찜·육회', d: '기름기가 적고 쫀득합니다. 오래 익힐수록 부드러워집니다.', b: [1, 3, 2, 5], s: 7.5, xy: [1.8, 4.9], c: '#8C2F2D', f: 1, st: 'tendon' },
    mungchi: { ...SAT, name: '뭉치사태', use: '찜·국', d: '뒷다리 사태의 큰 덩어리입니다. 담백하고 쫄깃합니다.', b: [1, 2, 2, 5], s: 6.5, xy: [1.1, 5], c: '#8A2F2E', f: 1 },
    apsa: { ...SAT, name: '앞사태', use: '국·찜', d: '앞다리 정강이 살입니다. 기름기가 적습니다.', b: [1, 2, 1, 5], s: 6, c: '#852C2C', f: 1, st: 'tendon' },
    dwitsa: { ...SAT, name: '뒷사태', use: '국·찜', d: '뒷다리 정강이 살입니다. 오래 끓이는 요리에 씁니다.', b: [1, 2, 1, 5], s: 6, c: '#822B2B', f: 1, st: 'tendon' },
    sangbak: { ...SAT, name: '상박살', use: '국·찜', d: '앞다리 위쪽 뼈에 붙은 살입니다.', b: [1, 2, 2, 5], s: 6, c: '#8A3030', f: 1 }
  },
  maps: [['구이', ['ansim', 'kkot', 'salchi', 'chaekkeut', 'kkotgalbi', 'galbisal', 'anchang', 'tosi', 'jebi', 'buchae', 'chadol', 'eopjin', 'chima']],
    ['국·찜·육회', ['moksim', 'yangmeori', 'chimayang', 'arong', 'mungchi', 'udun', 'hongdu', 'kkuri', 'apdari', 'bosup', 'seolgit', 'dogani']]],
  src: [['뼈 스테이크 이름과 자리 · 엄마네한우', 'https://momshanwoo.co.kr/article/%EB%A7%A4%EA%B1%B0%EC%A7%84/2/34719/'], ['토마호크 · 차우하운드', 'https://www.chowhound.com/2271843/ribeye-vs-tomahawk-steak-difference/'], ['토마호크 시세 · 이마트몰', 'https://emart.ssg.com/item/itemView.ssg?itemId=2097001393086&siteNo=7009&salestrNo=2506'], ['육우 토마호크 시세 · 컬리', 'https://www.kurly.com/goods/5089899'], ['티본 시세 · 컬리', 'https://www.kurly.com/goods/5030798'], ['미국산 묶음 시세 · 코스트코', 'https://www.costco.co.kr/p/639031'], ['부위 분류와 쓰임', 'https://www.yugacrew.com/crewletter/beef-cuts-chart'], ['특수부위', 'https://www.yugacrew.com/crewletter/beef-special-cuts'], ['부위별 맛 · 아손', 'https://www.asonmall.com/MAGAZINE/?bmode=view&idx=169599703'], ['부위별 맛 · 명성축산', 'https://www.msmeat.kr/bbs/content.php?co_id=tabs'], ['등급 표시 · 농림축산식품부', 'https://www.mafra.go.kr/bbs/mafra/69/322199/artclView.do'], ['등급 번호', 'https://wikidocs.net/blog/@ranking/30223/'], ['시세 · 낙동강한우촌', 'https://ndhanwoo.co.kr/?act=shop.goods_list&GC=GD01'], ['시세 · 서울경제', 'https://www.sedaily.com/article/20129669'], ['시세 · 이마트몰', 'https://www.ssg.com/item/itemView.ssg?itemId=0000008290820'], ['시세 · 설로인', 'https://www.sirloin.co.kr/products/1100000228']]
};
/* 돼지고기: 시세는 농산물유통정보 소매가와 온라인 판매가. 부위 묶음은 소·돼지 식육의 표시방법 및 부위 구분기준을 따릅니다 */
THEMES.pork = {
  name: '돼지고기', kindTab: '종류', kindTitle: '종류와 등급', kindLabel: '종류', piece: 20, unit: 'g',
  priceNote: '국내산 소매가',
  kinds: ['국내산', '국내산 흑돼지', '수입'],
  views: [['side', '옆모습'], ['front', '정면'], ['cross', '자른 면']],
  regions: [
    { id: 'mok', name: '목심', where: '목 위쪽', cuts: ['moksim'] },
    { id: 'deung', name: '등심', where: '등', cuts: ['deungsim', 'gabeuri'] },
    { id: 'an', name: '안심', where: '허리뼈 안쪽', cuts: ['ansim'] },
    { id: 'sam', name: '삼겹살', where: '배', cuts: ['samgyeop', 'ogyeop', 'deunggalbi', 'galmaegi'] },
    { id: 'gal', name: '갈비', where: '가슴 앞쪽', cuts: ['galbi'] },
    { id: 'ap', name: '앞다리', where: '어깨와 앞다리', cuts: ['apdari', 'hangjeong'] },
    { id: 'dwi', name: '뒷다리', where: '엉덩이와 뒷다리', cuts: ['dwitdari', 'satae'] }
  ],
  cuts: {
    moksim: { name: '목살', use: '구이·수육', d: '살 사이사이에 지방이 섞여 고소하고 촉촉합니다. 삼겹살보다 덜 기름집니다.', b: [3, 4, 4, 3], s: 8.5, lo: 2574, hi: 2574, xy: [3.1, 2.7], c: '#C4696A', f: 5 },
    deungsim: { name: '등심', use: '돈가스·잡채', d: '결이 곱고 지방이 가장자리에만 있어 담백합니다. 오래 익히면 퍽퍽해집니다.', b: [1, 2, 3, 2], s: 6.5, lo: 1600, hi: 2000, xy: [1.6, 2.4], c: '#D98A84', f: 1 },
    gabeuri: { name: '가브리살', use: '구이', d: '등심 앞쪽 위에 덮인 얇은 살입니다. 부드럽고 고소합니다.', b: [3, 4, 4, 3], s: 9, lo: 3580, hi: 3580, note: '항정살, 갈매기살과 함께 골라 파는 상품 값입니다.', xy: [3.6, 2], c: '#CE7672', f: 5 },
    ansim: { name: '안심', use: '돈가스·장조림', d: '돼지고기에서 가장 부드러운 살코기입니다. 지방이 거의 없습니다.', b: [1, 2, 5, 1], s: 7, lo: 1900, hi: 2600, xy: [1.2, 1.2], c: '#CF7F7A', f: 1 },
    samgyeop: { name: '삼겹살', use: '구이·수육', d: '살과 지방이 세 겹으로 쌓여 고소하고 육즙이 많습니다.', b: [5, 5, 4, 3], s: 9, lo: 2769, hi: 2769, xy: [4.6, 2.5], c: '#E3A098', f: 8, st: 'layer' },
    ogyeop: { name: '오겹살', use: '구이·수육', d: '껍질까지 붙은 삼겹살입니다. 껍질이 쫀득하게 씹힙니다.', b: [5, 5, 3, 5], s: 9, xy: [4.8, 4.2], c: '#E0A79C', f: 8, st: 'layer' },
    deunggalbi: { name: '등갈비', use: '구이·찜', d: '등뼈 쪽 갈비입니다. 살은 얇지만 뼈 사이 살이 쫄깃하고 고소합니다.', b: [3, 4, 3, 4], s: 8.5, lo: 2699, hi: 4908, note: '할인가와 정가입니다. 뼈 무게가 들어 있습니다.', xy: [3, 3.7], c: '#C76D69', f: 4, st: 'rib' },
    galmaegi: { name: '갈매기살', use: '구이', d: '배와 가슴 사이 가로막 살입니다. 색이 진하고 소고기처럼 육향이 납니다.', b: [2, 4, 3, 5], s: 8.5, lo: 3580, hi: 3580, note: '항정살, 가브리살과 함께 골라 파는 상품 값입니다.', xy: [2, 4.4], c: '#A8393F', f: 2, st: 'grain' },
    galbi: { name: '갈비', use: '양념구이·찜', d: '앞쪽 갈비입니다. 살이 두툼하고 진한 맛이 나 양념과 잘 어울립니다.', b: [3, 4, 3, 4], s: 8, lo: 1541, hi: 1541, note: '뼈 무게가 들어 있습니다.', xy: [3.4, 3.4], c: '#C26560', f: 4, st: 'rib' },
    apdari: { name: '앞다리살', use: '불고기·찌개·수육', d: '여러 근육이 모여 씹는 맛이 있고 살맛이 진합니다. 값이 쌉니다.', b: [3, 3, 3, 4], s: 7, lo: 1594, hi: 1594, xy: [2.6, 3.8], c: '#BF6862', f: 3 },
    hangjeong: { name: '항정살', use: '구이', d: '목덜미에서 어깨로 이어지는 살입니다. 고운 지방이 고르게 퍼져 아삭하게 씹힙니다.', b: [5, 5, 3, 5], s: 9.5, lo: 2800, hi: 4000, xy: [4.4, 4.7], c: '#E9B7AE', f: 9 },
    dwitdari: { name: '뒷다리살', use: '불고기·장조림·찌개', d: '지방이 적은 큰 살코기입니다. 퍽퍽할 수 있어 얇게 썰어 씁니다.', b: [1, 2, 2, 4], s: 5.5, lo: 900, hi: 1300, xy: [1.3, 3.8], c: '#C8716B', f: 1 },
    satae: { name: '사태', use: '수육·찜·찌개', d: '다리 쪽의 힘줄 많은 살입니다. 오래 삶으면 쫀득하고 부드러워집니다.', b: [1, 3, 2, 5], s: 6.5, xy: [1.6, 4.8], c: '#B25A57', f: 1, st: 'tendon' }
  },
  maps: [['', ['moksim', 'deungsim', 'gabeuri', 'ansim', 'samgyeop', 'ogyeop', 'deunggalbi', 'galmaegi', 'galbi', 'apdari', 'hangjeong', 'dwitdari', 'satae']]],
  src: [['부위별 쓰임 · 위키트리', 'https://www.wikitree.co.kr/articles/1160836'], ['부위와 고르기 · 정책브리핑', 'https://www.korea.kr/news/policyNewsView.do?newsId=148677337'], ['특수부위 · 에스콰이어', 'https://www.esquirekorea.co.kr/article/72285'], ['특수부위 · 코메디닷컴', 'https://kormedi.com/1340396/'], ['등급 기준 · SBS Biz', 'https://biz.sbs.co.kr/amp/article/20000171395'], ['시세 · 농산물유통정보 소매가(시세피디아)', 'https://sisepedia.com/시세/돼지'], ['시세 · 부위별 판매가', 'https://meat.8892-house.com/handon-cuts-margin/']]
};

/* 양고기: 시세는 대형 온라인몰 판매가 */
THEMES.lamb = {
  name: '양고기', kindTab: '나이', kindTitle: '양의 나이', kindLabel: '종류', piece: 20, unit: 'g',
  priceNote: '대형 온라인몰의 수입 램 판매가',
  kinds: ['램', '머튼', '국내산'],
  views: [['side', '옆모습'], ['front', '정면'], ['cross', '자른 면']],
  regions: [
    { id: 'mok', name: '목', where: '목', cuts: ['moksim'] },
    { id: 'eo', name: '어깨', where: '어깨와 앞쪽 갈비', cuts: ['shoulder', 'eokkae'] },
    { id: 'gal', name: '갈비', where: '등 쪽 갈비', cuts: ['french', 'galbisal'] },
    { id: 'heo', name: '허리', where: '허리', cuts: ['deungsim', 'ansim', 'tbone'] },
    { id: 'da', name: '다리', where: '엉덩이와 뒷다리', cuts: ['dari'] },
    { id: 'sa', name: '정강이', where: '다리 아래쪽', cuts: ['satae'] }
  ],
  cuts: {
    moksim: { name: '목심', use: '꼬치·구이', d: '양꼬치집에서 알등심이라고도 부릅니다. 숄더랙보다 부드럽고 덜 쫄깃합니다.', b: [3, 4, 4, 3], s: 8, lo: 3400, hi: 3400, xy: [2.9, 2.3], c: '#A8474A', f: 4, more: [['자리', '머리 바로 뒤에서 어깨 앞까지의 살입니다.'], ['먹는 법', '한입 크기로 잘라 꼬치로 굽습니다. 넓게 썰어 구이로도 먹습니다.']] },
    shoulder: { name: '숄더랙', use: '구이', d: '목에 가까운 앞쪽 갈비입니다. 담백하면서 쫄깃하고 살이 많습니다.', b: [3, 4, 3, 4], s: 8.5, lo: 4633, hi: 7980, note: '뼈 무게가 들어 있습니다.', xy: [3, 3.9], c: '#AE4B4C', f: 5, st: 'rib', more: [['자리', '목에 가까운 앞쪽 갈비입니다. 프렌치랙과는 6번째와 7번째 갈비 사이에서 나뉩니다.'], ['먹는 법', '뼈와 뼈 사이를 갈라 굽습니다. 힘줄이 있어 프렌치랙보다 조금 더 익히세요.']] },
    eokkae: { name: '어깨살', use: '찜·카레·꼬치', d: '여러 근육과 지방이 섞여 맛이 진합니다. 오래 익히면 부드러워집니다.', b: [4, 4, 2, 4], s: 7, lo: 2324, hi: 4282, xy: [3.8, 4.4], c: '#A4484A', f: 5, more: [['자리', '어깨뼈를 둘러싼 바깥쪽 살입니다.'], ['먹는 법', '깍둑썰어 카레나 찜으로 오래 익힙니다. 얇게 썰면 구이로도 먹습니다.']] },
    french: { name: '프렌치랙', use: '구이·오븐', d: '등 쪽 갈비의 뼈 끝을 깔끔하게 다듬은 것입니다. 부드럽고 맛이 진합니다.', b: [4, 5, 5, 2], s: 9.5, lo: 5759, hi: 9980, note: '뼈 무게가 들어 있습니다.', xy: [4.1, 1.5], c: '#B9504F', f: 6, st: 'rib', more: [['자리', '등 쪽의 7번째부터 13번째 갈비까지입니다. 어깨와 허리 사이입니다.'], ['먹는 법', '한 대씩 갈라 굽거나 덩이째 오븐에 굽습니다. 가운데가 분홍빛일 때 가장 부드럽습니다.']] },
    galbisal: { name: '갈비살', use: '구이', d: '갈비뼈 사이의 살입니다. 기름지고 고소하며 쫄깃합니다.', b: [5, 5, 3, 4], s: 8.5, lo: 4551, hi: 5755, xy: [4.6, 3.6], c: '#B14B4B', f: 6, more: [['자리', '갈비뼈 사이와 바깥을 덮은 얇은 살입니다. 프렌치랙에서 다듬어 낸 살도 여기에 듭니다.'], ['먹는 법', '센 불에 짧게 굽습니다. 양념해서 굽기도 합니다.']] },
    deungsim: { name: '등심', use: '구이·스테이크', d: '뼈를 뺀 허리 쪽 살입니다. 결이 곱고 담백합니다.', b: [2, 4, 4, 2], s: 8.5, lo: 5851, hi: 8980, xy: [2.2, 1.9], c: '#A83F43', f: 3, more: [['자리', '13번째 갈비 뒤부터 엉덩이뼈 앞까지, 등뼈 위쪽의 살입니다.'], ['먹는 법', '덩이째 겉을 굽고 도톰하게 썹니다. 너무 익히면 퍽퍽해집니다.']] },
    ansim: { name: '안심', use: '구이', d: '양 한 마리에서 조금만 나오는 가장 부드러운 살입니다.', b: [1, 3, 5, 1], s: 8.5, xy: [1.3, 1.1], c: '#A23B40', f: 1, more: [['자리', '허리뼈 아래 안쪽에 숨은 가는 살입니다. 한 마리에 두 줄뿐입니다.'], ['먹는 법', '가늘어서 금방 익습니다. 겉면만 익히고 바로 드세요.']] },
    tbone: { name: '티본', use: '구이', d: 'T자 뼈 양쪽에 등심과 안심이 함께 붙은 허리 갈비입니다.', b: [3, 4, 4, 2], s: 8.5, xy: [3.2, 1.6], c: '#AC4447', f: 4, st: 'rib', more: [['자리', '등심과 안심이 뼈 양쪽에 함께 붙은 허리 토막입니다.'], ['먹는 법', '뼈째 3cm 안팎으로 잘라 굽습니다.']] },
    dari: { name: '다리살', use: '구이·샤브샤브', d: '지방이 적은 큰 살코기입니다. 두껍게 굽거나 얇게 썰어 먹습니다.', b: [2, 3, 3, 3], s: 7, xy: [1.8, 3.2], c: '#A03F42', f: 2, more: [['자리', '엉덩이뼈부터 무릎까지의 넓적다리입니다.'], ['먹는 법', '통째로 오븐에 굽거나, 얇게 썰어 샤브샤브로 먹습니다.']] },
    satae: { name: '정강이', use: '찜·탕', d: '뼈가 붙은 다리 아래쪽입니다. 오래 익히면 뼈에서 살이 떨어질 만큼 부드러워집니다.', b: [2, 4, 1, 5], s: 7.5, xy: [1.9, 4.8], c: '#96393D', f: 1, st: 'tendon', more: [['자리', '무릎과 팔꿈치 아래의 다리입니다.'], ['먹는 법', '뼈째 두세 시간 푹 익힙니다. 힘줄이 녹아 부드러워집니다.']] }
  },
  maps: [['', ['moksim', 'shoulder', 'eokkae', 'french', 'galbisal', 'deungsim', 'ansim', 'tbone', 'dari', 'satae']]],
  src: [['나이와 부위 · 브라보 마이 라이프', 'https://bravo.etoday.co.kr/view/atc_view/8386'], ['나이 구분 · 호주축산공사', 'https://solutionstofeedback.mla.com.au/Sheep/AgeDentition'], ['자르는 자리 · 캐나다 식품검사청', 'https://inspection.canada.ca/en/food-labels/labelling/industry/meat-and-poultry-products/meat-cuts/lamb'], ['부위별 조리 · 어메이징립스', 'https://amazingribs.com/tested-recipes-lamb-recipes-lamb-cuts/'], ['부위별 조리 · 제이미 올리버', 'https://www.jamieoliver.com/features/ultimate-guide-to-lamb-cuts'], ['시세 · SSG', 'https://www.ssg.com/disp/category.ssg?ctgId=6000094633'], ['시세 · 이마트(더퍼블릭)', 'https://www.thepublic.kr/news/articleView.html?idxno=273402']]
};
for (const [id, t] of Object.entries(THEMES)) {
  t.id = id;
  for (const r of t.regions) {
    for (const c of r.cuts) t.cuts[c].region = r.id;
    if (!r.name) Object.assign(r, { name: t.cuts[r.cuts[0]].name, where: t.cuts[r.cuts[0]].where });
    for (const c of r.cuts) if (!t.cuts[c].where) Object.assign(t.cuts[c], { where: r.where, alt: r.name + ' · ' + t.cuts[c].use });
  }
}
const PRICE_DAY = '2026년 12월 25~26일';

/* 처음 한 번만 넣는 기록: 12월 25일 메뉴 다섯 가지 */
const FIRST_VISIT = { id: 'first-20261225', theme: 'tuna', date: '2026-12-25', shop: '', place: 'shop', memo: '', photos: [], items: [
  ['실속', 29000, 25, ['mek', 'akami', 'bok', 'aka']],
  ['기본가성비', 35000, 30, ['mek', 'akami', 'bok', 'aka', 'chu', 'oto', 'kama']],
  ['기본', 42000, 30, ['mek', 'akami', 'bok', 'aka', 'chu', 'oto', 'kama', 'bae']],
  ['고급', 54000, 30, ['mek', 'akami', 'bok', 'tail', 'aka', 'chu', 'oto', 'kama', 'bae']],
  ['혼마고급', 44000, 20, ['aka', 'chu', 'oto', 'kama', 'bae']]
].map(([name, price, amount, cuts], i) => ({ id: 'first-' + (i + 1), name, price, amount, unit: 'p', pw: 10, kind: '', cuts })) };
