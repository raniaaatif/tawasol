(function () {
  const POINTS = 10;
  const ROUNDS = 3;

  const STORIES = [
    ['صاحبي كان زعلان', 'سألته مالك؟', 'رجعنا أصحاب'],
    ['صحيت الصبح', 'لبست هدومي', 'رحت المدرسة'],
    ['زرعت بذرة', 'سقيتها كل يوم', 'طلعت وردة حلوة'],
    ['جعت جدًا', 'فتحت التلاجة', 'أكلت سندوتش'],
    ['نزل المطر', 'فتحت الشمسية', 'وصلت البيت'],
  ];

  const PLAY_COLORS   = ['hk-orange', 'hk-blue', 'hk-yellow'];
  const RESULT_COLORS = ['hk-yellow', 'hk-blue', 'hk-orange'];

  const titleEl = document.getElementById('title');
  const hintEl = document.getElementById('hint');
  const cardsEl = document.getElementById('cards');
  const finalEl = document.getElementById('final');
  const nextBtn = document.getElementById('next');

  let rounds = [];
  let current = 0;
  let expected = 0;
  let solved = false;

  const digits = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function shuffledPositions(n) {
    const idx = [...Array(n).keys()];
    do { shuffle(idx); } while (idx.every((v, i) => v === i));
    return idx;
  }

  function start() {
    rounds = shuffle([...STORIES]).slice(0, ROUNDS);
    current = 0;
    renderRound();
  }

  function renderRound() {
    const story = rounds[current];
    expected = 0;
    solved = false;

    titleEl.textContent = 'رتّب الحكاية';
    hintEl.textContent = 'اضغط بالترتيب الصح';
    finalEl.hidden = true;
    nextBtn.hidden = true;
    cardsEl.hidden = false;
    cardsEl.innerHTML = '';

    shuffledPositions(story.length).forEach((pos) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hk-card ' + PLAY_COLORS[pos % 3];
      btn.textContent = story[pos];
      btn.addEventListener('click', () => choose(btn, pos));
      cardsEl.appendChild(btn);
    });
  }

  function choose(btn, pos) {
    if (solved || btn.disabled) return;
    const story = rounds[current];

    if (pos === expected) {
      expected++;
      btn.disabled = true;
      btn.classList.add('done');
      btn.dataset.n = digits(expected);
      if (expected === story.length) {
        solved = true;
        setTimeout(showResult, 700);
      }
    } else {
      btn.classList.remove('shake');
      void btn.offsetWidth;
      btn.classList.add('shake');
    }
  }

  function showResult() {
    const story = rounds[current];

    titleEl.textContent = 'الحكاية بالترتيب';
    hintEl.textContent = 'برافو عليك';
    cardsEl.hidden = true;

    finalEl.innerHTML = '';
    story.forEach((text, i) => {
      const d = document.createElement('div');
      d.className = 'hk-card hk-static ' + RESULT_COLORS[i % 3];
      d.dataset.n = digits(i + 1);
      d.textContent = text;
      finalEl.appendChild(d);
    });
    finalEl.hidden = false;

    const last = current === rounds.length - 1;
    nextBtn.textContent = last ? 'العب تاني' : 'التالي';
    nextBtn.hidden = false;

    if (last) {
      try { addStars(POINTS); } catch (e) { console.error(e); }
    }
  }

  nextBtn.addEventListener('click', () => {
    if (current === rounds.length - 1) start();
    else { current++; renderRound(); }
  });

  start();
})();