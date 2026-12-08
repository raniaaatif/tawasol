(function () {
  const FACE_COLOR = '#f3d587';
  const DARK = '#3d4f65';
  const CHEEK = '<circle cx="62" cy="110" r="9" fill="#f0a98f" opacity=".55"/><circle cx="138" cy="110" r="9" fill="#f0a98f" opacity=".55"/>';
  const EYES = '<circle cx="80" cy="90" r="6" fill="' + DARK + '"/><circle cx="120" cy="90" r="6" fill="' + DARK + '"/>';

  const FACES = {
    // وش هادي قبل ما الطفل يختار
    'محايد': EYES + CHEEK +
      '<path d="M84 120 L116 120" fill="none" stroke="' + DARK + '" stroke-width="5" stroke-linecap="round"/>',

    'فرحان': EYES + CHEEK +
      '<path d="M76 108 Q100 136 124 108" fill="none" stroke="' + DARK + '" stroke-width="5" stroke-linecap="round"/>',

    'زعلان': '<path d="M66 76 L92 66 M134 76 L108 66" stroke="' + DARK + '" stroke-width="5" stroke-linecap="round"/>' +
      EYES + CHEEK +
      '<path d="M124 100 Q131 111 124 116 Q117 111 124 100 Z" fill="#9db9d6"/>' +
      '<path d="M80 126 Q100 106 120 126" fill="none" stroke="' + DARK + '" stroke-width="5" stroke-linecap="round"/>',

    'خايف': '<path d="M66 70 Q80 58 94 70 M106 70 Q120 58 134 70" fill="none" stroke="' + DARK + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="80" cy="90" r="10" fill="#fff" stroke="' + DARK + '" stroke-width="3"/>' +
      '<circle cx="120" cy="90" r="10" fill="#fff" stroke="' + DARK + '" stroke-width="3"/>' +
      '<circle cx="80" cy="90" r="3.5" fill="' + DARK + '"/><circle cx="120" cy="90" r="3.5" fill="' + DARK + '"/>' +
      '<ellipse cx="100" cy="124" rx="8" ry="11" fill="' + DARK + '"/>',

    'غضبان': '<path d="M64 70 L92 84 M136 70 L108 84" stroke="' + DARK + '" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="80" cy="94" r="5.5" fill="' + DARK + '"/><circle cx="120" cy="94" r="5.5" fill="' + DARK + '"/>' +
      CHEEK +
      '<path d="M80 126 Q100 110 120 126" fill="none" stroke="' + DARK + '" stroke-width="5" stroke-linecap="round"/>',
  };

  // كل شعور: يوديه فين + الرسالة + اسم الزرار
  
  const FEELINGS = [
  { name: 'فرحان', go: 'games.html', msg: 'حلو أوي! يلا نلعب شوية', btn: 'يلا نلعب' },
  { name: 'زعلان', go: 'calm.html',  msg: 'ولا يهمك، تعال نرتاح شوية في ركن الهدوء', btn: 'يلا نرتاح' },
  { name: 'خايف',  go: 'calm.html',  msg: 'إنت في أمان، تعال نتنفس بهدوء مع بعض', btn: 'يلا نتنفس' },
  { name: 'غضبان', go: 'calm.html',  msg: 'ده طبيعي، تعال نهدّى مع بعض في ركن الهدوء', btn: 'يلا نهدّى' },
];

  const faceEl = document.getElementById('face');
  const optionsEl = document.getElementById('options');
  const actionsEl = document.getElementById('actions');

  function drawFace(name) {
    faceEl.innerHTML =
      '<span class="feel-dot"></span>' +
      '<svg viewBox="0 0 200 200" aria-hidden="true">' +
      '<ellipse cx="100" cy="172" rx="62" ry="6" fill="#c7d6e8"/>' +
      '<circle cx="100" cy="95" r="60" fill="' + FACE_COLOR + '"/>' +
      FACES[name] + '</svg>';
  }

  function saveFeeling(name) {
    
    try {
      const log = JSON.parse(localStorage.getItem('tawasol_feelings')) || [];
      log.push({ feeling: name, level: null, time: new Date().toISOString() });
      localStorage.setItem('tawasol_feelings', JSON.stringify(log));
    } catch (e) {
      console.error(e);
    }
  }

  function clearMarks() {
    optionsEl.querySelectorAll('.feel-opt').forEach((b) => b.classList.remove('selected'));
  }

  function choose(btn, f) {
    clearMarks();
    btn.classList.add('selected');
    drawFace(f.name); // الوش يتغير حسب اللي اختاره
    saveFeeling(f.name);

    actionsEl.innerHTML = '';

    const msg = document.createElement('p');
    msg.className = 'feel-msg';
    msg.textContent = f.msg;

    const go = document.createElement('a');
    go.className = 'pill';
    go.href = f.go;
    go.textContent = f.btn;

    const retry = document.createElement('button');
    retry.className = 'pill';
    retry.textContent = 'جرّب تاني';
    retry.addEventListener('click', () => {
      clearMarks();
      drawFace('محايد');
      actionsEl.hidden = true;
      actionsEl.innerHTML = '';
    });

    actionsEl.append(msg, go, retry);
    actionsEl.hidden = false;
  }

  function init() {
    drawFace('محايد');
    optionsEl.innerHTML = '';
    FEELINGS.forEach((f) => {
      const btn = document.createElement('button');
      btn.className = 'feel-opt';
      btn.textContent = f.name;
      btn.addEventListener('click', () => choose(btn, f));
      optionsEl.appendChild(btn);
    });
  }

  init();
})();