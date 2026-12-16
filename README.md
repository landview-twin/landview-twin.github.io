# landview-twin.github.io

landview와 landview-sionna의 소개 사이트(https://landview-twin.github.io). 기능을 실제 화면으로 찍은 영상과 소개 문서를 한국어·영어·독일어·일본어·중국어 간체·스페인어로 싣는다.

## 짓기

```bash
node build.mjs
```

- 말마다 `index.html`·`landview.html`·`sionna.html`·`about.html`을 지음. 한국어는 뿌리, 다른 말은 `en/`·`de/`·`ja/`·`zh/`·`es/`
- 글은 `i18n/<코드>.mjs`(짜임은 `ko.mjs`와 같게: 열쇠를 더하면 여섯 파일에 같이)
- 고른 말은 localStorage `landview:lang`. 고른 적 없으면 뿌리 쪽에서만 브라우저 말을 따르고, 없는 말이면 영어
- 바탕 디자인은 landview 사이트의 `site.css`, 이 사이트에만 쓰는 것은 `assets/intro.css`·`intro.js`
- 로고는 `assets/logo/`(첫 화면과 landview-sionna 쪽 머리). 6G 로고는 글자가 흰색이라 밝은 테마에는 글자만 진하게 바꾼 `6g-light.png`를 씀

## 영상

- `media/<이름>.mp4`와 첫 장 `media/<이름>.jpg`. 모든 말이 같은 영상을 씀
- 찍기는 landview 저장소의 `tools/demo/`(그래픽 카드가 있는 리눅스 서버에서), 사이트에 넣기는 `./media.sh <영상> <이름> [첫 장 초]`(1280폭)

## 자료

지도 © OpenStreetMap contributors(ODbL), 건물 정보는 브이월드. 영상 속의 재질·모델·소리는 CC0 자산이고 출처는 소개 문서에 있다.
