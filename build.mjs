// 소개 사이트를 지음: node build.mjs → index.html, landview.html, sionna.html, about.html(한국어는 뿌리, 다른 말은 <코드>/)
// 머리·꼬리는 한 곳에서, 쪽마다 몸만 다름. 영상은 media/<이름>.mp4와 첫 장 media/<이름>.jpg(모든 말이 같이 씀)
import { writeFileSync, existsSync, mkdirSync } from 'node:fs';

const ORG = 'https://github.com/landview-twin';
const LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 24V14l5-3v13zM14.5 24V9l4.5-2.6V24zM20.5 24v-9l4 2.3V24z" fill="currentColor"/></svg>';
const GH = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';

// 말: 한국어는 뿌리, 나머지는 <코드>/ 아래 같은 이름. 글은 i18n/<코드>.mjs(짜임은 ko.mjs와 같게)
const LANGS = [['ko', 'ko'], ['en', 'en'], ['de', 'de'], ['ja', 'ja'], ['zh', 'zh-Hans'], ['es', 'es']];
const TX = Object.fromEntries(await Promise.all(LANGS.map(async ([k]) => [k, (await import(`./i18n/${k}.mjs`)).default])));
const GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>';
const a = (href, text) => `<a href="${href}">${text}</a>`;
const dirOf = (k) => (k === 'ko' ? '' : k + '/');

/** 쪽 하나: 머리(말 고르기·테마)와 꼬리는 한 곳, 몸만 다름 */
const page = (k, file, on, title, desc, body) => {
  const T = TX[k], R = k === 'ko' ? '' : '../', hl = LANGS.find((l) => l[0] === k)[1];
  const alt = LANGS.map(([c, h]) => `<link rel="alternate" hreflang="${h}" href="${R}${dirOf(c)}${file}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${R}${file}">`;
  // 고른 말(landview:lang)이 있으면 그쪽으로, 고른 적 없으면 뿌리(한국어) 쪽에서만 브라우저 말을 따름(없는 말이면 영어)
  const go = `(function(){var L='${k}',S=${JSON.stringify(LANGS.map((l) => l[0]))};try{var s=localStorage.getItem('landview:lang');if(!s&&L==='ko'){var n=navigator.languages||[navigator.language||''];for(var i=0;i<n.length&&!s;i++){var c=String(n[i]).toLowerCase().split('-')[0];if(S.indexOf(c)>=0)s=c}if(!s&&!/^ko/i.test(n[0]||''))s='en'}if(s&&s!==L&&S.indexOf(s)>=0)location.replace('${R}'+(s==='ko'?'':s+'/')+'${file}'+location.hash)}catch(e){}})();`;
  const nav = [['landview.html', T.nav.lv, 'lv'], ['sionna.html', T.nav.sn, 'sn'], ['about.html', T.nav.ab, 'ab']];
  const picker = `<details class="lp"><summary aria-label="${T.langLabel}" title="${T.langLabel}">${GLOBE}<span>${T.name}</span></summary><div class="lpm">${LANGS.map(([c]) => `<a href="${R}${dirOf(c)}${file}" data-l="${c}"${c === k ? ' class="on"' : ''}>${TX[c].name}</a>`).join('')}</div></details>`;
  const html = `<!doctype html>
<html lang="${hl}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${R}media/hero.jpg">
${alt}
<link rel="stylesheet" href="${R}assets/site.css"><link rel="stylesheet" href="${R}assets/intro.css">
<script>${go}try{const t=localStorage.getItem('landview:theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}</script></head><body>
<header class="nav"><div class="wrap"><a class="brand" href="index.html">${LOGO}landview</a><nav class="links">${nav.map(([h, t, n]) => `<a href="${h}"${on === n ? ' class="on"' : ''}>${t}</a>`).join('')}</nav>
<div class="end">${picker}<button id="theme" class="iconbtn" aria-label="${T.theme.label}" data-label="${T.theme.label}" data-hint="${T.theme.hint}" data-names="${T.theme.names.join('|')}"></button><a class="btn sm" href="${ORG}">${GH}GitHub</a></div></div></header>
${body}
<footer><div class="wrap"><span>${T.foot(a('https://www.openstreetmap.org/copyright', 'OpenStreetMap'), a('https://www.vworld.kr', T.vworld))}</span><span class="fl"><a href="about.html">${T.nav.ab}</a><a href="${ORG}">${T.footOrg}</a></span></div></footer>
<script src="${R}assets/intro.js"></script></body></html>
`;
  if (k !== 'ko') mkdirSync(k, { recursive: true });
  writeFileSync(dirOf(k) + file, html);
};

/** 영상 하나: 화면에 들 때만 재생(muted loop). 모든 말이 같은 파일을 씀 */
const vid = (R, name) => {
  if (!existsSync(`media/${name}.mp4`)) console.warn('영상 없음:', name);
  return `<video muted loop playsinline preload="none" poster="${R}media/${name}.jpg" data-src="${R}media/${name}.mp4"></video>`;
};
const feats = (R, ids, T) => ids.map((f, i) => `<section class="feat${i % 2 ? ' flip' : ''}" id="${f.id}"><div class="vid">${vid(R, f.v)}</div><div><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${T[i].t}</h3>${T[i].p.map((p) => `<p>${p}</p>`).join('')}</div></section>`).join('\n');

// ── 기능: 자리와 영상(글은 말 파일의 LV·SN에 같은 차례로) ──
const LV = ['move', 'people', 'cars', 'course', 'cafe', 'walk', 'drive', 'agent'].map((id) => ({ id, v: 'lv-' + id }));
const SN = ['map', 'ue', 'paths', 'chat'].map((id) => ({ id, v: 'sn-' + id }));
/** 함께하는 곳의 로고(첫 화면과 sionna 쪽 머리). 6G 로고는 글자가 흰색이라 밝은 테마에는 글자만 진하게 바꾼 판 */
const YONSEI = { ko: '연세대학교', ja: '延世大学校', zh: '延世大学' };
const logos = (R, k) => `<div class="logos"><img src="${R}assets/logo/yonsei.png" alt="${YONSEI[k] || 'Yonsei University'}" width="72" height="72">`
  + ['light', 'dark'].map((t) => `<img class="lg-${t}" src="${R}assets/logo/6g-${t}.png" alt="6G·Cloud R&amp;E Open Hub" width="207" height="72">`).join('') + '</div>';
const LINKS = (T) => ({
  org: ORG, osm: a('https://www.openstreetmap.org/copyright', 'OpenStreetMap'), odbl: a('https://opendatacommons.org/licenses/odbl/', 'ODbL'),
  vworld: a('https://www.vworld.kr', T.vworld), terrain: a('https://registry.opendata.aws/terrain-tiles/', 'Mapzen Terrain Tiles'),
  cc0: ['https://ambientcg.com|ambientCG', 'https://polyhaven.com|Poly Haven', 'https://bigsoundbank.com|BigSoundBank', 'https://kenney.nl|Kenney', 'https://opengameart.org|OpenGameArt'].map((x) => a(...x.split('|'))).join(', '),
  qwen: a('https://github.com/QwenLM/Qwen3-TTS', 'Qwen3-TTS'), ollama: a('https://ollama.com', 'Ollama'),
});
for (const [k, T] of Object.entries(TX)) {
  if (T.LV.length !== LV.length || T.SN.length !== SN.length) throw new Error(`${k}: 기능 글의 수가 다름`);
}

// ── 쪽 ──
for (const [k] of LANGS) {
  const T = TX[k], I = T.index, F = I.flow, R = k === 'ko' ? '' : '../';
  const note = T.uiNote ? ` ${T.uiNote}` : '';
  page(k, 'index.html', '', I.title, I.desc, `
<main class="wrap">
<section class="hero">
${logos(R, k)}
<span class="label">landview-twin</span>
<h1 style="margin-top:18px">${I.h1[0]}<br><span class="soft">${I.h1[1]}</span></h1>
<p class="sub">${I.sub}</p>
<div class="facts">${I.facts.map((f) => `<span>${f}</span>`).join('')}</div>
<div class="cta"><a class="btn primary" href="landview.html">${I.cta[0]}</a><a class="btn" href="sionna.html">${I.cta[1]}</a></div>
<div class="frame"><div class="bar"><i></i><i></i><i></i><span>mapo3d.html</span></div>${vid(R, 'hero')}</div>
</section>

<section class="band">
<div class="head"><div><span class="label">${I.repos.label}</span><h2>${I.repos.h}</h2><p class="lead">${I.repos.lead}</p></div><a class="more" href="about.html">${I.repos.more}</a></div>
<div class="cards">
${[['landview.html', 'landview', ''], ['sionna.html', 'landview-sionna', ' teal']].map(([h, n, c], i) => `<a class="card" href="${h}"><span class="label${c}">${I.cards[i].label}</span><h3>${n}</h3><p>${I.cards[i].p}</p><ul>${I.cards[i].li.map((x) => `<li>${x}</li>`).join('')}</ul><span class="go">${I.go}</span></a>`).join('\n')}
</div>
</section>

<section class="band">
<span class="label ochre">${F.label}</span><h2>${F.h}</h2>
<p class="lead">${F.lead}</p>
<div class="flow">
<div class="box"><b>landview</b><span>${F.lv}</span></div>
<div class="arr"><span>${F.out}</span><i>→</i><i>←</i><span>${F.back}</span></div>
<div class="box"><b>${F.ad[0]}</b><span>${F.ad[1]}</span></div>
<div class="arr"><i>⇄</i></div>
<div class="box"><b>${F.sim[0]}</b><span>${F.sim[1]}</span></div>
</div>
</section>
</main>`);

  page(k, 'landview.html', 'lv', T.lv.title, T.lv.desc, `
<main class="wrap">
<section class="page-head"><span class="label">landview</span><h1>${T.lv.h1}</h1><p>${T.lv.sub}${note}</p></section>
${feats(R, LV, T.LV)}
</main>`);

  page(k, 'sionna.html', 'sn', T.sn.title, T.sn.desc, `
<main class="wrap">
<section class="page-head">${logos(R, k)}<span class="label teal">landview-sionna</span><h1>${T.sn.h1}</h1><p>${T.sn.sub(a('https://github.com/NVlabs/sionna-rt', 'Sionna RT'))}${note}</p></section>
${feats(R, SN, T.SN)}
</main>`);

  const A = T.about;
  page(k, 'about.html', 'ab', A.title, A.desc, `
<main class="wrap"><article class="doc" style="margin:0 auto">
<span class="label">${A.label}</span>
<h1 style="margin-top:14px">${A.h1}</h1>
<p class="desc">${A.lead}</p>
${A.body(LINKS(T))}
</article></main>`);
}
console.log('지음:', LANGS.map((l) => l[0]).join(' '), '× index, landview, sionna, about');
