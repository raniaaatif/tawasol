(function () {
  // 8 أشكال × 2 = 16 كارت (شبكة 4×4)
  const SYMBOLS = [
    { name: 'نجمة',   color: '#f2d281', shape: '<polygon class="sym" points="20,4 24.7,14.5 36,15.8 27.5,23.5 29.9,34.7 20,29 10.1,34.7 12.5,23.5 4,15.8 15.3,14.5"/>' },
    { name: 'دائرة',  color: '#f4a58a', shape: '<circle class="sym" cx="20" cy="20" r="11"/>' },
    { name: 'مربع',   color: '#7a9ab8', shape: '<rect class="sym" x="9" y="9" width="22" height="22" rx="5"/>' },
    { name: 'مثلث',   color: '#a8d5b5', shape: '<polygon class="sym" points="20,8 32,31 8,31"/>' },
    { name: 'قلب',    color: '#f0b8c8', shape: '<path class="sym" d="M20 33 C8 24 6 16 11 11 C15 7.5 19 9.5 20 13 C21 9.5 25 7.5 29 11 C34 16 32 24 20 33 Z"/>' },
    { name: 'معين',   color: '#c9bfe3', shape: '<polygon class="sym" points="20,5 33,20 20,35 7,20"/>' },
    { name: 'علامة +', color: '#8fc9c4', shape: '<path class="sym" d="M16 7h8v9h9v8h-9v9h-8v-9H7v-8h9z"/>' },
    { name: 'حلقة',   color: '#e8b86d', shape: '<circle class="sym ring" cx="20" cy="20" r="10"/>' },
  ];

  const MISMATCH_DELAY = 1000; 
  const POINTS = 10;

  const grid = document.getElementById('grid');
  const win = document.getElementById('win');
  const againBtn = document.getElementById('again');

  let first = null;
  let locked = false;
  let matchedCount = 0;

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function start() {
    grid.innerHTML = '';
    win.hidden = true;
    first = null;
    locked = false;
    matchedCount = 0;

    const deck = shuffle([...SYMBOLS, ...SYMBOLS].map((s, i) => ({ ...s, id: i })));

    deck.forEach((s) => {
      const card = document.createElement('button');
      card.className = 'mem-card';
      card.style.setProperty('--c', s.color);
      card.setAttribute('aria-label', 'كارت مقلوب');
      card.dataset.name = s.name;
      card.innerHTML = `<svg viewBox="0 0 40 40" aria-hidden="true">${s.shape}</svg>`;
      card.addEventListener('click', () => flip(card));
      grid.appendChild(card);
    });
  }

  function flip(card) {
    if (locked || card === first || card.classList.contains('matched')) return;

    card.classList.add('flipped');
    card.setAttribute('aria-label', card.dataset.name);

    if (!first) {
      first = card;
      return;
    }

    if (first.dataset.name === card.dataset.name) {
      // تطابق
      [first, card].forEach((c) => {
        c.classList.remove('flipped');
        c.classList.add('matched');
        c.disabled = true;
      });
      first = null;
      matchedCount += 2;
      if (matchedCount === SYMBOLS.length * 2) finish();
    } else {
      // مش متطابقين: نقلبهم تاني بهدوء
      locked = true;
      const a = first;
      first = null;
      setTimeout(() => {
        [a, card].forEach((c) => {
          c.classList.remove('flipped');
          c.setAttribute('aria-label', 'كارت مقلوب');
        });
        locked = false;
      }, MISMATCH_DELAY);
    }
  }

  function finish() {
    setTimeout(() => {
      win.hidden = false;
      win.scrollIntoView({ behavior: 'smooth', block: 'center' });
      try { addStars(POINTS); } catch (e) { console.error(e); }
    }, 500);
  }

  againBtn.addEventListener('click', start);
  start();
})();