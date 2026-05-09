const themeToggle = document.getElementById('themeToggle');

function updateTheme(isDark) {
  document.documentElement.classList.toggle('dark', isDark);
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  themeToggle.textContent = isDark ? 'Switch to Light' : 'Switch to Dark';
}

const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const initialDark = savedTheme ? savedTheme === 'dark' : prefersDark;
updateTheme(initialDark);

themeToggle.addEventListener('click', () => {
  updateTheme(!document.documentElement.classList.contains('dark'));
});
