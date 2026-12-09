(function () {
const arNum = (n) => Number(n).toLocaleString('ar-EG');

// ====== البيانات ======
const data = getData();
const child = { name: data.name, stars: data.stars, streak: data.streak };
const levels = { current: data.level, total: MAX_LEVEL, points: data.points, goal: LEVEL_GOAL };

const challengeDone = Math.min(data.daily.done, DAILY_TARGET);
const challengeProgress = Math.round((challengeDone / DAILY_TARGET) * 100);

const sections = [
  { title: 'تعلّم', sub: 'قراءة وكتابة وفهم، خطوة بخطوة', icon: '📚', link: 'reading.html' },
  { title: 'مواقف اجتماعية', sub: 'تدرّب على التصرف الهادئ مع الآخرين', icon: '🤝', link: 'social.html' },
  { title: 'أتعلّم الصلاة', sub: 'تعرّف على خطوات الصلاة بالصوت والصورة', icon: '🕌', link: 'prayer.html' },
  { title: 'ركن الهدوء', sub: 'لحظات تنفّس واسترخاء', icon: '🧘', link: 'calm.html' },
  { title: 'إنجازاتي', sub: 'نجومك ومكافآتك على تقدّمك', icon: '🏆', link: 'achievements.html' },
  { title: 'العب', sub: 'ألعاب هادئة للتركيز والذاكرة', icon: '🎮', link: 'games.html' },
];

const chevronSvg = `
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M15 6l-6 6 6 6" />
  </svg>`;

// ====== الهيدر ======
document.getElementById('childName').textContent = child.name;
document.getElementById('stars').textContent = arNum(child.stars);
document.getElementById('streak').textContent = arNum(child.streak);

// ====== مساري ======
const path = document.getElementById('path');
const pct = Math.min(100, Math.round((levels.points / levels.goal) * 100));

for (let n = 1; n <= levels.total; n++) {
  if (n > 1) {
    const line = document.createElement('span');
    line.className = 'line' + (n <= levels.current ? ' done' : '');

    if (n === levels.current + 1) {
      line.style.background =
        `linear-gradient(to left, var(--primary-dark) ${pct}%, #c5d3e3 ${pct}%)`;
    }
    path.appendChild(line);
  }
  const node = document.createElement('span');
  node.className = 'node';
  if (n < levels.current) node.classList.add('done');
  if (n === levels.current) node.classList.add('current');
  node.textContent = arNum(n);
  path.appendChild(node);
}

const atMax = levels.current >= levels.total;
document.getElementById('levelText').textContent = atMax
  ? 'وصلت لأعلى مستوى 🎉'
  : `المستوى ${arNum(levels.current)} ← ${arNum(levels.current + 1)}`;
document.getElementById('pointsText').textContent = atMax
  ? `${arNum(levels.goal)} نقطة`
  : `${arNum(levels.points)} / ${arNum(levels.goal)} نقطة للمستوى ${arNum(levels.current + 1)}`;
document.getElementById('remainingText').textContent = atMax
  ? ''
  : `باقي ${arNum(Math.max(0, levels.goal - levels.points))} نقطة`;

// ====== الأقسام ======
const sectionsBox = document.getElementById('sections');
sections.forEach((s) => {
  const a = document.createElement('a');
  a.className = 'sec-row';
  a.href = s.link;
  a.innerHTML = `
    <span class="sec-thumb" aria-hidden="true">${s.icon}</span>
    <span class="sec-text">
      <span class="sec-title">${s.title}</span>
      <span class="sec-sub">${s.sub}</span>
    </span>
    <span class="chevron">${chevronSvg}</span>`;
  sectionsBox.appendChild(a);
});

// ====== تحدي اليوم ======
document.getElementById('challengeBar').style.width = challengeProgress + '%';
if (challengeDone >= DAILY_TARGET) {
  document.getElementById('challengeText').textContent = 'أحسنت! خلّصت تحدي اليوم 🎉';
}
document.getElementById('continueBtn').addEventListener('click', () => {
  window.location.href = 'learn.html';
});

//  حدّث الصفحة عشان الأرقام الجديدة تظهر
window.addEventListener('pageshow', (e) => {
  if (e.persisted) location.reload();
});
})();

const menuBtn = 
document.getElementById("menuBtn");
const menuDropdown = 
document.getElementById("menuDropdown");

if (menuBtn && menuDropdown) {
  menuBtn.addEventListener("click", function ()
   {
    menuDropdown.classList.toggle("show");
  });
}