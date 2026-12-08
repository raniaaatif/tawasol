// ======  ( الإعدادات ) ======
const LEVEL_GOAL = 60;    // نقاط كل مستوى
const MAX_LEVEL = 5;      // عدد المستويات
const DAILY_TARGET = 3;   // عدد الأنشطة في تحدي اليوم
const DAILY_BONUS = 10;   // نقاط التحدي لما يخلص

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

const DEFAULTS = {
  name: 'حمزه',
  stars: 120,
  streak: 5,
  level: 3,
  points: 38,
  daily: { date: '', done: 0, rewarded: false },
};

// بتنقل الطفل للمستوى الجاي لما النقاط توصل الهدف
function normalize(data) {
  while (data.points >= LEVEL_GOAL && data.level < MAX_LEVEL) {
    data.points -= LEVEL_GOAL;
    data.level += 1;
  }
  if (data.level >= MAX_LEVEL) data.points = Math.min(data.points, LEVEL_GOAL);
  return data;
}

function getData() {
  let data;
  try {
    data = { ...DEFAULTS, ...JSON.parse(localStorage.getItem('tawasol')) };
  } catch {
    data = { ...DEFAULTS };
  }
  // يوم جديد = تحدي جديد
  if (!data.daily || data.daily.date !== todayKey()) {
    data.daily = { date: todayKey(), done: 0, rewarded: false };
  }
  return normalize(data);
}

function saveData(data) {
  try {
    localStorage.setItem('tawasol', JSON.stringify(data));
  } catch {}
}

// بتتنادى مع كل إجابة صح: نجوم + نقاط مستوى + نشاط في تحدي اليوم
function addStars(n) {
  const data = getData();
  data.stars += n;
  data.points += n;
  data.daily.done += 1;

  if (data.daily.done >= DAILY_TARGET && !data.daily.rewarded) {
    data.daily.rewarded = true; // المكافأة مرة واحدة في اليوم
    data.stars += DAILY_BONUS;
    data.points += DAILY_BONUS;
  }

  normalize(data);
  saveData(data);
  return data;
}