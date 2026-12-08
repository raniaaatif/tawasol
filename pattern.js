(function () {
  const POINTS = 10;
  const ROUNDS_PER_GAME = 4;

  // ====== الأشكال ======
  const COLORS = {
    blue: '#7f9dbb', yellow: '#f2d281', green: '#a8d5b5', orange: '#f4a58a',
  };
  const COLOR_NAMES = { blue: 'أزرق', yellow: 'أصفر', green: 'أخضر', orange: 'برتقالي' };
  const SHAPE_NAMES = { circle: 'دايرة', square: 'مربع', triangle: 'مثلث' };

  const item = (shape, color) => ({ shape, color });
  const same = (a, b) => a.shape === b.shape && a.color === b.color;
  const label = (it) => SHAPE_NAMES[it.shape] + ' ' + COLOR_NAMES[it.color];

  function shapeSvg(it) {
    const c = COLORS[it.color];
    let body = '';
    if (it.shape === 'circle') body = `<circle cx="20" cy="20" r="16" fill="${c}"/>`;
    if (it.shape === 'square') body = `<rect x="5" y="5" width="30" height="30" rx="8" fill="${c}"/>`;
    if (it.shape === 'triangle') body = `<polygon points="20,6 33,32 7,32" fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
    return `<svg viewBox="0 0 40 40" aria-hidden="true">${body}</svg>`;
  }

  const Cb = item('circle', 'blue'),   Sy = item('square', 'yellow');
  const Tg = item('triangle', 'green'), So = item('square', 'orange');
  const Co = item('circle', 'orange');

  // كل مستوى: النمط الظاهر + الإجابة الصح + اختيارين غلط
  // (الشكل الناقص بييجي بعد آخر شكل ظاهر)
  const LEVELS = [
    { seq: [Cb, Sy, Cb, Sy],     answer: Cb, wrong: [So, Tg] }, 
    { seq: [Tg, Cb, Tg, Cb],     answer: Tg, wrong: [Sy, Co] },
    { seq: [Cb, Cb, Sy, Cb, Cb], answer: Sy, wrong: [Cb, Tg] },
    { seq: [Sy, Tg, Cb, Sy, Tg], answer: Cb, wrong: [Sy, So] },
    { seq: [So, So, Tg, So, So], answer: Tg, wrong: [So, Cb] },
  ];

  const patternEl = document.getElementById('pattern');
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

  function start() {
    rounds = shuffle([...LEVELS]).slice(0, ROUNDS_PER_GAME);
    current = 0;
    winEl.hidden = true;
    patternEl.hidden = false;
    optionsEl.hidden = false;
    renderRound();
  }

  function renderRound() {
    const lvl = rounds[current];
    solved = false;
    actionsEl.hidden = true;
    actionsEl.innerHTML = '';

    // النمط + الخانة الفاضية في الآخر
    patternEl.innerHTML = '';
    lvl.seq.forEach((it) => {
      const cell = document.createElement('div');
      cell.className = 'pat-cell';
      cell.setAttribute('role', 'img');
      cell.setAttribute('aria-label', label(it));
      cell.innerHTML = shapeSvg(it);
      patternEl.appendChild(cell);
    });
    const blank = document.createElement('div');
    blank.className = 'pat-cell blank';
    blank.id = 'blank';
    blank.setAttribute('role', 'img');
    blank.setAttribute('aria-label', 'مكان فاضي');
    patternEl.appendChild(blank);

    // الاختيارات بترتيب عشوائي
    optionsEl.innerHTML = '';
    shuffle([lvl.answer, ...lvl.wrong]).forEach((it) => {
      const btn = document.createElement('button');
      btn.className = 'pat-opt';
      btn.setAttribute('aria-label', label(it));
      btn.innerHTML = shapeSvg(it);
      btn.addEventListener('click', () => choose(btn, it));
      optionsEl.appendChild(btn);
    });
  }

  function clearMarks() {
    optionsEl.querySelectorAll('.pat-opt').forEach((b) => b.classList.remove('selected', 'retry'));
  }

  function choose(btn, it) {
    if (solved) return;
    const lvl = rounds[current];
    clearMarks();
    actionsEl.innerHTML = '';

    if (same(it, lvl.answer)) {
      solved = true;
      btn.classList.add('selected');
      optionsEl.querySelectorAll('.pat-opt').forEach((b) => (b.disabled = true));

      const blank = document.getElementById('blank');
      blank.classList.remove('blank');
      blank.classList.add('filled');
      blank.setAttribute('aria-label', label(it));
      blank.innerHTML = shapeSvg(it);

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
    patternEl.hidden = true;
    optionsEl.hidden = true;
    actionsEl.hidden = true;
    winEl.hidden = false;
    try { addStars(POINTS); } catch (e) { console.error(e); }
  }

  againBtn.addEventListener('click', start);
  start();
})();