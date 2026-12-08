const icons = {
  story: `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="9" y="9" width="30" height="8" rx="3" fill="#7a9ab8"/>
      <rect x="9" y="20" width="22" height="8" rx="3" fill="#f2d281"/>
      <rect x="9" y="31" width="26" height="8" rx="3" fill="#a8d5b5"/>
    </svg>`,

  memory: `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="8" y="10" width="20" height="26" rx="5" fill="#7a9ab8"/>
      <rect x="22" y="17" width="18" height="24" rx="5" fill="#f2d281"/>
      <circle cx="31" cy="29" r="3" fill="#fff"/>
    </svg>`,

  feelings: `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="15" fill="#f2d281"/>
      <circle cx="15.5" cy="27" r="2.6" fill="#f0b8b0" opacity=".8"/>
      <circle cx="32.5" cy="27" r="2.6" fill="#f0b8b0" opacity=".8"/>
      <circle cx="19" cy="21" r="1.8" fill="#2f4057"/>
      <circle cx="29" cy="21" r="1.8" fill="#2f4057"/>
      <path d="M18 27 Q24 33 30 27" fill="none" stroke="#2f4057" stroke-width="2" stroke-linecap="round"/>
    </svg>`,

  differences: `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="7" y="11" width="15" height="26" rx="4" fill="#c5d5e6"/>
      <rect x="26" y="11" width="15" height="26" rx="4" fill="#c5d5e6"/>
      <circle cx="33.5" cy="26" r="4" fill="none" stroke="#f08a5a" stroke-width="2.5"/>
    </svg>`,

  pattern: `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="13" cy="26" r="6" fill="#7a9ab8"/>
      <rect x="19" y="20" width="12" height="12" rx="3" fill="#f2d281"/>
      <polygon points="31,32 36,21 41,32" fill="#a8d5b5" stroke="#a8d5b5" stroke-width="2" stroke-linejoin="round"/>
    </svg>`,

  puzzle: `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="9" y="9" width="14" height="14" rx="4" fill="#a8d5b5"/>
      <rect x="25" y="9" width="14" height="14" rx="4" fill="#c9bfe3"/>
      <rect x="9" y="25" width="14" height="14" rx="4" fill="#f2d281"/>
      <rect x="26" y="26" width="12" height="12" rx="3" fill="#fff" stroke="#7a9ab8" stroke-width="2" stroke-dasharray="2 3"/>
    </svg>`,
};

const games = [
  { title: 'رتب الحكايه', sub: 'رتب حكايتك عشان تكون جمله', icon: icons.story, link: 'hekaya.html' },
  { title: 'لعبة الذاكرة', sub: 'اقلب الكروت وطابق المتشابه', icon: icons.memory, link: 'memory.html' },
  { title: 'حاسس بإيه؟', sub: 'اختر الشعور المناسب للوجه', icon: icons.feelings, link: 'feelings.html' },
  { title: 'أوجد الاختلافات', sub: 'لاقي الفرق بين الصورتين', icon: icons.differences, link: 'differences.html' },
  { title: 'رتّب النمط', sub: 'كمّل الشكل الناقص', icon: icons.pattern, link: 'pattern.html' },
  { title: 'بازل الصورة', sub: 'ركّب الصورة من القطع', icon: icons.puzzle, link: 'puzzle.html' },
];

const chevronSvg = `
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M15 6l-6 6 6 6" />
  </svg>`;

const list = document.getElementById('games');

games.forEach((g) => {
  const a = document.createElement('a');
  a.className = 'menu-row';
  a.href = g.link;
  a.innerHTML = `
    <span class="menu-icon" aria-hidden="true">${g.icon}</span>
    <span class="menu-text">
      <span class="menu-title">${g.title}</span>
      <span class="menu-sub">${g.sub}</span>
    </span>
    <span class="chevron">${chevronSvg}</span>`;
  list.appendChild(a);
});