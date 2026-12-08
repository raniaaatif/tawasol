const questions = [
  {
    sentence: 'ذهبت سلمى إلى الحديقة مع أمها، ولعبت بالكرة.',
    question: 'أين ذهبت سلمى؟',
    choices: ['الحديقة', 'المدرسة'],
    answer: 0,
  },
  {
    sentence: 'أكل أحمد تفاحة حمراء بعد الغداء.',
    question: 'ماذا أكل أحمد؟',
    choices: ['تفاحة', 'موزة'],
    answer: 0,
  },
];

const POINTS = '١٠';
let current = 0;
let solved = false;

const sentenceEl = document.getElementById('sentence');
const questionEl = document.getElementById('question');
const choicesEl = document.getElementById('choices');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('nextBtn');

function render() {
  const q = questions[current];
  solved = false;

  sentenceEl.textContent = q.sentence;
  questionEl.textContent = q.question;
  feedbackEl.hidden = true;
  nextBtn.disabled = true;
  choicesEl.innerHTML = '';

  q.choices.forEach((text, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice';
    btn.textContent = text;
    btn.addEventListener('click', () => choose(btn, i));
    choicesEl.appendChild(btn);
  });
}

function choose(btn, index) {
  if (solved) return;
  const q = questions[current];

  choicesEl.querySelectorAll('.choice').forEach((c) => c.classList.remove('selected', 'retry'));

  if (index === q.answer) {
    solved = true;
    btn.classList.add('selected');
    feedbackEl.className = 'feedback';
    feedbackEl.textContent = `إجابة صحيحة! +${POINTS} نجمة`;
    feedbackEl.hidden = false;
    nextBtn.disabled = false;
      addStars(10); // ← السطر الجديد
  } else {
    // رسالة هادية من غير ضغط على الطفل
    btn.classList.add('retry');
    feedbackEl.className = 'feedback try';
    feedbackEl.textContent = 'قريب! جرّب مرة تانية';
    feedbackEl.hidden = false;
  }
}

nextBtn.addEventListener('click', () => {
  current++;
  if (current >= questions.length) {
    window.location.href = 'learn.html'; // خلّصت الأسئلة
  } else {
    render();
  }
});

render();