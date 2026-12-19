'use strict';

const $ = selector => document.querySelector(selector);
const root = 'https://github.com/YTlaw80/';
const paths = {
  github: '<path fill="currentColor" stroke="none" d="M12 .8a11.5 11.5 0 0 0-3.64 22.41c.57.1.78-.25.78-.55v-2.15c-3.2.69-3.87-1.35-3.87-1.35-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.16.09 1.77 1.2 1.77 1.2 1.02 1.76 2.7 1.25 3.35.96.1-.74.4-1.24.73-1.53-2.55-.29-5.23-1.27-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05a4.43 4.43 0 0 1 1.18 3.09c0 4.42-2.68 5.39-5.24 5.67.42.36.78 1.06.78 2.14v3.12c0 .3.2.66.79.55A11.5 11.5 0 0 0 12 .8Z"/>',
  globe: '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>',
  external: '<path d="M5 19 19 5M6 5h13v13"/>',
  chat: '<path d="M21 11.5a9 9 0 0 1-13 8.1L3 21l1.4-5A9 9 0 1 1 21 11.5Z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/>',
  down: '<path d="M12 4v16m-6-6 6 6 6-6"/>',
  book: '<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4"/>',
  game: '<path d="M8 6h8q4 0 5 5l1 5q0 5-4 2l-3-3H9l-3 3q-4 3-4-2l1-5q1-5 5-5ZM6 11h4m-2-2v4m8-3h.1m2 2h.1"/>',
  help: '<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 5 2.3c-1.4 1-2 1.2-2 2.7m0 3h.01"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  expand: '<path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/>',
  left: '<path d="m15 5-7 7 7 7"/>',
  right: '<path d="m9 5 7 7-7 7"/>'
};
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24">${paths[name]}</svg>`;
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));

const mods = [
  {
    repo:'KoreanPatch', name:'Korean Patch', group:'lang', version:'v1.2.0', file:'ytlaw80.korean_patch.geode',
    example:['한글로 바뀐 제작 메뉴', 'Creator menu in Korean'],
    summary:['게임과 주요 모드를 한국어로 바꿔요. Korean Text API가 필요해요.', 'Translate the game and popular mods into Korean. Requires Korean Text API.'],
    notes:[
      ['설정, 계정, 친구, 레벨 검색과 아이콘 획득 조건을 한국어로 볼 수 있어요. 에디터에서는 트리거 이름을 유지하고 옵션과 도움말을 번역해요.', 'Read settings, account screens, level search and icon requirements in Korean. Trigger controls and help are translated while trigger names stay in English.'],
      ['Geode, Globed, VERSUS, QOL Mod, Multi Profile, Release Radar를 지원해요. Eclipse와 Mega Hack은 별도 설정이 필요해요. 번역 범위는 모드 버전에 따라 달라요.', 'Includes support for Geode, Globed, VERSUS, QOL Mod, Multi Profile and Release Radar. Eclipse and Mega Hack require extra setup. Coverage varies by version.'],
      ['bpforest님의 GDKP 2.207 그래픽이 포함돼요. 기존 GDKP 텍스처 팩을 함께 쓰면 글자가 겹칠 수 있어요.', 'Includes GDKP 2.207 artwork by bpforest. Disable the old GDKP texture pack to avoid overlapping labels.']
    ]
  },
  {
    repo:'KoreanText', name:'Korean Text API', group:'lang', version:'v1.0.1', file:'ytlaw80.korean_text.geode',
    example:['한글 글꼴 미리보기와 선택', 'Compare and choose Korean fonts'],
    summary:['한글 표시와 입력을 지원하고 원하는 글꼴을 직접 선택할 수 있어요.', 'Display and type Korean in supported mods using your favorite font.'],
    notes:[
      ['Korean Patch에 필요한 모드예요. 이 API만 설치하면 지원 모드에서 한글을 표시하고 입력할 수 있지만, 게임 메뉴는 번역되지 않아요.', 'Required by Korean Patch. The API provides Hangul rendering and input for compatible mods. Install the patch as well to translate the game.'],
      ['Geode → Korean Text API → 설정 → Korean Font → Choose에서 미리 보고 Use → Apply로 저장하세요. Import에서 최대 64MB의 TTF·OTF 파일도 가져올 수 있어요.', 'Go to Geode → Korean Text API → Settings → Korean Font → Choose. Preview a font and select Use → Apply. Import accepts TTF and OTF files up to 64 MB.'],
      ['Windows에서 Multi Profile에 한글 이름을 입력하려면 IME Input도 활성화하세요. Mac에서는 IME 버튼을, 모바일에서는 기기 키보드를 사용하세요.', 'For Korean profile names on Windows, enable IME Input as well. Use the IME button on Mac or the device keyboard on mobile.']
    ]
  },
  {
    repo:'MultiProfile', name:'Multi Profile', group:'tools', version:'v1.0.1', file:'ytlaw80.multi_profile.geode',
    example:['프로필별 진행도 확인과 전환', 'Compare progress and switch profiles'],
    summary:['한 기기에서 계정과 진행도, 제작 레벨을 프로필별로 관리해요.', 'Keep separate accounts, progress and created levels on one device.'],
    notes:[
      ['먼저 세이브 폴더를 백업하세요. 설정 → 계정 → 더 보기 → Multi Profiles에서 프로필을 만들고 Select → Restart로 전환하세요.', 'Back up your saves first. Go to Settings → Account → More → Multi Profiles. Create a profile, then choose Select → Restart to switch.'],
      ['새 프로필은 빈 세이브로 시작해요. 처음 실행할 때 Main의 모드 설정과 사용자 리소스를 한 번 복사해요. 설치한 모드와 활성화 여부는 공유해요.', 'New profiles start with fresh saves and copy mod settings and resources from Main once. Installed mods and their enabled status are shared.'],
      ['휴지통에서 삭제한 프로필을 복원할 수 있어요. 로그인이나 클라우드 동기화 전에는 현재 프로필의 Playing 표시를 확인하세요.', 'Restore deleted profiles from Trash. Check the Playing badge before logging in or syncing cloud saves.']
    ]
  },
  {
    repo:'ReleaseRadar', name:'Release Radar', group:'tools', version:null, file:'ytlaw80.release_radar.geode',
    example:['모드별 버전과 업데이트 상태', 'Installed versions and update status'],
    summary:['GitHub와 GitLab에서 내 게임 환경에 맞는 모드 업데이트를 찾아요.', 'Find compatible mod updates from GitHub and GitLab releases.'],
    notes:[
      ['Geode 모드 목록의 RR 버튼에서 설치한 모드의 공개 소스 주소를 확인해요. 게임 버전, Geode 버전과 플랫폼에 맞는 업데이트를 보여 줘요.', 'Use RR in the Geode mod list to check installed mods with public source links. Results are filtered by game version, Geode version and platform.'],
      ['시작할 때 자동으로 조회하며 결과를 12시간 보관해요. Check on startup을 끄면 직접 확인할 때만 조회해요.', 'Startup checks are cached for 12 hours. Turn off Check on startup for manual checks only.'],
      ['설치 전 Update에서 배포자와 버전을 확인하세요. Install을 누른 경우에만 설치하며, 재시작 후 적용돼요. 이전 모드 파일은 백업하지만 게임 세이브는 따로 백업해야 해요.', 'Review the publisher and version under Update. Installation requires confirmation and a restart. The old package is backed up, but game saves are separate.']
    ]
  }
];

let lang = 'ko';
try { if (localStorage.getItem('language') === 'en') lang = 'en'; } catch {}
let filter = 'all';
const requestedLanguage = new URLSearchParams(location.search).get('lang');
if (requestedLanguage === 'en' || requestedLanguage === 'ko') lang = requestedLanguage;
const t = pair => pair[lang === 'ko' ? 0 : 1];
const copyDiscord = $('#copy-discord');
let copyTimer;
copyDiscord.hidden = false;
copyDiscord.addEventListener('click', async () => {
  const name = $('#discord-name');
  const status = copyDiscord.querySelector('[aria-live]');
  try {
    await navigator.clipboard.writeText(name.textContent);
    status.textContent = t(['복사됨', 'Copied']);
  } catch {
    window.getSelection()?.selectAllChildren(name);
    status.textContent = t(['직접 복사해 주세요', 'Copy manually']);
  }
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => { status.textContent = status.dataset[lang]; }, 2500);
});
const ext = (path, text, cls='') => `<a class="${cls}" href="${root}${path}" target="_blank" rel="noopener">${text}${icon('external')}</a>`;
const download = mod => mod.version
  ? `<a class="get" href="${root}${mod.repo}/releases/latest/download/${mod.file}" aria-label="${mod.name} ${t(['다운로드','download'])}">${icon('download')}${t(['다운로드','Download'])}</a>`
  : ext(mod.repo, t(['GitHub에서 보기','View on GitHub']), 'get source');
const badge = mod => `<span class="version">${mod.version || t(['출시 준비 중','Coming soon'])}</span>`;
const logo = mod => `<img src="assets/${mod.repo}.png" width="68" height="68" alt="">`;
function cards() {
  const shown = mods.filter(mod => filter === 'all' || mod.group === filter);
  $('.count').textContent = shown.length;
  $('#cards').innerHTML = shown.map(mod => `
    <article data-repo="${mod.repo}">
      <div class="cardtop">${logo(mod)}${badge(mod)}</div>
      <h3><button data-open="${mod.repo}" aria-haspopup="dialog">${mod.name}${icon('right')}</button></h3>
      <p>${t(mod.summary)}</p>
      ${download(mod)}
    </article>`).join('');
  document.querySelectorAll('[data-filter]').forEach(el => el.setAttribute('aria-pressed', String(filter === el.dataset.filter)));
}
const examples = $('#examples');
const viewer = $('#viewer');
const zoom = $('#zoom');
const screenshot = mod => `assets/examples/${mod.repo}.webp`;
const enlarge = mod => mod.name + ' · ' + t(['스크린샷 크게 보기', 'Enlarge screenshot']);
let current = 0;

function showExample(index) {
  current = (index + mods.length) % mods.length;
  const mod = mods[current];
  const preview = examples.querySelector('.preview');
  preview.dataset.zoom = mod.repo;
  preview.ariaLabel = enlarge(mod);
  examples.querySelector('.position').textContent = `${current+1} / ${mods.length}`;
  for (const container of [examples, viewer]) {
    const img = container.querySelector('.preview img, #zoom img');
    img.alt = mod.name + ' · ' + t(mod.example);
    img.src = screenshot(mod);
    container.querySelector('.caption').innerHTML = `${logo(mod)}<div><strong>${mod.name}</strong><span>${t(mod.example)}</span></div>`;
  }
  setZoom(false);
}

function setZoom(expanded) {
  zoom.classList.toggle('expanded', expanded);
  zoom.title = zoom.ariaLabel = expanded ? t(['화면에 맞추기','Fit to screen']) : t(['원본 크기로 보기','View full size']);
  const pan = zoom.parentElement;
  pan.scrollTo((pan.scrollWidth - pan.clientWidth) / 2, (pan.scrollHeight - pan.clientHeight) / 2);
}
zoom.addEventListener('click', () => setZoom(!zoom.classList.contains('expanded')));

for (const container of [examples, viewer]) {
  container.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    if (container === viewer && zoom.classList.contains('expanded')) return;
    e.preventDefault();
    showExample(current + (e.key === 'ArrowLeft' ? -1 : 1));
  });
  let start;
  container.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
    if (container === viewer && zoom.classList.contains('expanded')) start = null;
  }, {passive:true});
  container.addEventListener('touchend', e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(40, 2 * Math.abs(dy))) {
      if (e.cancelable) e.preventDefault();
      showExample(current + (dx < 0 ? 1 : -1));
    }
  });
}

function showMod(mod) {
  const dialog = $('#mod-dialog');
  $('#detail').innerHTML = `
    <button autofocus class="close" aria-label="${t(['닫기','Close'])}">${icon('close')}</button>
    <div class="modname">${logo(mod)}<div>${badge(mod)}<h2 id="modal-title">${mod.name}</h2></div></div>
    <button class="preview" data-zoom="${mod.repo}" aria-haspopup="dialog" aria-label="${enlarge(mod)}">
      <img width="1920" height="1080" src="${screenshot(mod)}" alt="${t(mod.example)}">
      <span>${icon('expand')}</span>
    </button>
    ${mod === mods[0] ? `<div class="required">${t(['필수 모드','Required'])} · ${ext('KoreanText/releases/latest','Korean Text API')}</div>` : ''}
    ${mod.notes.map(pair => `<p>${t(pair)}</p>`).join('')}
    <div class="actions">${download(mod)}${mod.version ? ext(mod.repo+'/releases',t(['릴리스','Releases'])) : ''}${ext(mod.repo+'#readme',t(['사용 설명서','README']))}</div>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function render() {
  document.documentElement.lang = lang;
  $('#agate-link').href = lang === 'en' ? 'https://agate.ytlaw80.com/en' : 'https://agate.ytlaw80.com/';
  document.querySelectorAll('[data-ko]').forEach(el => el.textContent = el.dataset[lang]);
  $('#lang').textContent = t(['EN','KO']);
  $('#locale').title = t(['Switch to English','한국어로 전환']);
  $('.filters').ariaLabel = t(['모드 필터','Filter mods']);
  examples.ariaLabel = t(['모드 사용 예시','Mod screenshots']);
  viewer.querySelector('.close').ariaLabel = t(['닫기','Close']);
  document.querySelectorAll('[data-step]').forEach(el => {
    el.ariaLabel = el.dataset.step === '1' ? t(['다음 예시','Next screenshot']) : t(['이전 예시','Previous screenshot']);
  });
  showExample(current);
  cards();
  const steps = [
    [['Geode 준비하기','Set up Geode'],t(['게임에 Geode를 설치하세요. 이 모드들은 GD 2.2091과 Geode 6.1.0을 기준으로 만들었어요.', 'Install Geode for Geometry Dash. These mods target GD 2.2091 and Geode 6.1.0.']), '<a href="https://geode-sdk.org/" target="_blank" rel="noopener">Geode '+icon('external')+'</a>'],
    [['모드 내려받기','Download a mod'],t(['원하는 .geode 파일을 받으세요. Korean Patch에는 Korean Text API도 필요해요.', 'Download the .geode file. Korean Patch requires Korean Text API as well.']), '<button data-open="KoreanText">Korean Text API '+icon('right')+'</button>'],
    [['모드 가져오기','Import a mod'],t(['Geode 모드 목록 왼쪽 아래의 <strong>톱니바퀴</strong>를 누르고 <strong>Install From File</strong>을 선택하세요. 처음 안내가 뜨면 <strong>OK</strong>를 누른 뒤 <strong>Install From File</strong>을 다시 누르세요.','In the Geode mod list, click the <strong>gear</strong> at the bottom left, then <strong>Install From File</strong>. If a warning appears the first time, click <strong>OK</strong>, then select <strong>Install From File</strong> again.']), ''],
    [['파일 선택 후 재시작','Select files and restart'],t(['내려받은 .geode 파일을 선택하세요. 여러 개라면 하나씩 가져오세요. 설치가 끝나면 게임을 재시작하고 모드 목록에서 활성화 상태를 확인하세요.', 'Select the downloaded .geode file. Repeat for each mod, then restart the game and check that the mods are enabled in Geode.']), '']
  ];
  $('#steps').innerHTML = steps.map(([title,body,link],i)=>`<li><b>0${i+1}</b><h3>${t(title)}</h3><p>${body}</p>${link}</li>`).join('');
  const faq = [
    [['어떤 기기에서 사용할 수 있나요?', 'Which platforms are supported?'],['Windows x64, Apple Silicon Mac(macOS 14 이상), iOS arm64, Android 32·64비트용 빌드를 제공해요. 일부 글꼴 연동 기능은 플랫폼마다 달라요.', 'Builds target Windows x64, Apple silicon Macs (macOS 14+), iOS arm64 and 32/64-bit Android. Font integrations vary by platform.']],
    [['한글 패치를 설치했는데 글자가 깨져요.', 'Why is Korean text missing or garbled?'],['Korean Text API가 켜져 있는지 확인하고 Korean Font → Choose에서 한글이 보이는 글꼴을 선택하세요. Use → Apply를 누른 뒤 해당 화면을 다시 여세요.', 'Enable Korean Text API and select a font that shows Hangul under Korean Font → Choose. Select Use → Apply, then reopen the affected screen.']],
    [['프로필을 바꾸면 세이브도 바뀌나요?', 'Does switching profiles change my save?'],['네. 진행도와 제작 레벨이 분리돼요. 전환은 게임을 다시 시작할 때 적용돼요. 클라우드 저장이나 불러오기 전에 Playing 표시를 확인하세요.', 'Yes. Each profile has its own progress and created levels. Restart to switch and check the Playing badge before using cloud saves.']],
    [['오류나 번역 누락은 어디에 알려야 하나요?', 'Where can I report an issue?'],['아래에서 해당 모드를 선택해 GitHub Issues에 기기, 게임과 모드 버전, 재현 방법을 남겨 주세요.', 'Choose a project below and include your platform, game and mod versions, and steps to reproduce the issue.']]
  ];
  $('#questions').innerHTML = faq.map(([q,a],i)=>`<details><summary>${t(q)}${icon('plus')}</summary><p>${t(a)}</p>${i===faq.length-1 ? '<div class="issues">'+mods.map(m=>ext(m.repo+'/issues',m.name)).join('')+'</div>' : ''}</details>`).join('');
}
document.addEventListener('click', e => {
  const button = e.target.closest('button');
  if (button?.dataset.step) showExample(current + Number(button.dataset.step));
  if (button?.dataset.zoom) {
    showExample(mods.findIndex(m => m.repo === button.dataset.zoom));
    viewer.showModal();
  }
  if (button?.dataset.filter) { filter = button.dataset.filter; cards(); }
  if (button?.dataset.open) showMod(mods.find(m=>m.repo===button.dataset.open));
  if (button?.id === 'locale') {
    lang = lang === 'ko' ? 'en' : 'ko';
    try { localStorage.setItem('language',lang); } catch {}
    render();
  }
  if (button?.classList.contains('close')) button.closest('dialog').close();
  if (e.target.matches('dialog')) e.target.close();
});
render();

// Only version numbers come from GitHub. Download destinations always use
// the project and package names defined above. Keep the static catalog offline.
async function checkRelease(mod) {
  try {
    const endpoint = 'https://api.github.com/repos/YTlaw80/' + mod.repo + '/releases' +
      (mod.version ? '/latest' : '?per_page=10');
    const response = await fetch(endpoint, {credentials:'omit', referrerPolicy:'no-referrer'});
    if (!response.ok) return;
    const data = await response.json();
    const release = Array.isArray(data) ? data.find(item => !item.prerelease && !item.draft) : data;
    if (!release?.assets.some(asset => asset.name === mod.file && asset.state === 'uploaded')) return;
    const match = [release.tag_name,release.name].join(' ').match(/(?:^|\s)v?(\d+\.\d+\.\d+)(?:\s|$)/);
    if (!match || 'v'+match[1] === mod.version) return;
    const published = !mod.version;
    mod.version = 'v'+match[1];
    const panel = document.querySelector('article[data-repo="'+mod.repo+'"]');
    const targets = [panel];
    if ($('#modal-title')?.textContent === mod.name) targets.push($('#detail'));
    for (const target of targets) {
      if (!target) continue;
      target.querySelector('.version').textContent = mod.version;
      if (published) target.querySelector('.get').outerHTML = download(mod);
    }
  } catch {
    // GitHub can be unreachable or rate limited. The bundled links still work.
  }
}
mods.forEach(checkRelease);
