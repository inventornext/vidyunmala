/* Vidyunmala website behaviour. All words come from content.js; no need to edit this file. */
(() => {
const S = window.SITE;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- fill text ---------- */
$$('[data-t]').forEach(el => { el.textContent = S[el.dataset.t] ?? '' });
document.title = `${S.brand} ${S.descriptor || ''} | ${S.heroTitle} ${S.heroTitleGlow}`.replace('  ', ' ');

const ICON = {
  p2p: '<svg viewBox="0 0 48 48" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 24l8-7 8 7v12H6z" stroke="#5ce1ff"/><path d="M26 24l8-7 8 7v12H26z" stroke="#5ce1ff"/><path d="M14 12c6-6 14-6 20 0" stroke="#ffb347"/><path d="M31 9l3 3-4 2" stroke="#ffb347"/></svg>',
  ev: '<svg viewBox="0 0 48 48" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 30l3-9h20l3 9v6H8z" stroke="#5ce1ff"/><circle cx="14" cy="36" r="3" stroke="#5ce1ff"/><circle cx="28" cy="36" r="3" stroke="#5ce1ff"/><path d="M40 14v12M37 20h6" stroke="#ffb347"/><path d="M41 6l-3 6h4l-3 6" stroke="#ffb347"/></svg>',
  microgrid: '<svg viewBox="0 0 48 48" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="5" stroke="#ffb347"/><circle cx="9" cy="10" r="4" stroke="#5ce1ff"/><circle cx="39" cy="10" r="4" stroke="#5ce1ff"/><circle cx="9" cy="38" r="4" stroke="#5ce1ff"/><circle cx="39" cy="38" r="4" stroke="#5ce1ff"/><path d="M12 13l8 8M36 13l-8 8M12 35l8-8M36 35l-8-8" stroke="#5ce1ff"/></svg>',
  optimise: '<svg viewBox="0 0 48 48" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 38c6-20 12-24 18-10s12 6 18-18" stroke="#5ce1ff"/><circle cx="42" cy="10" r="3.5" fill="#ffb347" stroke="#ffb347"/><path d="M6 42h36" stroke="#1f2a55"/></svg>'
};
$('#cards').innerHTML = S.services.map(s => `<article class="card reveal">${ICON[s.icon] || ICON.optimise}<h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><div class="tags">${(s.tags || []).map(t => `<span>${esc(t)}</span>`).join('')}</div></article>`).join('');
$('#papers').innerHTML = S.papers.map(p => { const inner = `<span class="yr">${esc(p.year)}</span><div><h3>${esc(p.title)}</h3><p>${esc(p.journal)}</p></div>`; return p.link ? `<a class="paper reveal" href="${esc(p.link)}" target="_blank" rel="noopener">${inner}</a>` : `<div class="paper reveal">${inner}</div>` }).join('');
$('#steps').innerHTML = S.steps.map(s => `<li class="reveal"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('');
const F = S.founder;
$('#fname').textContent = F.name; $('#frole').textContent = F.role; $('#ftext').textContent = F.text;
$('#flinks').innerHTML = F.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} &#8599;</a>`).join('');
$('#ctext').textContent = S.contact.text;
const cm = $('#cmail'); cm.textContent = S.contact.email; cm.href = 'mailto:' + S.contact.email;
$('#year').textContent = new Date().getFullYear();

/* ---------- header, menu, reveal ---------- */
const hdr = $('#hdr');
addEventListener('scroll', () => hdr.classList.toggle('solid', scrollY > 30), { passive: true });
const mnav = $('#mnav');
$('#burger').onclick = () => { mnav.hidden = !mnav.hidden };
$$('#mnav a').forEach(a => a.addEventListener('click', () => mnav.hidden = true));
const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' });
$$('.reveal').forEach(el => ro.observe(el));

/* ---------- form: opens the visitor's email app ---------- */
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const n = $('#fn').value.trim(), em = $('#fe').value.trim(), o = $('#fo').value.trim(), m = $('#fm').value.trim();
  const body = `Name: ${n}\nEmail: ${em}${o ? `\nOrganisation: ${o}` : ''}\n\n${m}`;
  location.href = `mailto:${S.contact.email}?subject=${encodeURIComponent('Project enquiry' + (o ? ' from ' + o : ''))}&body=${encodeURIComponent(body)}`;
});

/* small helper: run a canvas loop only while it is on screen */
function loop(cv, setup, frame) {
  const cx = cv.getContext('2d'); let W = 0, H = 0, D = 1, on = true, raf = 0, t0 = performance.now();
  const size = () => { D = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * D; cv.height = H * D; setup(W, H) };
  new ResizeObserver(size).observe(cv); size();
  const step = now => { const dt = Math.min(.05, (now - t0) / 1000); t0 = now; cx.setTransform(D, 0, 0, D, 0, 0); frame(cx, W, H, RM ? 0 : dt, now / 1000); if (on && !RM) raf = requestAnimationFrame(step) };
  new IntersectionObserver(es => { const was = on; on = es[0].isIntersecting; if (on && !was && !RM) { t0 = performance.now(); raf = requestAnimationFrame(step) } }).observe(cv);
  raf = requestAnimationFrame(step);
}

/* ---------- hero: the garland of homes trading power ---------- */
(() => {
  const cv = $('#p2p'); let homes = [], edges = [], packets = [], pops = [], spawn = 0;
  const setup = (W, H) => {
    const wide = W > 860, n = wide ? 11 : 8;
    const x0 = wide ? W * .5 : W * .06, x1 = wide ? W * .96 : W * .94;
    const yBase = wide ? H * .42 : H * .2, sag = wide ? H * .2 : H * .09;
    homes = Array.from({ length: n }, (_, i) => {
      const u = i / (n - 1), x = x0 + (x1 - x0) * u;
      const y = yBase + sag * Math.sin(Math.PI * u) + (i % 2 ? 1 : -1) * (wide ? H * .05 : H * .025);
      return { x, y, solar: i % 2 === 0, battery: i % 4 === 0, ph: Math.random() * 6.28, flash: 0 };
    });
    edges = [];
    for (let i = 0; i < n - 1; i++) edges.push([i, i + 1]);
    for (let i = 0; i < n - 2; i += 3) edges.push([i, i + 2]);
    packets = []; pops = [];
  };
  const curve = (a, b, k) => { const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 + Math.hypot(b.x - a.x, b.y - a.y) * k; return [mx, my] };
  const at = (a, b, c, t) => { const u = 1 - t; return [u * u * a.x + 2 * u * t * c[0] + t * t * b.x, u * u * a.y + 2 * u * t * c[1] + t * t * b.y] };
  const frame = (cx, W, H, dt, T) => {
    cx.clearRect(0, 0, W, H);
    const s = W > 860 ? 1 : .8;
    // fixed roles: homes with rooftop solar are prosumers and sell; the rest are consumers and buy
    homes.forEach(h => h.sell = h.solar);
    // wires: the garland
    edges.forEach(([i, j]) => {
      const a = homes[i], b = homes[j], c = curve(a, b, j - i > 1 ? .28 : .16);
      cx.beginPath(); cx.moveTo(a.x, a.y); cx.quadraticCurveTo(c[0], c[1], b.x, b.y);
      cx.strokeStyle = 'rgba(120,140,230,.22)'; cx.lineWidth = 1.4; cx.stroke();
    });
    // new trades
    spawn -= dt;
    if (spawn <= 0) {
      spawn = .28 + Math.random() * .35;
      const cand = edges.filter(([i, j]) => homes[i].sell !== homes[j].sell);
      if (cand.length) { const [i, j] = cand[Math.random() * cand.length | 0]; const from = homes[i].sell ? i : j, to = from === i ? j : i; packets.push({ from, to, k: Math.abs(i - j) > 1 ? .28 : .16, t: 0, sp: .45 + Math.random() * .3 }) }
    }
    cx.globalCompositeOperation = 'lighter';
    packets = packets.filter(p => {
      p.t += p.sp * dt; const a = homes[p.from], b = homes[p.to];
      const lo = Math.min(p.from, p.to) === p.from;
      const A = lo ? a : b, B = lo ? b : a, c = curve(A, B, p.k), tt = lo ? p.t : 1 - p.t;
      for (let k = 0; k < 7; k++) { const q = Math.max(0, tt - (lo ? 1 : -1) * k * .025); const [x, y] = at(A, B, c, Math.min(1, q)); const f = 1 - k / 7; cx.fillStyle = `rgba(255,${180 + 40 * f | 0},${90 + 60 * f | 0},${.55 * f})`; cx.beginPath(); cx.arc(x, y, (k ? 2.2 : 3.4) * s * f + .6, 0, 7); cx.fill() }
      if (p.t >= 1) { b.flash = 1; if (Math.random() < .5) pops.push({ x: b.x, y: b.y - 34 * s, a: 1, v: (1 + Math.random() * 3).toFixed(1) }); return false }
      return true;
    });
    cx.globalCompositeOperation = 'source-over';
    // homes
    homes.forEach(h => {
      const w = 26 * s, hh = 18 * s, x = h.x - w / 2, y = h.y - hh / 2;
      const glow = h.sell ? '255,179,71' : '92,225,255';
      const g = cx.createRadialGradient(h.x, h.y, 0, h.x, h.y, 46 * s); g.addColorStop(0, `rgba(${glow},${.22 + h.flash * .35})`); g.addColorStop(1, `rgba(${glow},0)`);
      cx.fillStyle = g; cx.beginPath(); cx.arc(h.x, h.y, 46 * s, 0, 7); cx.fill();
      cx.fillStyle = '#121b45'; cx.strokeStyle = `rgba(${glow},.95)`; cx.lineWidth = 1.6;
      cx.beginPath(); cx.moveTo(x - 3 * s, y); cx.lineTo(h.x, y - 14 * s); cx.lineTo(x + w + 3 * s, y); cx.closePath(); cx.fill(); cx.stroke();
      cx.beginPath(); cx.rect(x, y, w, hh); cx.fill(); cx.stroke();
      if (h.solar) {
        // rooftop solar panel, always visible: dark cells with a gold frame that glints
        cx.save(); cx.translate(h.x - 7 * s, y - 7.5 * s); cx.rotate(-.5);
        const pw = 15 * s, ph = 6 * s;
        cx.fillStyle = '#1d3a8a'; cx.fillRect(-pw / 2, -ph / 2, pw, ph);
        cx.strokeStyle = 'rgba(147,197,253,.55)'; cx.lineWidth = .8;
        for (let k = 1; k < 4; k++) { cx.beginPath(); cx.moveTo(-pw / 2 + pw * k / 4, -ph / 2); cx.lineTo(-pw / 2 + pw * k / 4, ph / 2); cx.stroke() }
        cx.beginPath(); cx.moveTo(-pw / 2, 0); cx.lineTo(pw / 2, 0); cx.stroke();
        cx.strokeStyle = `rgba(255,210,122,${.75 + .25 * Math.sin(T * 2 + h.ph)})`; cx.lineWidth = 1.4; cx.strokeRect(-pw / 2, -ph / 2, pw, ph);
        cx.restore();
        // small sun above solar homes
        const sx = h.x + 15 * s, sy = y - 20 * s, sr = 3.2 * s;
        cx.fillStyle = '#ffd27a'; cx.beginPath(); cx.arc(sx, sy, sr, 0, 7); cx.fill();
        cx.strokeStyle = 'rgba(255,210,122,.8)'; cx.lineWidth = 1.1;
        for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + T * .4; cx.beginPath(); cx.moveTo(sx + Math.cos(a) * sr * 1.6, sy + Math.sin(a) * sr * 1.6); cx.lineTo(sx + Math.cos(a) * sr * 2.4, sy + Math.sin(a) * sr * 2.4); cx.stroke() }
      }
      cx.fillStyle = `rgba(${glow},${.55 + h.flash * .45})`; cx.fillRect(h.x - 3.5 * s, y + 6 * s, 7 * s, 7 * s);
      if (h.battery) { cx.strokeStyle = 'rgba(232,236,255,.7)'; cx.lineWidth = 1.2; cx.strokeRect(x + w + 5 * s, y + 4 * s, 7 * s, 12 * s); cx.fillStyle = '#4ade80'; cx.fillRect(x + w + 6.5 * s, y + 4 * s + 12 * s * (.5 - .35 * Math.sin(T * .35 + h.ph)), 4 * s, 12 * s * (.5 + .35 * Math.sin(T * .35 + h.ph)) - 1.5 * s) }
      h.flash = Math.max(0, h.flash - dt * 2);
    });
    // floating kWh labels
    cx.font = `600 ${12 * s}px Inter,sans-serif`; cx.textAlign = 'center';
    pops = pops.filter(p => { p.a -= dt * .7; p.y -= dt * 14; cx.fillStyle = `rgba(255,210,122,${Math.max(0, p.a)})`; cx.fillText(`+${p.v} kWh`, p.x, p.y); return p.a > 0 });
  };
  loop(cv, setup, frame);
})();

/* ---------- EV: cars pick the least congested charger ---------- */
(() => {
  const cv = $('#evc'); const COLS = 6, ROWS = 5, BAYS = 4; let G = null, cars = [], st = [], R = 16, CL = 16;
  const P = (c, r) => [G.x0 + c * G.dx, G.y0 + r * G.dy];
  const setup = (W, H) => {
    const pad = Math.min(W, H) * .1;
    G = { x0: pad, y0: pad, dx: (W - 2 * pad) / (COLS - 1), dy: (H - 2 * pad) / (ROWS - 1) };
    R = Math.max(13, Math.min(G.dx, G.dy) * .17); CL = Math.max(14, Math.min(G.dx, G.dy) * .25);
    st = [[1, 1], [4, 1], [1, 3], [4, 3]].map(([c, r]) => ({ c, r, bays: Array(BAYS).fill(null), queue: [], q: 0 }));
    cars = Array.from({ length: 13 }, (_, i) => newCar(i));
  };
  // price per kWh rises with cars heading to, waiting at or charging at the station
  const price = s => 7 + 2 * s.q;
  const dist = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
  const COLORS = ['#5ce1ff', '#a5b4fc', '#f9a8d4', '#e8ecff', '#93c5fd'];
  function newCar(i) {
    const c = Math.random() * COLS | 0, r = Math.random() * ROWS | 0;
    return { c, r, x: 0, y: 0, ang: Math.random() * 6.28, path: [], target: null, wait: .5 + Math.random() * 3, state: 'roam', col: COLORS[i % COLORS.length], charge: 0 };
  }
  function choose(car) {
    let best = null, bv = 1e9;
    st.forEach(s => { const v = price(s) + 1.2 * dist([car.c, car.r], [s.c, s.r]); if (v < bv) { bv = v; best = s } });
    car.target = best; best.q++;
    car.path = []; let c = car.c, r = car.r;
    while (c !== best.c) { c += Math.sign(best.c - c); car.path.push([c, r]) }
    while (r !== best.r) { r += Math.sign(best.r - r); car.path.push([c, r]) }
    car.path.pop();                       // stop one block before; the last stretch is the approach to a bay
    car.state = 'drive';
  }
  // parking bays sit in the four corners around the charger, cars nose-in
  const bayPos = (s, k) => { const [x, y] = P(s.c, s.r), a = Math.PI / 4 + k * Math.PI / 2, d = R * 2.5; return [x + Math.cos(a) * d, y + Math.sin(a) * d, a + Math.PI] };
  const moveTo = (car, tx, ty, m) => { const dx = tx - car.x, dy = ty - car.y, d = Math.hypot(dx, dy); if (d > .5) car.ang = Math.atan2(dy, dx); if (d <= m) { car.x = tx; car.y = ty; return true } car.x += dx / d * m; car.y += dy / d * m; return false };
  const turnTo = (car, a, k) => { let d = a - car.ang; d = Math.atan2(Math.sin(d), Math.cos(d)); car.ang += d * Math.min(1, k) };
  function drawCar(cx, car) {
    const L = CL, W = CL * .56;
    cx.save(); cx.translate(car.x, car.y); cx.rotate(car.ang);
    if (car.state === 'charge') { cx.shadowColor = '#4ade80'; cx.shadowBlur = 12 }
    cx.fillStyle = car.col; rr(cx, -L / 2, -W / 2, L, W, W * .38); cx.fill(); cx.shadowBlur = 0;
    cx.fillStyle = '#0b1233'; rr(cx, L * .02, -W * .36, L * .24, W * .72, 2); cx.fill();      // windscreen
    cx.fillStyle = 'rgba(11,18,51,.75)'; rr(cx, -L * .36, -W * .32, L * .16, W * .64, 2); cx.fill();   // rear glass
    cx.fillStyle = '#fff6c2'; cx.fillRect(L / 2 - 2, -W * .38, 2, W * .2); cx.fillRect(L / 2 - 2, W * .18, 2, W * .2);   // headlights
    cx.fillStyle = '#f87171'; cx.fillRect(-L / 2, -W * .38, 1.6, W * .2); cx.fillRect(-L / 2, W * .18, 1.6, W * .2);    // tail lights
    cx.restore();
    if (car.state === 'charge') {                       // little battery filling up above the car
      const bw = CL * .7, bh = CL * .24, bx = car.x - bw / 2, by = car.y - CL * .75;
      cx.strokeStyle = 'rgba(232,236,255,.85)'; cx.lineWidth = 1; cx.strokeRect(bx, by, bw, bh); cx.fillStyle = 'rgba(232,236,255,.85)'; cx.fillRect(bx + bw, by + bh * .3, 1.6, bh * .4);
      cx.fillStyle = '#4ade80'; cx.fillRect(bx + 1, by + 1, (bw - 2) * Math.min(1, car.charge), bh - 2);
    }
  }
  function rr(cx, x, y, w, h, r) { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath() }
  const frame = (cx, W, H, dt, T) => {
    cx.clearRect(0, 0, W, H);
    // roads with lane markings
    const lw = Math.max(10, Math.min(G.dx, G.dy) * .2);
    cx.lineCap = 'round'; cx.strokeStyle = '#18214d'; cx.lineWidth = lw;
    const roads = () => { for (let r = 0; r < ROWS; r++) { const [a, b] = P(0, r), [c, d] = P(COLS - 1, r); cx.beginPath(); cx.moveTo(a, b); cx.lineTo(c, d); cx.stroke() } for (let c = 0; c < COLS; c++) { const [a, b] = P(c, 0), [e, d] = P(c, ROWS - 1); cx.beginPath(); cx.moveTo(a, b); cx.lineTo(e, d); cx.stroke() } };
    roads(); cx.strokeStyle = 'rgba(232,236,255,.12)'; cx.lineWidth = 1; cx.setLineDash([5, 9]); roads(); cx.setLineDash([]);
    // stations: forecourt, bays, charger
    st.forEach(s => {
      const load = Math.min(1, s.q / 6.5), col = load < .34 ? '74,222,128' : load < .67 ? '251,191,36' : '248,113,113';
      const [x, y] = P(s.c, s.r);
      const g = cx.createRadialGradient(x, y, 0, x, y, R * 3.6); g.addColorStop(0, `rgba(${col},.28)`); g.addColorStop(1, `rgba(${col},0)`);
      cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, R * 3.6, 0, 7); cx.fill();
      for (let k = 0; k < BAYS; k++) { const [bx, by, a] = bayPos(s, k); cx.save(); cx.translate(bx, by); cx.rotate(a); cx.strokeStyle = 'rgba(232,236,255,.22)'; cx.lineWidth = 1; cx.strokeRect(-CL * .62, -CL * .4, CL * 1.24, CL * .8); cx.restore() }
      cx.fillStyle = '#0b1233'; cx.strokeStyle = `rgb(${col})`; cx.lineWidth = 2.5; cx.beginPath(); cx.arc(x, y, R, 0, 7); cx.fill(); cx.stroke();
      cx.fillStyle = `rgb(${col})`; cx.beginPath(); cx.moveTo(x + R * .15, y - R * .6); cx.lineTo(x - R * .35, y + R * .1); cx.lineTo(x, y + R * .1); cx.lineTo(x - R * .15, y + R * .6); cx.lineTo(x + R * .35, y - R * .1); cx.lineTo(x, y - R * .1); cx.closePath(); cx.fill();
      cx.font = `600 ${Math.max(11, R * .7)}px Inter,sans-serif`; cx.textAlign = 'center';
      const label = `₹${price(s)}/kWh`, tw = cx.measureText(label).width + 12, ly = y - R * 3.25;
      cx.fillStyle = 'rgba(11,18,51,.85)'; rr(cx, x - tw / 2, ly - R * .62, tw, R * .95, 6); cx.fill();
      cx.fillStyle = '#e8ecff'; cx.fillText(label, x, ly);
    });
    // cars
    const spd = Math.min(G.dx, G.dy) * 1.5, m = spd * dt;
    cars.forEach((car, i) => {
      if (car.state === 'roam') {
        [car.x, car.y] = P(car.c, car.r); car.wait -= dt; if (car.wait <= 0) choose(car);
      } else if (car.state === 'drive') {
        if (car.path.length) { const [tx, ty] = P(...car.path[0]); if (moveTo(car, tx, ty, m)) [car.c, car.r] = car.path.shift() }
        else { const s = car.target, k = s.bays.indexOf(null); if (k >= 0) { s.bays[k] = car; car.bay = k; car.state = 'park' } else { s.queue.push(car); car.state = 'queue' } }
      } else if (car.state === 'queue') {
        const s = car.target, k = s.bays.indexOf(null);
        if (k >= 0 && s.queue[0] === car) { s.queue.shift(); s.bays[k] = car; car.bay = k; car.state = 'park' }
      } else if (car.state === 'park') {
        const [bx, by, a] = bayPos(car.target, car.bay);
        if (moveTo(car, bx, by, m * .7)) { turnTo(car, a, 1); car.state = 'charge'; car.charge = .1 + Math.random() * .2; car.rate = .18 + Math.random() * .1 }
      } else if (car.state === 'charge') {
        car.charge += car.rate * dt;
        if (car.charge >= 1) {
          const s = car.target; s.bays[car.bay] = null; s.q = Math.max(0, s.q - 1);
          // drive out to the nearest corner and blend back into traffic
          car.state = 'leave'; car.c = s.c + (Math.random() < .5 ? -1 : 1); car.r = s.r + (Math.random() < .5 ? -1 : 1);
          car.c = Math.max(0, Math.min(COLS - 1, car.c)); car.r = Math.max(0, Math.min(ROWS - 1, car.r)); car.charge = 0;
        }
      } else if (car.state === 'leave') {
        const [tx, ty] = P(car.c, car.r); if (moveTo(car, tx, ty, m)) { car.state = 'roam'; car.wait = 1.5 + Math.random() * 3; car.target = null }
      }
      if (car.state === 'queue') { const s = car.target, qi = s.queue.indexOf(car), [x, y] = P(s.c, s.r); const back = R * 3.6 + qi * CL * 1.3; const ang = Math.atan2(car.y - y, car.x - x) || 0; const tx = x + Math.cos(ang) * back, ty = y + Math.sin(ang) * back; moveTo(car, tx, ty, m * .5); turnTo(car, ang + Math.PI, .2) }
      drawCar(cx, car);
    });
  };
  loop(cv, setup, frame);
})();
})();
