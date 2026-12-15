// 소개 사이트를 지음: node build.mjs → index.html, landview.html, sionna.html, about.html
// 머리·꼬리는 한 곳에서, 쪽마다 몸만 다름. 영상은 media/<이름>.mp4와 첫 장 media/<이름>.jpg
import { writeFileSync, existsSync } from 'node:fs';

const ORG = 'https://github.com/landview-twin';
const LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 24V14l5-3v13zM14.5 24V9l4.5-2.6V24zM20.5 24v-9l4 2.3V24z" fill="currentColor"/></svg>';
const GH = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
const NAV = [['landview.html', 'landview', 'lv'], ['sionna.html', 'landview-sionna', 'sn'], ['about.html', '소개 문서', 'ab']];

const page = (file, on, title, desc, body) => {
  const html = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="media/hero.jpg">
<link rel="stylesheet" href="assets/site.css"><link rel="stylesheet" href="assets/intro.css">
<script>try{const t=localStorage.getItem('landview:theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}</script></head><body>
<header class="nav"><div class="wrap"><a class="brand" href="index.html">${LOGO}landview</a><nav class="links">${NAV.map(([h, t, k]) => `<a href="${h}"${on === k ? ' class="on"' : ''}>${t}</a>`).join('')}</nav>
<div class="end"><button id="theme" class="iconbtn" aria-label="테마"></button><a class="btn sm" href="${ORG}">${GH}GitHub</a></div></div></header>
${body}
<footer><div class="wrap"><span>지도 © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors · 건물 <a href="https://www.vworld.kr">브이월드</a> · 영상은 실제 화면을 그대로 찍은 것</span><span class="fl"><a href="about.html">소개 문서</a><a href="${ORG}">GitHub 조직</a></span></div></footer>
<script src="assets/intro.js"></script></body></html>
`;
  writeFileSync(file, html);
};

/** 영상 하나: 화면에 들 때만 재생(muted loop) */
const vid = (name) => {
  if (!existsSync(`media/${name}.mp4`)) console.warn('영상 없음:', name);
  return `<video muted loop playsinline preload="none" poster="media/${name}.jpg" data-src="media/${name}.mp4"></video>`;
};
const feats = (L) => L.map((f, i) => `<section class="feat${i % 2 ? ' flip' : ''}" id="${f.id}"><div class="vid">${vid(f.v)}</div><div><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${f.t}</h3>${f.p.map((p) => `<p>${p}</p>`).join('')}</div></section>`).join('\n');

// ── 기능 ──
const LV = [
  { id: 'move', v: 'lv-move', t: '끊김 없이 움직이는 화면', p: ['서대문구·마포구 41.7km²를 512m 타일로 미리 구워 두고, 보는 자리 둘레만 읽고 버립니다. 끌고, 돌리고, 당겨도 화면이 기다리지 않습니다.', '건물은 건축물대장의 층수·용도·준공 연도에서 규칙으로 짓고, 길은 차로 하나하나까지 다시 그었습니다.'] },
  { id: 'people', v: 'lv-people', t: '사람마다 하루가 있습니다', p: ['길을 걷는 사람은 저마다 이름과 할 일이 있습니다. 출근, 카페, 장보기, 산책, 귀갓길처럼 그 시각에 있을 법한 일을 하러 실제 길을 따라 걷습니다.', '누르면 그 사람이 지금 무엇을 하러 어디로 가는지 보이고, 뒤에서나 눈높이로 따라갈 수 있습니다.'] },
  { id: 'cars', v: 'lv-cars', t: '차로와 신호를 지키는 차', p: ['차는 차로를 따라 달리고 신호를 기다리며, 차로를 바꾸고, 주차장에 들고 납니다. 버스는 정류장에서 사람을 태우고 내립니다.', '신호, 차, 사람이 하나의 움직임 모형에서 나오므로 보이는 것끼리 어긋나지 않습니다.'] },
  { id: 'course', v: 'lv-course', t: '산책 코스 짜기', p: ['가고 싶은 곳이나 걸을 시간을 주면 실제 길 위에 코스를 짭니다. 미리 정해 둔 코스를 고를 수도 있습니다.', '코스를 따라 걷는 동안 지도에서 지난 길과 남은 거리를 봅니다.'] },
  { id: 'cafe', v: 'lv-cafe', t: '카페에 머물기', p: ['손으로 지은 카페에 들어가 머뭅니다. 창밖은 같은 시각의 실제 거리이고, 둘레에는 손님과 바리스타가 있습니다.', '주문하고, 자리에 앉고, 음악을 바꿔 달라고 할 수 있습니다.'] },
  { id: 'walk', v: 'lv-walk', t: '1인칭으로 걷기', p: ['사람의 눈높이에서 동네를 걷습니다. 코스를 따라 저절로 걷다가 언제든 직접 걸을 수 있습니다.', '간판, 가게 안, 길가의 시설이 가까이에서도 보이도록 세부를 거리에 따라 바꿔 그립니다.'] },
  { id: 'drive', v: 'lv-drive', t: '1인칭으로 운전하기', p: ['운전석, 앞 유리, 뒤에서 보기로 차를 따라가거나 직접 몹니다. 계기판과 내비게이션, 거울까지 그립니다.', '다른 차와 같은 길, 같은 신호를 지나갑니다.'] },
  { id: 'agent', v: 'lv-agent', t: '말로 움직이는 AI 도우미', p: ['이 컴퓨터에서 도는 Ollama 모델에 말로 시키면 모델이 landview의 도구를 불러 화면을 움직입니다. "연세대 근처로 이동해 줘", "오후 5시, 비 오는 날씨로 바꿔 줘", "카메라를 천천히 돌려 줘"처럼 말합니다.', '곳 이름은 지명 사전에서 찾으므로 모델이 좌표를 지어내지 않습니다. 대화와 화면의 상태는 컴퓨터 밖으로 나가지 않습니다.'] },
];
const SN = [
  { id: 'map', v: 'sn-map', t: '기지국을 세우고 전파 지도를 그립니다', p: ['화면을 눌러 기지국을 세우거나, 보는 가운데 둘레의 높은 지붕에 자동으로 놓습니다. Sionna RT가 도시 전체의 건물로 받는 세기, 음영 지역, 셀 경계를 셈해 도시 위에 그립니다.', '판의 설정과 범례는 모두 어댑터가 보냅니다. landview는 받은 레이어를 그리기만 합니다.'] },
  { id: 'ue', v: 'sn-ue', t: '걷는 사람을 따라가는 신호', p: ['사람이나 차를 누르면 그것이 단말(UE)이 됩니다. 걷는 동안 기지국에서 그 사람까지의 경로를 계속 다시 셈하고, 받는 세기·붙은 기지국·LOS·지연 퍼짐을 보여 줍니다.', '1인칭으로 따라가면서 둘레의 다른 사람과 차를 붙잡을 수도 있습니다.'] },
  { id: 'paths', v: 'sn-paths', t: '달리는 차와 차에 반사되는 경로', p: ['달리는 차를 단말로 고르면 기지국에서 차까지의 경로를 계속 다시 셈하고, 움직이는 차에서 튄 경로의 도플러도 구합니다.', '둘레의 차(금속)와 사람(몸)도 장면에 들어가므로 경로는 건물뿐 아니라 지나가는 차에 반사되어 꺾입니다. 반사, 회절, 투과, 산란을 빛깔로 나눠 그리고 전파 모형에서 하나씩 켜고 끕니다.'] },
  { id: 'chat', v: 'sn-chat', t: '말로 기지국 세우기', p: ['어댑터가 이어져 있으면 AI 도우미가 그 계산의 설정과 할 일도 부릅니다. "지금 가운데에서 높은 건물 위주로 안테나 8개를 세워 줘", "전파 지도도 그려 줘"라고 말하면 됩니다.', '어떤 말을 알아듣는지는 어댑터가 알려 주므로 landview는 그 계산을 몰라도 됩니다.'] },
];

// ── 쪽 ──
page('index.html', '', 'landview: 실제 동네를 실시간 3D로', '서대문구·마포구 41.7km²를 실제 자료로 짓고 사람과 차가 살아 움직이는 실시간 3D 화면. 그 위에 Sionna RT 같은 바깥 계산을 붙일 수 있습니다.', `
<main class="wrap">
<section class="hero">
<span class="label">landview-twin</span>
<h1 style="margin-top:18px">실제 동네를<br><span class="soft">실시간 3D로</span></h1>
<p class="sub">실제 지도와 건축물대장으로 지은 서대문구·마포구 위에서 사람과 차가 저마다의 하루를 삽니다. 그 위에 전파 계산 같은 바깥 계산을 붙여 결과를 도시 위에 그립니다.</p>
<div class="facts"><span><b>41.7km²</b> 서대문구·마포구</span><span>건물 <b>4만 8천여 채</b></span><span>브라우저의 <b>WebGPU</b></span></div>
<div class="cta"><a class="btn primary" href="landview.html">landview 둘러보기</a><a class="btn" href="sionna.html">landview-sionna</a></div>
<div class="frame"><div class="bar"><i></i><i></i><i></i><span>mapo3d.html</span></div>${vid('hero')}</div>
</section>

<section class="band">
<div class="head"><div><span class="label">저장소</span><h2>화면 하나, 계산은 여럿</h2><p class="lead">landview가 도시와 움직임을 내놓고, 어댑터가 그 위의 계산을 맡습니다.</p></div><a class="more" href="about.html">소개 문서 →</a></div>
<div class="cards">
<a class="card" href="landview.html"><span class="label">화면</span><h3>landview</h3><p>실제 동네를 멀리서 내려다보고, 걷고, 운전하는 실시간 3D 화면입니다.</p><ul><li>끊김 없는 화면 이동</li><li>사람마다 시나리오, 차로와 신호를 지키는 차</li><li>산책 코스, 카페, 1인칭 걷기·운전</li><li>Ollama로 말로 움직이는 AI 도우미</li></ul><span class="go">기능과 영상 →</span></a>
<a class="card" href="sionna.html"><span class="label teal">바깥 계산</span><h3>landview-sionna</h3><p>landview에 NVIDIA Sionna RT를 붙인 전파 계산 어댑터입니다.</p><ul><li>기지국과 전파 지도, 음영 지역, 셀 경계</li><li>걷는 사람·달리는 차를 따라가는 신호</li><li>차에 반사되는 경로</li><li>말로 기지국 세우기</li></ul><span class="go">기능과 영상 →</span></a>
</div>
</section>

<section class="band">
<span class="label ochre">짜임</span><h2>landview를 바탕으로 여러 계산을</h2>
<p class="lead">landview는 정해진 규격으로 세계와 움직임을 내놓고, 결과 레이어를 받아 그립니다. 시뮬레이터마다 어댑터 하나를 쓰면 같은 도시 위에 다른 계산을 올릴 수 있습니다.</p>
<div class="flow">
<div class="box"><b>landview</b><span>도시를 그리고 사람·차를 움직이는 화면</span></div>
<div class="arr"><span>세계: 장면 파일(glTF)<br>움직임: 보는 가운데, 사람·차</span><i>→</i><i>←</i><span>결과: 레이어 묶음(LVX)<br>조작: 판의 설정과 할 일</span></div>
<div class="box"><b>어댑터</b><span>Python, landview-ext 위에서 계산과 화면을 이음</span></div>
<div class="arr"><i>⇄</i></div>
<div class="box"><b>시뮬레이터</b><span>Sionna RT, 그리고 다른 계산</span></div>
</div>
</section>
</main>`);

page('landview.html', 'lv', 'landview: 기능', 'landview의 기능을 영상으로: 끊김 없는 화면 이동, 사람마다 시나리오, 차, 산책 코스, 카페, 1인칭 걷기·운전, AI 도우미', `
<main class="wrap">
<section class="page-head"><span class="label">landview</span><h1>실제 동네를 걷고, 달리고, 내려다봅니다</h1><p>모든 영상은 화면을 그대로 찍은 것입니다. (RTX 3090이 달린 리눅스 서버의 Chrome, 화질 '고급')</p></section>
${feats(LV)}
</main>`);

page('sionna.html', 'sn', 'landview-sionna: 기능', 'landview에 Sionna RT를 붙인 전파 계산 어댑터의 기능을 영상으로', `
<main class="wrap">
<section class="page-head"><span class="label teal">landview-sionna</span><h1>도시 위에서 전파를 셈합니다</h1><p>landview의 도시와 움직임을 NVIDIA <a href="https://github.com/NVlabs/sionna-rt">Sionna RT</a>에 넘겨 전파 지도와 경로를 셈하고, 그 결과를 같은 화면에 그립니다.</p></section>
${feats(SN)}
</main>`);

page('about.html', 'ab', 'landview: 소개 문서', 'landview와 landview-sionna가 무엇이고 어떻게 짜였는지', `
<main class="wrap"><article class="doc" style="margin:0 auto">
<span class="label">소개 문서</span>
<h1 style="margin-top:14px">landview는 무엇인가</h1>
<p class="desc">실제 동네의 자료로 지은, 그럴듯한 가상 도시입니다.</p>

<h2>무엇을 만드나</h2>
<p>landview는 서대문구·마포구 41.7km²를 실시간 3D로 그리는 화면입니다. 목표는 현실을 그대로 옮기는 것이 아니라 현실의 자료로 그럴듯한 도시를 짓는 것입니다. 자료에 있어도 어색하면 빼고, 없으면 동네에 흔한 것으로 채웁니다.</p>
<p>도시 위에서는 사람과 차가 움직입니다. 사람은 시간대에 맞는 하루의 계획을 갖고 걷고, 차는 차로와 신호를 지킵니다. 이 도시와 움직임을 다른 계산에 넘기고 결과를 받아 그리는 것이 landview의 다른 쓰임입니다.</p>

<h2>어떻게 짓나</h2>
<table>
<tr><th>단계</th><th>하는 일</th></tr>
<tr><td>자료</td><td>OpenStreetMap의 길·가게·이름, 브이월드의 건축물대장(층수·용도·구조·준공 연도), 공개 표고</td></tr>
<tr><td>길 먼저</td><td>지도의 길 선은 초안으로만 쓰고, 차로 단위의 길망과 교차로·횡단보도·신호를 규칙으로 다시 짠 뒤 건물을 그 바깥에 얹음</td></tr>
<tr><td>건물</td><td>밑둘레와 층수에서 층, 창의 칸, 지붕, 1층 가게와 간판을 규칙으로 지음</td></tr>
<tr><td>굽기</td><td>빌드 때 512m 타일 × 층으로 메시까지 구워 두고, 화면은 보는 자리 둘레만 읽고 버림</td></tr>
<tr><td>그리기</td><td>브라우저의 WebGPU(three.js). 그림자, 간접광, 반사, 날씨와 계절, 밤의 불빛</td></tr>
<tr><td>움직임</td><td>사람·차·열차를 워커에서 셈하고 화면은 받아 그리기만 함</td></tr>
</table>
<p>"지금 무엇이 어디에 있고, 가게가 열렸고, 누가 버스에 탔는가"는 정보를 다루는 한 곳에서만 답하고, 화면과 소리는 그 답을 그리고 들려주기만 합니다. 그래서 보이는 것끼리, 그리고 바깥 계산에 넘기는 것과 화면이 어긋나지 않습니다.</p>

<h2>바깥 계산 잇기</h2>
<p>landview는 바깥 계산과 WebSocket으로 이야기합니다.</p>
<ul>
<li>landview → 어댑터: 장면 파일(glTF, 메시 종류마다 갈래와 '무엇으로 지었나'), 움직임(보는 가운데, 사람·차의 자리와 빠르기)</li>
<li>어댑터 → landview: 결과 레이어(LVX: 면·선·점)와 판의 설정·이름·범례</li>
</ul>
<p>계산에 쓰는 재질 값과 표준 재질로의 매핑은 어댑터가 갖습니다. 시뮬레이터마다 재질 번호와 모형이 다르기 때문입니다. landview-sionna는 이 규격으로 NVIDIA Sionna RT를 붙인 첫 어댑터이고, 같은 규격으로 다른 시뮬레이터를 붙일 수 있습니다.</p>

<h2>돌리려면</h2>
<ul>
<li>WebGPU가 되는 브라우저(Chrome 등)와 그래픽 카드</li>
<li>AI 도우미는 그 컴퓨터의 <a href="https://ollama.com">Ollama</a>와 도구 호출을 아는 모델</li>
<li>landview-sionna는 Python과 Sionna RT를 돌릴 GPU(리눅스 NVIDIA, 맥 Metal)</li>
</ul>

<h2>저장소</h2>
<p>두 저장소 모두 지금은 비공개입니다. 함께 쓰거나 연구에 쓰고 싶으면 <a href="${ORG}">GitHub 조직</a>으로 연락해 주세요.</p>

<h2>자료와 라이선스</h2>
<ul>
<li>지도: © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors(<a href="https://opendatacommons.org/licenses/odbl/">ODbL</a>), <a href="https://www.vworld.kr">브이월드</a>(국토교통부 공간정보 오픈플랫폼)의 GIS건물통합정보·벡터지도</li>
<li>표고: <a href="https://registry.opendata.aws/terrain-tiles/">Mapzen Terrain Tiles</a>(AWS 공개 자료)</li>
<li>재질·모델·소리·곡: <a href="https://ambientcg.com">ambientCG</a>, <a href="https://polyhaven.com">Poly Haven</a>, <a href="https://bigsoundbank.com">BigSoundBank</a>, <a href="https://kenney.nl">Kenney</a>, <a href="https://opengameart.org">OpenGameArt</a>의 CC0 자산</li>
<li>간판 글씨체: SIL OFL 1.1 글씨체</li>
<li>대화 소리: 합성음(<a href="https://github.com/QwenLM/Qwen3-TTS">Qwen3-TTS</a>)</li>
<li>간판의 상호와 건물 이름은 지도 자료에 있는 것만 쓰고, 지어낸 것에는 실제 상표를 쓰지 않음</li>
</ul>
</article></main>`);
console.log('지음: index, landview, sionna, about');
