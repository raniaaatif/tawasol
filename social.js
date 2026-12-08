(function () {
  // good: true = التصرف الهادي الصح | feedback: الرسالة اللي تظهر بعد الاختيار
  const scenarios = [
    {
      text: 'صاحبك بيضحك عليك\nوبيتريق عليك قدام الناس.',
      options: [
        { text: 'أقول له بهدوء:\nكلامك بيزعّلني، بلاش تقوله', good: true,
          feedback: 'صح! لما تقول لصاحبك بهدوء إن كلامه بيزعّلك، بتخليه يفهم من غير خناق.' },
        { text: 'أسكت ومقولوش حاجة', good: false,
          feedback: 'السكوت ساعات بيخلّي الزعل جواك. الأحسن تقول اللي حاسس بيه بهدوء.' },
        { text: 'أرد عليه بنفس الأسلوب', good: false,
          feedback: 'لو رديت بنفس الأسلوب المشكلة ممكن تكبر. جرّب تقول له بهدوء إنك اتضايقت.' },
      ],
    },
    {
      text: 'زميلك أخد لعبتك\nمن غير ما يستأذن.',
      options: [
        { text: 'أقول له: ممكن ترجّعلي اللعبة من فضلك؟', good: true,
          feedback: 'صح! الطلب بهدوء وأدب بيخلّي صاحبك يسمعك ويرجّع اللعبة.' },
        { text: 'أشدّها منه بسرعة', good: false,
          feedback: 'الشدّ ممكن يزعّله ويعمل خناقة. جرّب تطلبها بالكلام.' },
        { text: 'أزعل وأمشي من غير ما أتكلم', good: false,
          feedback: 'صاحبك مش هيعرف إنك اتضايقت. قول له بهدوء إنك عايز لعبتك.' },
      ],
    },
    {
      text: 'نفسك تلعب مع الأولاد\nفي الفسحة.',
      options: [
        { text: 'أقف بعيد وأستنى حد يكلمني', good: false,
          feedback: 'ممكن مياخدوش بالهم إنك عايز تلعب. جرّب تقول لهم بنفسك.' },
        { text: 'أقول لهم: ممكن ألعب معاكم؟', good: true,
          feedback: 'صح! السؤال البسيط ده بيفتح باب اللعب مع الأصحاب.' },
        { text: 'أدخل اللعب من غير ما أقول حاجة', good: false,
          feedback: 'الأحسن تستأذنهم الأول، عشان يعرفوا إنك عايز تلعب معاهم.' },
      ],
    },
    {
      text: 'حد زقّك بالغلط\nفي الطابور.',
      options: [
        { text: 'أزقّه أنا كمان', good: false,
          feedback: 'ده ممكن يعمل خناقة. الزقّة غالباً بتبقى بالغلط.' },
        { text: 'أصرخ عليه', good: false,
          feedback: 'الصراخ بيخوّف اللي قدامك. جرّب تقول له بهدوء.' },
        { text: 'أقول له بهدوء:\nخلّي بالك لو سمحت', good: true,
          feedback: 'صح! كلمة هادية بتوصّل الرسالة من غير زعل.' },
      ],
    },
  ];

  const POINTS = 10;
  let current = 0;
  let solved = false;

  const counterEl = document.getElementById('counter');
  const scenarioEl = document.getElementById('scenarioText');
  const optionsEl = document.getElementById('options');
  const explainEl = document.getElementById('explain');
  const nextBtn = document.getElementById('nextBtn');

  const arNum = (n) => Number(n).toLocaleString('ar-EG');

  function render() {
    const s = scenarios[current];
    solved = false;

    counterEl.textContent = arNum(current + 1) + ' من ' + arNum(scenarios.length);
    scenarioEl.textContent = s.text;
    scenarioEl.style.whiteSpace = 'pre-line';
    explainEl.hidden = true;
    nextBtn.disabled = true;
    optionsEl.innerHTML = '';

    s.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'option';

      const num = document.createElement('span');
      num.className = 'num';
      num.textContent = arNum(i + 1);

      const label = document.createElement('span');
      label.textContent = opt.text;

      btn.appendChild(num);
      btn.appendChild(label);
      btn.addEventListener('click', () => choose(btn, opt));
      optionsEl.appendChild(btn);
    });
  }

  function choose(btn, opt) {
    if (solved) return;

    optionsEl.querySelectorAll('.option').forEach((o) => o.classList.remove('selected', 'retry'));

    explainEl.textContent = opt.feedback;
    explainEl.hidden = false;

    if (opt.good) {
      solved = true;
      btn.classList.add('selected');
      nextBtn.disabled = false;
      try { addStars(POINTS); } catch (e) { console.error(e); }
    } else {
      btn.classList.add('retry');
    }
  }

  nextBtn.addEventListener('click', () => {
    current++;
    if (current >= scenarios.length) {
      window.location.href = 'index.html';
    } else {
      render();
    }
  });

  render();
})();