const themeToggle = document.querySelector('.theme-toggle');
const root = document.documentElement;

function isDark() {
  return root.dataset.theme === 'dark';
}

function updateThemeToggle() {
  themeToggle.setAttribute('aria-pressed', String(isDark()));
}

themeToggle.addEventListener('click', () => {
  const theme = isDark() ? 'light' : 'dark';
  root.dataset.theme = theme;
  try {
    localStorage.setItem('theme', theme);
  } catch {}
  updateThemeToggle();
});

updateThemeToggle();
themeToggle.hidden = false;

function redirectMovedSection() {
  if (!document.querySelector('.intro')) return;

  const { hash } = location;
  if (['#experience', '#education', '#teaching', '#honors', '#cv'].includes(hash)) {
    location.replace('cv.html' + hash);
  } else if (hash === '#presentations') {
    location.replace('research.html#presentations');
  } else if (hash === '#tools') {
    location.replace('tools.html');
  }
}

redirectMovedSection();
window.addEventListener('hashchange', redirectMovedSection);
