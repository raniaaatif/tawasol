(function () {
  const POINTS = 10;
  const SIZE = 200; // مقاس لوحة الرسم الداخلية (200×200)

  // ====== المشاهد ======
  // كل مشهد دالة بترسم الصورة كاملة، والقطعة الناقصة ربع الصورة (q) بتتغير حسب variant

  // ١) الحديقة (اللي في الـ Figma): الربع الناقص تحت يمين فيه شجرة
  function garden(v) {
    let s = `
      <rect width="200" height="200" fill="#dce8f3"/>
      <ellipse cx="40" cy="40" rx="25.5" ry="11" fill="#fff"/>
      <circle cx="167" cy="37.5" r="17.5" fill="#f2d58a"/>
      <rect y="155.8" width="200" height="44.2" fill="#a8d1b8"/>
      <circle cx="60" cy="173.5" r="26.8" fill="#8bc29f"/>`;
    if (v === 'right') s += `
      <rect x="146" y="140" width="7" height="26" rx="3" fill="#a0694c"/>
      <circle cx="150" cy="128" r="15" fill="#8bc29f"/>`;
    if (v === 'water') s += `
      <rect x="100" y="100" width="100" height="100" fill="#dce8f3"/>
      <rect x="100" y="155.8" width="100" height="44.2" fill="#c7d7e8"/>`;
    if (v === 'cloud') s += `
      <rect x="100" y="100" width="100" height="100" fill="#dce8f3"/>
      <ellipse cx="150" cy="150" rx="26" ry="11" fill="#fff"/>`;
    return s;
  }

  // ٢) البيت: الربع الناقص فوق يمين فيه الشمس
  function house(v) {
    let s = `
      <rect width="200" height="200" fill="#dce8f3"/>
      <ellipse cx="45" cy="40" rx="24" ry="10" fill="#fff"/>
      <rect y="150" width="200" height="50" fill="#a8d1b8"/>
      <polygon points="16,118 45,92 74,118" fill="#f4906c"/>
      <rect x="22" y="116" width="46" height="36" fill="#c9bfe9"/>
      <rect x="38" y="132" width="14" height="20" rx="2" fill="#4a84bb"/>`;
    if (v === 'right') s += `<circle cx="150" cy="48" r="20" fill="#f2d58a"/>`;
    if (v === 'cloud') s += `<ellipse cx="150" cy="48" rx="30" ry="13" fill="#fff"/>`;
    if (v === 'hill')  s += `<path d="M100 100 Q150 40 200 100 Z" fill="#a8d1b8"/>`;
    return s;
  }

  // ٣) البحر: الربع الناقص تحت يمين فيه مركب
  function sea(v) {
    let s = `
      <rect width="200" height="200" fill="#dce8f3"/>
      <circle cx="45" cy="40" r="16" fill="#f2d58a"/>
      <rect y="108" width="200" height="92" fill="#bcd8ef"/>
      <path d="M14 140 Q28 132 42 140 T70 140" fill="none" stroke="#e1eefa" stroke-width="3" stroke-linecap="round"/>`;
    if (v === 'right') s += `
      <rect x="151" y="104" width="2.5" height="34" fill="#7b5238"/>
      <polygon points="154,106 154,134 178,134" fill="#f4906c"/>
      <polygon points="128,138 178,138 168,158 138,158" fill="#a0694c"/>`;
    if (v === 'fish') s += `
      <ellipse cx="148" cy="150" rx="16" ry="9" fill="#f4906c"/>
      <polygon points="163,150 176,141 176,159" fill="#f4906c"/>`;
    if (v === 'cloud') s += `<ellipse cx="150" cy="125" rx="28" ry="11" fill="#fff"/>`;
    return s;
  }

  // q = بداية الربع الناقص | wrong = القطع الغلط (القطعة الصح اسمها 'right')
  const LEVELS = [
    { draw: garden, q: { x: 100, y: 100 }, wrong: ['water', 'cloud'] },
    { draw: house,  q: { x: 100, y: 0 },   wrong: ['cloud', 'hill'] },
    { draw: sea,    q: { x: 100, y: 100 }, wrong: ['fish', 'cloud'] },
  ];

  const boardEl = document.getElementById('board');
  const optionsEl = document.getElementById('options');
  const actionsEl = document.getElementById('actions');
  const winEl = document.getElementById('win');
  const againBtn = document.getElementById('again');

  let rounds = [];
  let current = 0;
  let solved = false;

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  const pieceSvg = (lvl, variant) =>
    `<svg viewBox="${lvl.q.x} ${lvl.q.y} 100 100" aria-hidden="true">${lvl.draw(variant)}</svg>`;

  function start() {
    rounds = shuffle([...LEVELS]);
    current = 0;
    winEl.hidden = true;
    boardEl.hidden = false;
    optionsEl.hidden = false;
    renderRound();
  }

  function renderRound() {
    const lvl = rounds[current];
    solved = false;
    actionsEl.hidden = true;
    actionsEl.innerHTML = '';

    // الصورة كاملة + غطا أبيض منقط على القطعة الناقصة
    boardEl.innerHTML =
      `<svg viewBox="0 0 ${SIZE} ${SIZE}" aria-hidden="true">
        ${lvl.draw('right')}
        <g id="cover">
          <rect x="${lvl.q.x}" y="${lvl.q.y}" width="100" height="100" fill="#fff"/>
          <rect x="${lvl.q.x + 2}" y="${lvl.q.y + 2}" width="96" height="96" rx="14"
            fill="#fff" stroke="#7f9dbb" stroke-width="2" stroke-dasharray="6 5"/>
        </g>
      </svg>`;

    // القطع (الصح + اتنين غلط) بترتيب عشوائي
    optionsEl.innerHTML = '';
    shuffle(['right', ...lvl.wrong]).forEach((variant, i) => {
      const btn = document.createElement('button');
      btn.className = 'pz-opt';
      btn.setAttribute('aria-label', 'قطعة ' + (i + 1));
      btn.innerHTML = pieceSvg(lvl, variant);
      btn.addEventListener('click', () => choose(btn, variant));
      optionsEl.appendChild(btn);
    });
  }

  function clearMarks() {
    optionsEl.querySelectorAll('.pz-opt').forEach((b) => b.classList.remove('selected', 'retry'));
  }

  function choose(btn, variant) {
    if (solved) return;
    clearMarks();
    actionsEl.innerHTML = '';

    if (variant === 'right') {
      solved = true;
      btn.classList.add('selected');
      optionsEl.querySelectorAll('.pz-opt').forEach((b) => (b.disabled = true));

      const cover = boardEl.querySelector('#cover');
      if (cover) cover.remove(); // القطعة الصح بتظهر مكان الغطا

      const ok = document.createElement('p');
      ok.className = 'pill';
      ok.textContent = 'برافو!';

      const next = document.createElement('button');
      next.className = 'pill';
      next.textContent = 'التالي';
      next.addEventListener('click', nextRound);

      actionsEl.append(ok, next);
    } else {
      btn.classList.add('retry'); 
      const retry = document.createElement('button');
      retry.className = 'pill';
      retry.textContent = 'جرّب تاني';
      retry.addEventListener('click', () => {
        clearMarks();
        actionsEl.hidden = true;
        actionsEl.innerHTML = '';
      });
      actionsEl.append(retry);
    }
    actionsEl.hidden = false;
  }

  function nextRound() {
    current++;
    if (current >= rounds.length) finish();
    else renderRound();
  }

  function finish() {
    boardEl.hidden = true;
    optionsEl.hidden = true;
    actionsEl.hidden = true;
    winEl.hidden = false;
    try { addStars(POINTS); } catch (e) { console.error(e); }
  }

  againBtn.addEventListener('click', start);
  start();
})();