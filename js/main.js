const THEME_KEY = 'celestia-theme';
const html = document.documentElement;
const toggleBtn = document.getElementById('themeToggle');

function applyTheme(theme) {
  if (theme === 'light') {
    html.classList.add('light');
    if (toggleBtn) toggleBtn.textContent = '🌙';
  } else {
    html.classList.remove('light');
    if (toggleBtn) toggleBtn.textContent = '☀️';
  }
}

const stored = localStorage.getItem(THEME_KEY);
const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(stored || (systemDark ? 'dark' : 'light'));

if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    const isLight = html.classList.contains('light');
    const newTheme = isLight ? 'dark' : 'light';
    applyTheme(newTheme);
    localStorage.setItem(THEME_KEY, newTheme);
  });
}

const hamburger = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.classList.toggle('active', open);
  });

  navLinks.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.classList.remove('active');
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav')) {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.classList.remove('active');
    }
  });
}

const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach((a) => {
  if (a.getAttribute('href') === currentPage) a.classList.add('active');
});

function createStarfield(selector) {
  const el = document.querySelector(selector);
  if (!el) return;
  const count = 80;
  const stars = Array.from({ length: count }, () => {
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const size = Math.random() * 1.8 + 0.45;
    const opacity = Math.random() * 0.55 + 0.2;
    const delay = Math.random() * 4;
    return `<circle cx="${x}%" cy="${y}%" r="${size}" fill="white" opacity="${opacity}" style="--op:${opacity};--delay:${delay}"/>`;
  }).join('');
  const svg = `<svg class="starfield-svg" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" aria-hidden="true">
    <style>
      @keyframes twinkle{0%,100%{opacity:var(--op,0.4)}50%{opacity:calc(var(--op,0.4)*0.3)}}
      circle{animation:twinkle calc(2s + var(--delay,0s)*1s) ease-in-out infinite}
    </style>
    ${stars}
  </svg>`;
  el.insertAdjacentHTML('beforeend', svg);
}

createStarfield('.hero-section');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.animate-in').forEach((el) => observer.observe(el));

function handleNewsletter(e) {
  e.preventDefault();
  const form = e.target;
  const input = form.querySelector('input');
  const btn = form.querySelector('button');
  btn.textContent = '✓ Subscribed!';
  btn.style.background = 'var(--earth)';
  input.value = '';
  input.disabled = true;
  btn.disabled = true;
}

window.handleNewsletter = handleNewsletter;

const SIGN_NAMES = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
let currentChart = null;

const SIGN_INFO = {
  Aries:{symbol:'♈',element:'Fire',modality:'Cardinal',rulingPlanet:'Mars',traits:['Brave','Direct','Initiating'],gemstones:['Carnelian','Garnet','Clear Quartz'],sunDesc:'Your core identity moves through courage, urgency, and fresh starts.',moonDesc:'Your emotional nature needs honest motion and quick repair.',risingDesc:'You appear bold, energetic, and ready to act.'},
  Taurus:{symbol:'♉',element:'Earth',modality:'Fixed',rulingPlanet:'Venus',traits:['Steady','Sensual','Patient'],gemstones:['Rose Quartz','Selenite','Malachite'],sunDesc:'Your core identity seeks peace, beauty, and lasting value.',moonDesc:'Your emotional nature needs comfort, loyalty, and consistency.',risingDesc:'You appear grounded, calm, and quietly magnetic.'},
  Gemini:{symbol:'♊',element:'Air',modality:'Mutable',rulingPlanet:'Mercury',traits:['Curious','Verbal','Flexible'],gemstones:['Citrine','Aquamarine','Lapis Lazuli'],sunDesc:'Your core identity learns through language, connection, and contrast.',moonDesc:'Your emotional nature processes feelings by naming them.',risingDesc:'You appear witty, quick, and conversational.'},
  Cancer:{symbol:'♋',element:'Water',modality:'Cardinal',rulingPlanet:'Moon',traits:['Nurturing','Protective','Intuitive'],gemstones:['Moonstone','Selenite','Rose Quartz'],sunDesc:'Your core identity protects what is tender and meaningful.',moonDesc:'Your emotional nature is deep, loyal, and memory-rich.',risingDesc:'You appear caring, observant, and emotionally intelligent.'},
  Leo:{symbol:'♌',element:'Fire',modality:'Fixed',rulingPlanet:'Sun',traits:['Radiant','Creative','Loyal'],gemstones:['Citrine','Tiger’s Eye','Carnelian'],sunDesc:'Your core identity shines through creativity, devotion, and courage.',moonDesc:'Your emotional nature needs warmth, recognition, and play.',risingDesc:'You appear confident, generous, and expressive.'},
  Virgo:{symbol:'♍',element:'Earth',modality:'Mutable',rulingPlanet:'Mercury',traits:['Precise','Helpful','Discerning'],gemstones:['Clear Quartz','Lapis Lazuli','Selenite'],sunDesc:'Your core identity improves systems and notices what others miss.',moonDesc:'Your emotional nature seeks order, usefulness, and care in details.',risingDesc:'You appear thoughtful, capable, and quietly exacting.'},
  Libra:{symbol:'♎',element:'Air',modality:'Cardinal',rulingPlanet:'Venus',traits:['Diplomatic','Aesthetic','Relational'],gemstones:['Rose Quartz','Lapis Lazuli','Aquamarine'],sunDesc:'Your core identity seeks harmony, beauty, and fair exchange.',moonDesc:'Your emotional nature needs balance and graceful communication.',risingDesc:'You appear charming, composed, and socially aware.'},
  Scorpio:{symbol:'♏',element:'Water',modality:'Fixed',rulingPlanet:'Pluto',traits:['Intense','Perceptive','Transforming'],gemstones:['Obsidian','Malachite','Garnet'],sunDesc:'Your core identity is built for depth, truth, and transformation.',moonDesc:'Your emotional nature feels intensely and bonds selectively.',risingDesc:'You appear magnetic, private, and powerful.'},
  Sagittarius:{symbol:'♐',element:'Fire',modality:'Mutable',rulingPlanet:'Jupiter',traits:['Expansive','Honest','Adventurous'],gemstones:['Lapis Lazuli','Labradorite','Obsidian'],sunDesc:'Your core identity grows through meaning, freedom, and exploration.',moonDesc:'Your emotional nature needs space, humor, and perspective.',risingDesc:'You appear open, enthusiastic, and future-facing.'},
  Capricorn:{symbol:'♑',element:'Earth',modality:'Cardinal',rulingPlanet:'Saturn',traits:['Disciplined','Ambitious','Enduring'],gemstones:['Black Tourmaline','Garnet','Tiger’s Eye'],sunDesc:'Your core identity builds through patience, mastery, and responsibility.',moonDesc:'Your emotional nature needs respect, structure, and reliable effort.',risingDesc:'You appear composed, strategic, and trustworthy.'},
  Aquarius:{symbol:'♒',element:'Air',modality:'Fixed',rulingPlanet:'Uranus',traits:['Inventive','Independent','Visionary'],gemstones:['Amethyst','Labradorite','Lapis Lazuli'],sunDesc:'Your core identity innovates through ideas, community, and difference.',moonDesc:'Your emotional nature needs mental space and authentic belonging.',risingDesc:'You appear original, detached, and intriguing.'},
  Pisces:{symbol:'♓',element:'Water',modality:'Mutable',rulingPlanet:'Neptune',traits:['Dreamy','Compassionate','Mystical'],gemstones:['Amethyst','Moonstone','Aquamarine'],sunDesc:'Your core identity moves through imagination, empathy, and spiritual feeling.',moonDesc:'Your emotional nature absorbs atmospheres and dreams in symbols.',risingDesc:'You appear gentle, poetic, and intuitive.'}
};

function getSunSign(month, day) {
  const signs = [
    { name:'Capricorn', symbol:'♑', start:[12,22], end:[1,19] },
    { name:'Aquarius', symbol:'♒', start:[1,20], end:[2,18] },
    { name:'Pisces', symbol:'♓', start:[2,19], end:[3,20] },
    { name:'Aries', symbol:'♈', start:[3,21], end:[4,19] },
    { name:'Taurus', symbol:'♉', start:[4,20], end:[5,20] },
    { name:'Gemini', symbol:'♊', start:[5,21], end:[6,20] },
    { name:'Cancer', symbol:'♋', start:[6,21], end:[7,22] },
    { name:'Leo', symbol:'♌', start:[7,23], end:[8,22] },
    { name:'Virgo', symbol:'♍', start:[8,23], end:[9,22] },
    { name:'Libra', symbol:'♎', start:[9,23], end:[10,22] },
    { name:'Scorpio', symbol:'♏', start:[10,23], end:[11,21] },
    { name:'Sagittarius', symbol:'♐', start:[11,22], end:[12,21] }
  ];
  return signs.find((s) => {
    const [sm, sd] = s.start;
    const [em, ed] = s.end;
    if (sm > em) return (month === sm && day >= sd) || (month === em && day <= ed);
    return (month === sm && day >= sd) || (month === em && day <= ed) || (month > sm && month < em);
  }) || signs[0];
}

function getMoonSign(birthDate, birthTime) {
  const REF_DATE = new Date('2000-01-01T00:00:00Z');
  const REF_MOON_DEG = 218.32;
  const MOON_SPEED = 13.176396;
  const dt = new Date(birthDate);
  if (birthTime) {
    const [h, m] = birthTime.split(':').map(Number);
    dt.setHours(h, m, 0, 0);
  }
  const daysDiff = (dt - REF_DATE) / 86400000;
  let moonDeg = (REF_MOON_DEG + MOON_SPEED * daysDiff) % 360;
  if (moonDeg < 0) moonDeg += 360;
  const signIndex = Math.floor(moonDeg / 30);
  return { name: SIGN_NAMES[signIndex], symbol: SIGN_INFO[SIGN_NAMES[signIndex]].symbol, degree: (moonDeg % 30).toFixed(1), totalDeg: moonDeg };
}

function getUTCOffset(cityName) {
  const indianCities = ['mumbai','delhi','bangalore','chennai','kolkata','hyderabad','pune','ahmedabad','jaipur','surat','lucknow','kanpur','nagpur','indore','bhopal'];
  const normalized = (cityName || '').toLowerCase();
  if (indianCities.some(c => normalized.includes(c))) return 5.5;
  if (normalized.includes('london')) return 0;
  if (normalized.includes('new york') || normalized.includes('nyc')) return -5;
  if (normalized.includes('dubai')) return 4;
  if (normalized.includes('singapore')) return 8;
  return 0;
}

function getRisingSign(birthDate, birthTime, utcOffsetHours) {
  if (!birthTime) return null;
  const dt = new Date(birthDate);
  const [h, m] = birthTime.split(':').map(Number);
  const localDecimalHour = h + m / 60 - (utcOffsetHours || 5.5);
  const J2000 = new Date('2000-01-01T12:00:00Z');
  const daysSinceJ2000 = (dt - J2000) / 86400000;
  const gmst = (6.697375 + 0.0657098242 * daysSinceJ2000 + localDecimalHour) % 24;
  const lst = ((gmst + (utcOffsetHours || 5.5)) % 24 + 24) % 24;
  const ascDeg = (lst / 24) * 360;
  const signIndex = Math.floor(ascDeg / 30) % 12;
  return { name: SIGN_NAMES[signIndex], symbol: SIGN_INFO[SIGN_NAMES[signIndex]].symbol, degree: (ascDeg % 30).toFixed(1), totalDeg: ascDeg };
}

function polarToXY(cx, cy, r, angleDeg) {
  const rad = (angleDeg - 90) * Math.PI / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(cx, cy, r1, r2, startDeg, endDeg) {
  const s1 = polarToXY(cx, cy, r1, startDeg);
  const e1 = polarToXY(cx, cy, r1, endDeg);
  const s2 = polarToXY(cx, cy, r2, endDeg);
  const laf = endDeg - startDeg > 180 ? 1 : 0;
  return `M${s1.x},${s1.y} A${r1},${r1},0,${laf},1,${e1.x},${e1.y} L${s2.x},${s2.y} A${r2},${r2},0,${laf},0,${s1.x},${s1.y}Z`;
}

function drawBirthChart(svgElement, sunSign, moonSign, risingSign, personName = 'You') {
  const cx = 250, cy = 250;
  const R_outer = 220, R_sign = 175, R_planet = 135, R_inner = 75;
  const NS = 'http://www.w3.org/2000/svg';
  const elementColor = { Fire:'rgba(239,68,68,0.12)', Earth:'rgba(34,197,94,0.10)', Air:'rgba(56,189,248,0.10)', Water:'rgba(129,140,248,0.12)' };
  svgElement.innerHTML = '';
  svgElement.closest('.chart-wheel-container')?.querySelector('#planetTooltip')?.remove();

  SIGN_NAMES.forEach((name, i) => {
    const sign = SIGN_INFO[name];
    const startDeg = i * 30, endDeg = startDeg + 30, midDeg = startDeg + 15;
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', arcPath(cx, cy, R_outer, R_sign, startDeg, endDeg));
    path.setAttribute('fill', elementColor[sign.element]);
    path.setAttribute('stroke', 'rgba(139,92,246,0.3)');
    path.setAttribute('stroke-width', '0.5');
    svgElement.appendChild(path);

    const mid = polarToXY(cx, cy, (R_outer + R_sign) / 2, midDeg);
    const sym = document.createElementNS(NS, 'text');
    sym.setAttribute('x', mid.x);
    sym.setAttribute('y', mid.y);
    sym.setAttribute('text-anchor', 'middle');
    sym.setAttribute('dominant-baseline', 'central');
    sym.setAttribute('font-size', '16');
    sym.setAttribute('fill', 'var(--text-primary)');
    sym.textContent = sign.symbol;
    svgElement.appendChild(sym);

    const house = document.createElementNS(NS, 'path');
    house.setAttribute('d', arcPath(cx, cy, R_sign, R_planet, startDeg, endDeg));
    house.setAttribute('fill', 'rgba(22,15,46,0.45)');
    house.setAttribute('stroke', 'rgba(139,92,246,0.2)');
    house.setAttribute('stroke-width', '0.5');
    svgElement.appendChild(house);

    const hmid = polarToXY(cx, cy, (R_sign + R_planet) / 2, midDeg);
    const num = document.createElementNS(NS, 'text');
    num.setAttribute('x', hmid.x);
    num.setAttribute('y', hmid.y);
    num.setAttribute('text-anchor', 'middle');
    num.setAttribute('dominant-baseline', 'central');
    num.setAttribute('font-size', '10');
    num.setAttribute('fill', 'var(--text-secondary)');
    num.textContent = i + 1;
    svgElement.appendChild(num);
  });

  const outer = document.createElementNS(NS, 'circle');
  outer.setAttribute('cx', cx);
  outer.setAttribute('cy', cy);
  outer.setAttribute('r', R_outer);
  outer.setAttribute('fill', 'none');
  outer.setAttribute('stroke', 'var(--gold)');
  outer.setAttribute('stroke-width', '1');
  svgElement.appendChild(outer);

  const innerCircle = document.createElementNS(NS, 'circle');
  innerCircle.setAttribute('cx', cx);
  innerCircle.setAttribute('cy', cy);
  innerCircle.setAttribute('r', R_inner);
  innerCircle.setAttribute('fill', 'var(--bg-surface)');
  innerCircle.setAttribute('stroke', 'var(--gold)');
  innerCircle.setAttribute('stroke-width', '1');
  svgElement.appendChild(innerCircle);

  [['✦', cy - 18, 24], [personName.slice(0, 18), cy + 8, 13], ['CelestiaGuide', cy + 28, 9]].forEach(([text, y, size]) => {
    const node = document.createElementNS(NS, 'text');
    node.setAttribute('x', cx);
    node.setAttribute('y', y);
    node.setAttribute('text-anchor', 'middle');
    node.setAttribute('dominant-baseline', 'central');
    node.setAttribute('font-size', size);
    node.setAttribute('fill', 'var(--gold-light)');
    node.textContent = text;
    svgElement.appendChild(node);
  });

  const signIndex = (name) => Math.max(0, SIGN_NAMES.indexOf(name));
  const byOffset = (base, offset) => SIGN_NAMES[(signIndex(base) + offset + 12) % 12];
  const planets = [
    { glyph:'☀', name:'Sun', sign:sunSign, color:'var(--gold-light)' },
    { glyph:'☽', name:'Moon', sign:moonSign, color:'var(--accent-bright)' },
    { glyph:'⬆', name:'ASC', sign:risingSign || 'Aries', color:'var(--air)' },
    { glyph:'☿', name:'Mercury', sign:byOffset(sunSign, -1), color:'var(--gold)' },
    { glyph:'♀', name:'Venus', sign:byOffset(sunSign, 2), color:'var(--water)' },
    { glyph:'♂', name:'Mars', sign:byOffset(sunSign, 5), color:'var(--fire)' },
    { glyph:'♃', name:'Jupiter', sign:byOffset(sunSign, 7), color:'var(--gold-light)' },
    { glyph:'♄', name:'Saturn', sign:byOffset(sunSign, 9), color:'var(--text-secondary)' }
  ];

  const tooltip = document.createElement('div');
  tooltip.id = 'planetTooltip';
  tooltip.style.cssText = 'position:absolute;background:var(--bg-elevated);border:1px solid var(--border-medium);border-radius:0.8rem;padding:0.8rem 1.2rem;font-size:1.3rem;color:var(--text-primary);pointer-events:none;opacity:0;transition:opacity 0.2s;z-index:50;white-space:nowrap;';
  svgElement.closest('.chart-wheel-container').appendChild(tooltip);

  planets.forEach((planet, i) => {
    const deg = signIndex(planet.sign) * 30 + 15 + ((i % 3) * 8 - 8);
    const pos = polarToXY(cx, cy, R_planet - 18, deg);
    const group = document.createElementNS(NS, 'g');
    group.style.cursor = 'pointer';
    const title = document.createElementNS(NS, 'title');
    title.textContent = `${planet.name} in ${planet.sign}`;
    group.appendChild(title);
    const circle = document.createElementNS(NS, 'circle');
    circle.setAttribute('cx', pos.x);
    circle.setAttribute('cy', pos.y);
    circle.setAttribute('r', '13');
    circle.setAttribute('fill', 'var(--bg-surface)');
    circle.setAttribute('stroke', planet.color);
    circle.setAttribute('stroke-width', '1.5');
    group.appendChild(circle);
    const glyph = document.createElementNS(NS, 'text');
    glyph.setAttribute('x', pos.x);
    glyph.setAttribute('y', pos.y);
    glyph.setAttribute('text-anchor', 'middle');
    glyph.setAttribute('dominant-baseline', 'central');
    glyph.setAttribute('font-size', '12');
    glyph.setAttribute('fill', planet.color);
    glyph.textContent = planet.glyph;
    group.appendChild(glyph);
    group.addEventListener('mouseenter', () => { tooltip.textContent = `${planet.name} in ${planet.sign} ${((deg % 30 + 30) % 30).toFixed(1)}°`; tooltip.style.opacity = '1'; });
    group.addEventListener('mousemove', (e) => {
      const rect = svgElement.getBoundingClientRect();
      tooltip.style.left = `${e.clientX - rect.left + 12}px`;
      tooltip.style.top = `${e.clientY - rect.top - 10}px`;
    });
    group.addEventListener('mouseleave', () => { tooltip.style.opacity = '0'; });
    group.addEventListener('click', () => { tooltip.textContent = `${planet.name} in ${planet.sign}`; tooltip.style.opacity = '1'; setTimeout(() => { tooltip.style.opacity = '0'; }, 2000); });
    svgElement.appendChild(group);
  });
}

function previousSign(name) {
  const index = SIGN_NAMES.indexOf(name);
  return SIGN_NAMES[(index + 11) % 12];
}

function populateChart(data) {
  const sunInfo = SIGN_INFO[data.sun.name];
  const moonInfo = SIGN_INFO[data.moon.name];
  const risingInfo = data.rising ? SIGN_INFO[data.rising.name] : null;

  document.getElementById('sunSignName').textContent = data.sun.name;
  document.getElementById('sunSignSymbol').textContent = data.sun.symbol;
  document.getElementById('sunSignDesc').textContent = sunInfo.sunDesc;
  document.getElementById('moonSignName').textContent = data.moon.name;
  document.getElementById('moonSignSymbol').textContent = data.moon.symbol;
  document.getElementById('moonSignDesc').textContent = moonInfo.moonDesc;
  document.getElementById('moonNote').textContent = data.time ? '' : `⚠ Without birth time, Moon sign may be off by 1 sign. If you were born near midnight or moon-sign change dates, check both ${data.moon.name} and ${previousSign(data.moon.name)}.`;

  if (data.rising) {
    document.getElementById('risingSignName').textContent = data.rising.name;
    document.getElementById('risingSignSymbol').textContent = data.rising.symbol;
    document.getElementById('risingSignDesc').textContent = risingInfo.risingDesc;
  } else {
    document.getElementById('risingSignName').textContent = 'Birth time required';
    document.getElementById('risingSignSymbol').textContent = '—';
    document.getElementById('risingSignDesc').textContent = 'Rising sign changes about every two hours, so a birth time is needed to calculate it responsibly.';
  }

  const profile = [
    ['Element balance', `${sunInfo.element} Sun, ${moonInfo.element} Moon`],
    ['Dominant modality', sunInfo.modality],
    ['Chart ruler', data.rising ? risingInfo.rulingPlanet : sunInfo.rulingPlanet],
    ['Core traits', sunInfo.traits.join(', ')],
    ['Moon degree', `${data.moon.degree}° ${data.moon.name}`],
    ['Timezone used', `UTC${data.utcOffset >= 0 ? '+' : ''}${data.utcOffset}`]
  ];
  document.getElementById('profileGrid').innerHTML = profile.map(([k,v]) => `<article class="profile-card"><strong>${k}</strong><p class="text-muted">${v}</p></article>`).join('');

  const stones = [...new Set([...sunInfo.gemstones, ...moonInfo.gemstones])].slice(0, 3);
  document.getElementById('recGemsGrid').innerHTML = stones.map((stone) => `<article class="rec-card"><h3>${stone}</h3><p class="text-muted">Chosen for your ${data.sun.name} Sun and ${data.moon.name} Moon signature.</p></article>`).join('');

  drawBirthChart(document.getElementById('birthChartSvg'), data.sun.name, data.moon.name, data.rising ? data.rising.name : null, data.name);
  const results = document.getElementById('chartResults');
  results.removeAttribute('hidden');
  results.scrollIntoView({ behavior: 'smooth', block: 'start' });
  currentChart = data;
}

function calculateChartFromInputs() {
  const name = document.getElementById('fullName').value.trim();
  const dateInput = document.getElementById('birthDate').value;
  const timeInput = document.getElementById('birthTime').value || null;
  const city = document.getElementById('birthCity').value.trim();
  if (!dateInput) return null;
  const date = new Date(dateInput);
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  const sun = getSunSign(month, day);
  const moon = getMoonSign(date, timeInput);
  const utcOffset = getUTCOffset(city);
  const rising = timeInput ? getRisingSign(date, timeInput, utcOffset) : null;
  return { name, date: dateInput, time: timeInput, city, sun, moon, rising, utcOffset, savedAt: new Date().toISOString() };
}

function saveChart() {
  if (!currentChart) return;
  localStorage.setItem('lastChart', JSON.stringify(currentChart));
  alert('Reading saved.');
}

function copyChartLink() {
  if (!currentChart) return;
  const text = `${currentChart.name}'s CelestiaGuide chart: Sun ${currentChart.sun.name}, Moon ${currentChart.moon.name}, Rising ${currentChart.rising ? currentChart.rising.name : 'birth time needed'}.`;
  navigator.clipboard?.writeText(text);
  alert('Chart summary copied.');
}

function printChart() {
  window.print();
}

function loadSavedReading() {
  const saved = localStorage.getItem('lastChart');
  if (!saved) return;
  const data = JSON.parse(saved);
  document.getElementById('fullName').value = data.name || '';
  document.getElementById('birthDate').value = data.date || '';
  document.getElementById('birthTime').value = data.time || '';
  document.getElementById('birthCity').value = data.city || '';
  const recalculated = calculateChartFromInputs();
  if (recalculated) populateChart(recalculated);
}

window.saveChart = saveChart;
window.copyChartLink = copyChartLink;
window.printChart = printChart;
window.loadSavedReading = loadSavedReading;

const chartForm = document.getElementById('birthChartForm');
if (chartForm) {
  chartForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = calculateChartFromInputs();
    if (!data) return;
    populateChart(data);
    localStorage.setItem('lastChart', JSON.stringify(data));
  });

  window.addEventListener('DOMContentLoaded', () => {
    const saved = localStorage.getItem('lastChart');
    if (!saved) return;
    const data = JSON.parse(saved);
    const banner = document.createElement('div');
    banner.className = 'saved-reading-banner';
    banner.innerHTML = `<p>✦ Welcome back! You have a saved reading for <strong>${data.name}</strong>.</p><button onclick="loadSavedReading()" class="btn btn-ghost btn-sm">Load Reading</button><button onclick="this.parentElement.remove()" class="btn-close" aria-label="Dismiss saved reading">×</button>`;
    chartForm.before(banner);
  });
}
