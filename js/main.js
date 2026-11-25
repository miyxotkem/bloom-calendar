document.documentElement.classList.add('js');

// Strings built in JS, per language. Static text lives in index.html (Vietnamese) with data-en (English).
const T = {
  vi: {
    months: ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'],
    dow: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
    seeds: ['hoa cúc lá nhám', 'hoa sao nhái', 'hoa dừa cạn', 'rau mầm cải ngọt', 'cỏ xạ hương', 'cải thìa', 'kinh giới', 'tía tô', 'rau dền', 'cải cúc', 'hoa mười giờ', 'hoa cúc vạn thọ lùn'],
    seedline: s => `Trang này chứa hạt ${s}`,
    hint: ['Nhấn vào cuốn lịch để mở', 'Nhấn để lật sang tháng sau', 'Nhấn lần nữa để gấp lịch'],
    stages: [
      ['Tái chế', 'Giấy cũ được thu gom và xử lý thành bột giấy tái chế.'],
      ['Sáng tạo', 'Giấy tái chế được kết hợp với hạt giống để tạo nên những trang lịch độc đáo.'],
      ['Gieo trồng', 'Khi dùng xong, xé trang lịch thành những mảnh nhỏ, làm ẩm và gieo trồng theo hướng dẫn cho từng loại hạt.'],
      ['Sinh trưởng', 'Hạt giống nảy mầm và lớn lên thành cây xanh, bắt đầu một vòng đời hoàn toàn mới.']
    ],
    other: ['EN', 'Switch to English', 'en']
  },
  en: {
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    dow: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    seeds: ['zinnia', 'cosmos', 'periwinkle', 'sweet mustard microgreen', 'thyme', 'bok choy', 'Vietnamese balm', 'perilla', 'amaranth', 'crown daisy', 'moss rose', 'dwarf marigold'],
    seedline: s => `This page holds ${s} seeds`,
    hint: ['Tap the calendar to open it', 'Tap to turn to the next month', 'Tap again to close it'],
    stages: [
      ['Recycle', 'Old paper is collected and processed into recycled paper pulp.'],
      ['Create', 'Recycled paper is combined with seeds to make one-of-a-kind calendar pages.'],
      ['Plant', 'Once a page is used, tear it into small pieces, moisten it and plant it following the guide for its seed type.'],
      ['Grow', 'The seeds sprout and grow into green plants, starting a brand-new life cycle.']
    ],
    other: ['VI', 'Chuyển sang tiếng Việt', 'vi']
  }
};
const STAGE_ICONS = ['i-recycle', 'i-paper', 'i-plant', 'i-tree'];
let lang = 'vi', stageIdx = 0, turned = 0;

// Calendar: 12 month pages (real 2027 dates, week starts Monday). Jan–Nov flip; December stays under the sprout.
const cal = document.getElementById('cal'), hint = document.getElementById('hint');
const cover = cal.querySelector('.cover');
for (let m = 10; m >= 0; m--) {
  const p = document.createElement('div');
  p.className = 'page flip';
  p.dataset.month = m;
  cal.insertBefore(p, cover);
}
const flips = [...cal.querySelectorAll('.page.flip')].reverse(); // cover first, then Jan..Nov
function renderPages() {
  const t = T[lang];
  cal.querySelectorAll('.page[data-month]').forEach(p => {
    const m = +p.dataset.month;
    const offset = (new Date(2027, m, 1).getDay() + 6) % 7;
    const total = new Date(2027, m + 1, 0).getDate();
    let cells = t.dow.map((d, i) => `<span class="dow${i === 6 ? ' sun' : ''}">${d}</span>`).join('');
    cells += '<span></span>'.repeat(offset);
    for (let d = 1; d <= total; d++) cells += `<span${(offset + d) % 7 === 0 ? ' class="sun"' : ''}>${d}</span>`;
    p.innerHTML = `<div class="month"><b>${t.months[m]}</b><span>2027</span></div><div class="days">${cells}</div>
      <div class="seedline"><svg class="icon"><use href="#i-sprout"/></svg>${t.seedline(t.seeds[m])}</div>`;
  });
}
function renderHint() {
  hint.textContent = T[lang].hint[turned === 0 ? 0 : turned < flips.length ? 1 : 2];
}
function turnPage() {
  if (turned < flips.length) flips[turned++].classList.add('turned');
  else { flips.forEach(p => p.classList.remove('turned')); turned = 0; }
  cal.classList.toggle('done', turned === flips.length);
  cal.setAttribute('aria-pressed', turned > 0);
  renderHint();
}
cal.addEventListener('click', turnPage);
cal.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); turnPage(); } });

// Life cycle
const stage = document.getElementById('stage');
function renderStage() {
  const [title, text] = T[lang].stages[stageIdx];
  document.getElementById('stageNum').textContent = '0' + (stageIdx + 1);
  document.getElementById('stageTitle').textContent = title;
  document.getElementById('stageText').textContent = text;
  document.querySelector('#stageIcon use').setAttribute('href', '#' + STAGE_ICONS[stageIdx]);
}
document.querySelectorAll('.node').forEach(btn => btn.addEventListener('click', () => {
  stageIdx = +btn.dataset.i;
  document.querySelectorAll('.node').forEach(b => b.setAttribute('aria-pressed', b === btn));
  renderStage();
  stage.classList.remove('swap'); void stage.offsetWidth; stage.classList.add('swap');
}));

// Language toggle (Vietnamese by default; choice remembered per browser)
const langBtn = document.getElementById('langBtn');
function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  document.querySelectorAll('[data-en]').forEach(el => {
    if (el.dataset.vi === undefined) el.dataset.vi = el.innerHTML;
    el.innerHTML = l === 'en' ? el.dataset.en : el.dataset.vi;
  });
  document.querySelectorAll('[data-en-label]').forEach(el => {
    if (el.dataset.viLabel === undefined) el.dataset.viLabel = el.getAttribute('aria-label');
    el.setAttribute('aria-label', l === 'en' ? el.dataset.enLabel : el.dataset.viLabel);
  });
  document.querySelectorAll('[data-en-alt]').forEach(el => {
    if (el.dataset.viAlt === undefined) el.dataset.viAlt = el.alt;
    el.alt = l === 'en' ? el.dataset.enAlt : el.dataset.viAlt;
  });
  const [label, aria, code] = T[l].other;
  langBtn.textContent = label;
  langBtn.setAttribute('aria-label', aria);
  langBtn.lang = code;
  renderPages(); renderHint(); renderStage();
  try { localStorage.setItem('lang', l); } catch {}
}
langBtn.addEventListener('click', () => setLang(lang === 'vi' ? 'en' : 'vi'));
let saved = null;
try { saved = localStorage.getItem('lang'); } catch {}
setLang(saved === 'en' ? 'en' : 'vi');

// Scroll reveal: only elements below the first screen start faded
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove('pending'); io.unobserve(e.target); }
  }), { threshold: .15 });
  document.querySelectorAll('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('pending'); io.observe(el); }
  });
}

// Growing plant + back to top
const stem = document.getElementById('stem'), len = stem.getTotalLength();
stem.style.strokeDasharray = len;
const grower = document.querySelector('.grower'), footer = document.querySelector('footer');
const parts = document.querySelectorAll('.grower [data-at]'), toTop = document.getElementById('toTop');
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = max > 0 ? Math.min(1, scrollY / max) : 0;
  stem.style.strokeDashoffset = len * (1 - Math.max(.04, p));
  parts.forEach(el => el.classList.toggle('on', p >= +el.dataset.at));
  grower.classList.toggle('on-dark', footer.getBoundingClientRect().top < grower.getBoundingClientRect().top + 120); // footer is forest green, same as the stem
  toTop.classList.toggle('show', scrollY > innerHeight * .8);
}
addEventListener('scroll', onScroll, { passive: true });
// Anchor jumps clear the sticky header, whose height changes when the menu wraps to its own row
const header = document.querySelector('header');
function fitHeader() {
  document.documentElement.style.scrollPaddingTop = header.offsetHeight + 'px';
  document.documentElement.style.setProperty('--hdr', header.offsetHeight + 'px'); // desktop sections fill the screen below it
}
addEventListener('resize', fitHeader);
fitHeader();
onScroll();

// Menu tabs: jump straight to the section inside a view transition, so the change reads as one slide instead of a long scroll.
// Browsers without view transitions, and reduced motion, keep the normal anchor scroll.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
function goTo(target, hash) {
  if (!document.startViewTransition || reduceMotion.matches) return false;
  document.documentElement.dataset.dir = target.getBoundingClientRect().top < 0 ? 'up' : 'down';
  document.startViewTransition(() => {
    target.scrollIntoView({ behavior: 'instant' });
    lastY = scrollY; header.classList.remove('hide'); // keep the header: the section is sized to sit right under it
    if (hash) history.pushState(null, '', hash);
  });
  return true;
}
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const target = a.hash.length > 1 && document.querySelector(a.hash);
  if (target && goTo(target, a.hash)) e.preventDefault();
}));
toTop.addEventListener('click', () => goTo(document.getElementById('home')) || scrollTo({ top: 0 }));

// Active menu tab: a pill slides under the link of the section being read
const navUl = document.querySelector('nav ul'), navLinks = [...navUl.querySelectorAll('a')];
const navTargets = navLinks.map(a => document.querySelector(a.hash));
let activeLink = null;
function placePill() {
  navUl.style.setProperty('--pill-o', activeLink ? 1 : 0);
  if (!activeLink) return;
  navUl.style.setProperty('--pill-x', activeLink.parentElement.offsetLeft + 'px');
  navUl.style.setProperty('--pill-w', activeLink.offsetWidth + 'px');
}
function spy() {
  const line = header.offsetHeight + innerHeight * .3;
  const atBottom = scrollY >= document.documentElement.scrollHeight - innerHeight - 2;
  let cur = atBottom ? navLinks[navLinks.length - 1] : null;
  if (!cur) navTargets.forEach((s, i) => { if (s.getBoundingClientRect().top <= line) cur = navLinks[i]; });
  if (cur === activeLink) return;
  if (activeLink) activeLink.removeAttribute('aria-current');
  activeLink = cur;
  if (cur) {
    cur.setAttribute('aria-current', 'true');
    // keep the active tab in view when the menu scrolls sideways on small screens
    navUl.scrollTo({ left: cur.parentElement.offsetLeft - (navUl.clientWidth - cur.offsetWidth) / 2 });
  }
  placePill();
}
addEventListener('scroll', spy, { passive: true });
addEventListener('resize', placePill);
langBtn.addEventListener('click', placePill);
if (document.fonts) document.fonts.ready.then(placePill);
spy();

// Header hides while scrolling down and comes back on scroll up (stays while it holds keyboard focus)
let lastY = scrollY;
addEventListener('scroll', () => {
  const y = scrollY;
  if (Math.abs(y - lastY) < 8) return;
  header.classList.toggle('hide', y > lastY && y > header.offsetHeight && !header.querySelector(':focus-visible'));
  lastY = y;
}, { passive: true });
