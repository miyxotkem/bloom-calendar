// Seed Garden on the main page
(() => {
  const cv = document.getElementById('garden');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  if (!ctx) return;

  const PALETTE = ['#F7F3EA', '#E7A1B0', '#E9B949', '#E0745A', '#D98BB5', '#7FA7D9', '#E39B3B', '#9C88C9', '#FFFFFF'];
  const LEAVES = ['#6E9B77', '#4F7A5C', '#8DBA6E'];
  const KEY = 'bloom.garden.v2', MAX = 320;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W, H, dpr, docW;
  let plants = [], seeds = [];
  let bands = [];

  function updateBands() {
    const scY = window.scrollY;
    bands = [];
    const sectionEls = document.querySelectorAll('main > section');
    for (let i = 0; i < sectionEls.length; i++) {
      const rect = sectionEls[i].getBoundingClientRect();
      // an open guide makes its section taller; leave it out so plants stay put when it opens
      let extra = 0;
      sectionEls[i].querySelectorAll('details[open] > :not(summary)').forEach(el => {
        extra += el.offsetHeight + parseFloat(getComputedStyle(el).marginTop);
      });
      bands.push({
        top: rect.top + scY,
        height: rect.height - extra
      });
    }
  }

  function anchorAt(pageY) {
    for (let i = 0; i < bands.length; i++) {
      const b = bands[i];
      if (pageY >= b.top && pageY <= b.top + b.height) {
        const fy = b.height > 0 ? (pageY - b.top) / b.height : 0;
        return { s: i, fy: Math.max(0, Math.min(1, fy)) };
      }
    }
    return null;
  }

  function pageYOf(p) {
    const b = bands[p.s];
    if (!b) return null;
    return b.top + p.fy * b.height;
  }

  function resize() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    // canvas CSS width is 100% of the viewport minus the scrollbar, so draw in that same width
    W = docW = document.documentElement.clientWidth;
    H = window.innerHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    updateBands();
    wake();
  }

  function makePlant(fx, s, fy, born) {
    const r = Math.random;
    return {
      fx, s, fy, born,
      h: 46 + r() * 90,
      lean: (r() - .5) * .5,
      leaves: 2 + (r() * 3 | 0),
      leaf: LEAVES[r() * 3 | 0],
      petal: PALETTE[r() * PALETTE.length | 0],
      petals: 5 + (r() * 4 | 0),
      size: 7 + r() * 7,
      phase: r() * 6.28
    };
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(plants.map(p => ({ ...p, born: 0 }))));
    } catch {}
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return;
      const v = JSON.parse(raw);
      if (Array.isArray(v)) {
        plants = v.filter(p => (
          p &&
          typeof p.fx === 'number' && !isNaN(p.fx) &&
          typeof p.s === 'number' && !isNaN(p.s) &&
          typeof p.fy === 'number' && !isNaN(p.fy)
        ));
      }
    } catch {}
  }

  function count() {
    const c1 = document.getElementById('gardenCount');
    const c2 = document.getElementById('gardenCount2');
    if (c1) c1.textContent = plants.length;
    if (c2) c2.textContent = plants.length;
  }

  function sow(x, y, n) { // x,y in viewport px
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (Math.random() - .5) * 2.2, v = 1.5 + Math.random() * 3.5;
      seeds.push({
        x,
        y: y + scrollY,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        land: y + scrollY + 18 + Math.random() * 70,
        rot: Math.random() * 6
      });
    }
    wake();
  }

  const easeOut = t => 1 - Math.pow(2, -10 * t);
  function drawPlant(p, now) {
    const baseY = pageYOf(p);
    if (baseY === null) return;
    const x = p.fx * docW, y = baseY - scrollY;
    if (y < -10 || y - p.h > H + 10) return;
    const age = p.born ? (now - p.born) / 2600 : 1;
    const g = reduce ? 1 : easeOut(Math.min(1, age));
    const sway = reduce ? 0 : Math.sin(now / 1400 + p.phase + x * .01) * 4 * g;
    const h = p.h * g, tipX = x + p.lean * h + sway, tipY = y - h;
    const cx = x + p.lean * h * .3, cy = y - h * .55;
    ctx.strokeStyle = '#315C45'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(cx, cy, tipX, tipY); ctx.stroke();
    for (let i = 0; i < p.leaves; i++) {
      const t = .3 + i * (.55 / p.leaves), lg = Math.max(0, Math.min(1, (g - t * .6) * 2.4));
      if (!lg) continue;
      const lx = (1 - t) ** 2 * x + 2 * (1 - t) * t * cx + t * t * tipX, ly = (1 - t) ** 2 * y + 2 * (1 - t) * t * cy + t * t * tipY;
      const side = i % 2 ? 1 : -1, s = (10 + p.h * .14) * lg;
      ctx.save(); ctx.translate(lx, ly); ctx.rotate(side * .7 - Math.PI / 2 * (side > 0 ? 0 : 0) + (side < 0 ? Math.PI : 0) + sway * .02);
      ctx.fillStyle = p.leaf; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(s * .5, -s * .45, s, 0); ctx.quadraticCurveTo(s * .5, s * .45, 0, 0); ctx.fill(); ctx.restore();
    }
    const fg = Math.max(0, Math.min(1, (g - .82) / .18));
    if (fg > 0) {
      const s = p.size * fg;
      for (let i = 0; i < p.petals; i++) {
        const a = i / p.petals * 6.28 + p.phase;
        ctx.save(); ctx.translate(tipX + Math.cos(a) * s * .8, tipY + Math.sin(a) * s * .8); ctx.rotate(a);
        ctx.fillStyle = p.petal; ctx.strokeStyle = 'rgba(80,60,30,.22)'; ctx.lineWidth = .8;
        ctx.beginPath(); ctx.ellipse(0, 0, s * .85, s * .45, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
      }
      ctx.fillStyle = p.petal === '#E9B949' || p.petal === '#E39B3B' ? '#6B4A2F' : '#E9B949';
      ctx.beginPath(); ctx.arc(tipX, tipY, s * .42, 0, 7); ctx.fill();
    }
  }

  let raf = 0;
  function tick(now) {
    raf = 0;
    ctx.clearRect(0, 0, W, H);
    // seeds in flight
    seeds = seeds.filter(s => {
      s.vy += .28; s.vx *= .98; s.x += s.vx; s.y += s.vy; s.rot += .2;
      if (s.vy > 0 && s.y >= s.land) {
        const a = anchorAt(s.land);
        if (a) {
          if (plants.length >= MAX) plants.shift();
          plants.push(makePlant(s.x / docW, a.s, a.fy, now));
          count();
          save();
        }
        return false;
      }
      ctx.save(); ctx.translate(s.x, s.y - scrollY); ctx.rotate(s.rot); ctx.fillStyle = '#7A5A35';
      ctx.beginPath(); ctx.ellipse(0, 0, 3.2, 1.9, 0, 0, 7); ctx.fill(); ctx.restore();
      return true;
    });
    for (const p of plants) drawPlant(p, now);
    const growing = !reduce && plants.some(p => p.born && now - p.born < 2600);
    if (!document.hidden && (seeds.length || growing || (!reduce && plants.length))) {
      raf = requestAnimationFrame(tick);
    }
  }
  function wake() { if (!raf) raf = requestAnimationFrame(tick); }

  const SKIP = 'a, button, summary, details, input, select, textarea, label, [role="button"], .cal, .node, .tally';
  addEventListener('click', e => {
    const el = e.target.nodeType === 1 ? e.target : e.target.parentElement;
    if (!el || el.closest(SKIP)) return;
    if (getSelection().toString()) return; // người xem đang bôi đen chữ, không phải gieo hạt
    sow(e.clientX, e.clientY, 5 + (Math.random() * 3 | 0));
  });

  const sowBtn = document.getElementById('gardenSow');
  if (sowBtn) {
    sowBtn.addEventListener('click', () => {
      const x = W * (.2 + Math.random() * .6);
      const y = H * (.3 + Math.random() * .4);
      sow(x, y, 5 + (Math.random() * 3 | 0));
    });
  }

  const clearBtn = document.getElementById('gardenClear');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      plants = [];
      seeds = [];
      save();
      count();
      wake();
    });
  }

  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) wake();
  });

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => {
      updateBands();
      wake();
    });
    ro.observe(document.body);
  }

  load(); count(); resize();
})();
