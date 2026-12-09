
// ===== Daily Activity =====

// بيانات تجريبية للعرض
const dailyActivity = {
    lessons: 3,
    games: 2,
    stars: 60,
    minutes: 45,
    completed: 3,
    target: 4
};

// تحديث الأرقام
document.getElementById("lessonsCount").textContent =
    dailyActivity.lessons;

document.getElementById("gamesCount").textContent =
    dailyActivity.games;

document.getElementById("starsCount").textContent =
    dailyActivity.stars;

document.getElementById("minutesCount").textContent =
    dailyActivity.minutes;

// تحديث الهدف اليومي
const percentage = Math.min(
    (dailyActivity.completed / dailyActivity.target) * 100,
    100
);

document.getElementById("goalText").textContent =
    `${dailyActivity.completed} من ${dailyActivity.target}`;

document.getElementById("goalProgress").style.width =
    percentage + "%";

document.getElementById("goalMessage").textContent =
    percentage === 100
    ? "رائع! حققت هدفك اليومي 🎉"
    : "استمر! أنت قريب من تحقيق هدفك 🌟";
