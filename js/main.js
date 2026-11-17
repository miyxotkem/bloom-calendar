document.documentElement.classList.add('js');

// Calendar month pages (real 2027 dates, week starts Monday)
const MONTHS = ['January', 'February', 'March'];
document.querySelectorAll('.page[data-month]').forEach(p => {
  const m = +p.dataset.month;
  const offset = (new Date(2027, m, 1).getDay() + 6) % 7;
  const total = new Date(2027, m + 1, 0).getDate();
  let cells = ['M','T','W','T','F','S','S'].map((d, i) => `<span class="dow${i === 6 ? ' sun' : ''}">${d}</span>`).join('');
  cells += '<span></span>'.repeat(offset);
  for (let d = 1; d <= total; d++) cells += `<span${(offset + d) % 7 === 0 ? ' class="sun"' : ''}>${d}</span>`;
  p.innerHTML = `<div class="month"><b>${MONTHS[m]}</b><span>2027</span></div><div class="days">${cells}</div>
    <div class="seedline"><svg class="icon"><use href="#i-sprout"/></svg>This page holds ${p.dataset.seed} seeds</div>`;
});

// Open calendar
const cal = document.getElementById('cal'), hint = document.getElementById('hint');
function toggleCal() {
  const open = cal.classList.toggle('open');
  cal.setAttribute('aria-pressed', open);
  hint.textContent = open ? 'Tap again to close it' : 'Tap the calendar to open it';
}
cal.addEventListener('click', toggleCal);
cal.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleCal(); } });
document.getElementById('openBtn').addEventListener('click', () => {
  document.getElementById('calTable').scrollIntoView({ block: 'center' });
  if (!cal.classList.contains('open')) setTimeout(toggleCal, 300);
});

// Life cycle
const STAGES = [
  ['01', 'Recycle', 'i-recycle', 'Old paper is collected and processed into recycled paper pulp.'],
  ['02', 'Create', 'i-paper', 'Recycled paper is combined with seeds to make one-of-a-kind calendar pages.'],
  ['03', 'Plant', 'i-plant', 'Once a page is used, tear it into small pieces, moisten it and plant it following the guide for its seed type.'],
  ['04', 'Grow', 'i-tree', 'The seeds sprout and grow into green plants, starting a brand-new life cycle.']
];
const stage = document.getElementById('stage');
document.querySelectorAll('.node').forEach(btn => btn.addEventListener('click', () => {
  const [num, title, icon, text] = STAGES[+btn.dataset.i];
  document.querySelectorAll('.node').forEach(b => b.setAttribute('aria-pressed', b === btn));
  document.getElementById('stageNum').textContent = num;
  document.getElementById('stageTitle').textContent = title;
  document.getElementById('stageText').textContent = text;
  document.querySelector('#stageIcon use').setAttribute('href', '#' + icon);
  stage.classList.remove('swap'); void stage.offsetWidth; stage.classList.add('swap');
}));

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
const parts = document.querySelectorAll('.grower [data-at]'), toTop = document.getElementById('toTop');
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = max > 0 ? Math.min(1, scrollY / max) : 0;
  stem.style.strokeDashoffset = len * (1 - Math.max(.04, p));
  parts.forEach(el => el.classList.toggle('on', p >= +el.dataset.at));
  toTop.classList.toggle('show', scrollY > innerHeight * .8);
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();
toTop.addEventListener('click', () => scrollTo({ top: 0 }));

// Buy now placeholder
document.getElementById('buyBtn').addEventListener('click', () => {
  document.getElementById('buyNote').textContent = 'Draft: this button will link to the order page (Shopee, Google Form or Zalo).';
});
