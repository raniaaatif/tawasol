(function () {
  console.log('differences.js اشتغل');

  const W = 380, H = 200;
  const POINTS = 10;

  function village(changed) {
    return `
      <rect width="${W}" height="${H}" fill="#eaf2fb"/>
      <rect y="62" width="${W}" height="80" fill="#dbe9f7"/>
      <circle cx="330" cy="35" r="22" fill="#f7c85c"/>
      <ellipse cx="75" cy="38" rx="28" ry="9" fill="#fff"/>
      ${changed ? '' : `
        <ellipse cx="240" cy="34" rx="38" ry="13" fill="#fff"/>
        <ellipse cx="262" cy="43" rx="25" ry="9" fill="#fff"/>`}
      <path d="M0 132 Q60 104 140 124 T380 118 L380 200 L0 200 Z" fill="#a0cba5"/>
      <path d="M0 152 Q80 122 180 142 T380 136 L380 200 L0 200 Z" fill="#6fb07e"/>
      <rect x="62" y="95" width="10" height="50" fill="#a0694c"/>
      <circle cx="67" cy="75" r="28" fill="${changed ? '#f7c85c' : '#6fb07e'}"/>
      <polygon points="202,102 236,74 270,102" fill="#f4906c"/>
      <rect x="210" y="102" width="52" height="46" fill="#c9bfe9"/>
      <rect x="217" y="110" width="9" height="9" fill="#fff"/>
      <rect x="246" y="110" width="9" height="9" fill="#fff"/>
      <rect x="229" y="124" width="14" height="24" rx="2" fill="#4a84bb"/>
      <ellipse cx="335" cy="156" rx="18" ry="8" fill="#7fb0a8" opacity=".6"/>
      ${changed ? `
        <line x1="335" y1="150" x2="335" y2="162" stroke="#4a84bb" stroke-width="2"/>
        <circle cx="335" cy="148" r="6" fill="#f4906c"/>` : ''}`;
  }

  function sea(changed) {
    return `
      <rect width="${W}" height="${H}" fill="#eaf2fb"/>
      <circle cx="60" cy="40" r="20" fill="#f7c85c"/>
      <ellipse cx="200" cy="34" rx="30" ry="9" fill="#fff"/>
      ${changed ? '' : `
        <ellipse cx="310" cy="52" rx="28" ry="9" fill="#fff"/>
        <ellipse cx="326" cy="58" rx="18" ry="6" fill="#fff"/>`}
      <rect y="90" width="${W}" height="62" fill="#bcd8ef"/>
      <path d="M20 108 Q35 102 50 108 T80 108 M290 122 Q305 116 320 122 T350 122" fill="none" stroke="#e1eefa" stroke-width="3" stroke-linecap="round"/>
      <path d="M150 112 L225 112 L212 131 L163 131 Z" fill="#a0694c"/>
      <rect x="186" y="76" width="3" height="36" fill="#7b5238"/>
      <polygon points="190,78 190,108 220,108" fill="${changed ? '#c9bfe9' : '#f4906c'}"/>
      <path d="M0 152 Q100 136 200 148 T380 144 L380 200 L0 200 Z" fill="#f1dfb0"/>
      <rect x="306" y="160" width="24" height="20" rx="4" fill="#7a9ab8"/>
      ${changed ? `<polygon points="85,161 87.7,168.3 95.5,168.6 89.4,173.4 91.5,180.9 85,176.6 78.5,180.9 80.6,173.4 74.5,168.6 82.3,168.3" fill="#f4906c" stroke="#f4906c" stroke-width="1.5" stroke-linejoin="round"/>` : ''}`;
  }

  function garden(changed) {
    return `
      <rect width="${W}" height="${H}" fill="#eaf2fb"/>
      <circle cx="50" cy="36" r="20" fill="#f7c85c"/>
      <ellipse cx="130" cy="32" rx="28" ry="9" fill="#fff"/>
      <rect y="62" width="${W}" height="76" fill="#dbe9f7"/>
      ${changed ? '' : `
        <line x1="180" y1="66" x2="180" y2="94" stroke="#9aa9bb" stroke-width="1.5"/>
        <ellipse cx="180" cy="54" rx="12" ry="14" fill="#f4906c"/>`}
      <path d="M0 132 Q60 104 140 124 T380 118 L380 200 L0 200 Z" fill="#a0cba5"/>
      <path d="M0 152 Q80 122 180 142 T380 136 L380 200 L0 200 Z" fill="#6fb07e"/>
      <rect x="295" y="100" width="10" height="46" fill="#a0694c"/>
      <circle cx="300" cy="78" r="27" fill="#6fb07e"/>
      ${changed ? '<circle cx="310" cy="86" r="6" fill="#f4906c"/>' : ''}
      <g stroke="#4f9163" stroke-width="2.5" stroke-linecap="round">
        <line x1="70" y1="152" x2="70" y2="180"/>
        <line x1="100" y1="152" x2="100" y2="180"/>
        <line x1="130" y1="152" x2="130" y2="180"/>
      </g>
      <circle cx="70" cy="150" r="8" fill="#f7c85c"/>
      <circle cx="100" cy="150" r="8" fill="${changed ? '#7a9ab8' : '#f0b8c8'}"/>
      <circle cx="130" cy="150" r="8" fill="#c9bfe9"/>`;
  }

  const LEVELS = [
    { draw: village, diffs: [ { x: 67, y: 75, r: 32, hit: 38 }, { x: 250, y: 38, r: 36, hit: 42 }, { x: 335, y: 150, r: 16, hit: 24 } ] },
    { draw: sea,     diffs: [ { x: 318, y: 54, r: 32, hit: 38 }, { x: 205, y: 95, r: 22, hit: 28 }, { x: 85, y: 172, r: 16, hit: 24 } ] },
    { draw: garden,  diffs: [ { x: 180, y: 54, r: 18, hit: 26 }, { x: 100, y: 150, r: 14, hit: 22 }, { x: 310, y: 86, r: 14, hit: 22 } ] },
  ];

  const svgWrap = (inner, label) =>
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">${inner}</svg>`;

  function marker(d) {
    const bx = d.x + d.r * 0.72, by = d.y - d.r * 0.72;
    return `
      <g>
        <circle cx="${d.x}" cy="${d.y}" r="${d.r}" fill="none" stroke="#2c5f9e" stroke-width="2.5"/>
        <circle cx="${bx}" cy="${by}" r="6" fill="#5aa468" stroke="#fff" stroke-width="1.5"/>
        <path d="M${bx - 2.6} ${by} L${bx - 0.7} ${by + 2} L${bx + 2.8} ${by - 2}"
          fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`;
  }

  const topEl = document.getElementById('topScene');
  const bottomEl = document.getElementById('bottomScene');
  const foundEl = document.getElementById('found');
  const winEl = document.getElementById('win');
  const actionsEl = document.getElementById('actions');
  const againBtn = document.getElementById('again');

  const arNum = (n) => Number(n).toLocaleString('ar-EG');

  let levelIdx = Math.floor(Math.random() * LEVELS.length);
  let found = new Set();
  let topSvg, bottomSvg;

  function updateCounter() {
    foundEl.textContent = 'لقيت ' + arNum(found.size) + ' من ' + arNum(LEVELS[levelIdx].diffs.length);
  }

  function start() {
    const level = LEVELS[levelIdx];
    found = new Set();
    topEl.innerHTML = svgWrap(level.draw(false), 'الصورة الأولى');
    bottomEl.innerHTML = svgWrap(level.draw(true), 'الصورة التانية');
    topSvg = topEl.querySelector('svg');
    bottomSvg = bottomEl.querySelector('svg');
    topSvg.addEventListener('click', onTap);
    bottomSvg.addEventListener('click', onTap);
    winEl.hidden = true;
    actionsEl.hidden = true;
    updateCounter();
  }

  function onTap(e) {
    const svg = e.currentTarget;
    const diffs = LEVELS[levelIdx].diffs;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const y = ((e.clientY - rect.top) / rect.height) * H;

    const idx = diffs.findIndex((d, i) =>
      !found.has(i) && Math.hypot(x - d.x, y - d.y) <= d.hit);

    if (idx === -1) {
      svg.insertAdjacentHTML('beforeend', `<circle class="ripple" cx="${x}" cy="${y}" r="6"/>`);
      const ripple = svg.lastElementChild;
      setTimeout(() => ripple.remove(), 700);
      return;
    }

    found.add(idx);
    bottomSvg.insertAdjacentHTML('beforeend', marker(diffs[idx]));
    updateCounter();

    if (found.size === diffs.length) finish();
  }

  function finish() {
    setTimeout(() => {
      winEl.hidden = false;
      actionsEl.hidden = false;
      winEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      try { addStars(POINTS); } catch (e) { console.error(e); }
    }, 500);
  }

  againBtn.addEventListener('click', () => {
    levelIdx = (levelIdx + 1) % LEVELS.length;
    start();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  start();
})();