# 음식

참치·방어·광어·소고기·돼지고기·양고기의 부위와 맛을 그림으로 보고, 가격을 적어 싼지 비싼지 비교하는 휴대폰용 앱입니다.

- `data.js` 도감 자료(부위, 맛, 시세, 출처). 분야를 더할 때 묶음 하나를 추가합니다.
- `art.js` 직접 그린 그림
- `pick.js` 고르는 법 자료: `TILE` 무늬 그림, `PICK` 부위마다 따로 쓴 고르는 법(`see` 볼 곳과 고를 것·피할 것, `p` 무늬별 판단, `ref` 그 부위를 다룬 자료), `REF` 자료 주소, 살 때 확인할 것
- `shape.js` 부위 한 덩이의 생김새 설명(`SHAPE`)과 나란히 볼 헷갈리는 부위(`TWIN`)
- `slabs.js` 정면 그림 위 이름표 자리. `tools/real/pack_real.py`가 만듭니다.
- `views.js` 측면 설명(`SIDETEXT`), 마트에서 파는 모양과 살 때 볼 것(`FORM`, `MART`), 두께 자료 출처
- `seen.js` 측면 그림 위 이름표 자리. `tools/real/pack_real.py`가 만듭니다.
- `species.js` 참치 어종별 살 색 설명과 그림(`SPECIES`), 부위 하나를 네 어종으로 나란히 보기(`hueCompare`). 그림 `d/k-어종-부위.webp`는 `tools/real/tiles.py`가 만듭니다(참다랑어 그림의 살 색만 자료의 말에 맞춰 바꾼 것). 가마·배꼽의 무늬 밑그림은 `pats.py`. 방어 크기별·양 나이별 살 색(`GROWN`, `d/k-bangeo-*`, `d/k-lamb-*`)은 `grow.py`가 만듭니다.
- `cut3d.js` 3D로 잘라 보기의 구간, 덩이, 파는 부위, 써는 법과 이름표 자리(`CUT3D`, `SLICE3D`, 부위마다 다른 써는 법 `HOW3D`, 썰기 전 손질과 두께 `PREP3D`, 생선 덩이를 사쿠로 가르는 자리 `saku`와 `box`)와 화면. 통째 → 단면 → 나누기 → 한 덩이 → 부위 → 썰기 → 포장 차례. 썰기와 포장의 조각은 부위의 단면 다각형에서 잘라 내며, 놓는 법은 `tools/body/src/main.js`의 `RECIPE`
- `body/` 3D 자료. `scene.js`는 `tools/body/src/main.js`를 묶은 것(three.js 포함, MIT 라이선스), `분야.json`은 몸 겉면과 구간별 단면 모양(`bodymesh.py`, `cutmap.py`, `sects.py`, `zones.py`), `s-*`는 구간별 단면 그림, `trim.json`은 겉기름을 걷어 낸 고기의 윤곽(`trim.py`), `pack.json`은 포장 장면에 쓰는 부위 윤곽, `-side`·`-fin`·`-cut`은 옆모습·지느러미·가운데 단면 그림(AI로 만듦)
- `v/` 측면(`-side`), 마트 포장(`-mart`), 피할 포장(`-bad`) 그림. AI로 만들었고, 피할 포장은 `tools/real/bad.py`가 좋은 포장의 색을 바꾸고 붉은 물을 그린 것입니다.
- `d/` 부위 그림. `분야-부위.webp`는 정면, `분야-부위-p.webp`는 무늬별 그림을 가로로 이은 것(순서는 그 부위 `PICK`의 `p`. 새 무늬는 `tools/real/pickart.py`가 만들고 `pickstrip.py`가 묶음), `c-분야N.webp`는 색 비교를 이름순 11부위씩 쌓은 것(`tools/real/tone.py`). AI로 만든 그림이며 실제 사진이 아닙니다.
- `w/` 가까이서 본 무늬 사진(Unsplash 무료 사진)
- `m/` 3D로 만든 한 점 그림(`-s`)과 등급 그림. 겉면 잔결에 Unsplash의 Jonathan Borba 사진을 썼습니다.
- `p-*.webp` 실제 사진(Unsplash 무료 사진, 찍은 사람은 `pick.js`에 적음)
- `price.js` 싼 편·비싼 편 판정 규칙
- `store.js` 기록 저장과 백업. 지금은 휴대폰 안에 저장하고, 서버로 옮길 때 이 파일만 바꿉니다.
- `app.js` 화면
- `style.css` 맨 위에 색, 글자 크기, 간격
- `sw.js` 인터넷 없이 열기. 파일을 고치면 `V` 값을 바꿔야 휴대폰에 새 버전이 받아집니다.
