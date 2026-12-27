export function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;
  
  if (!themeToggle) return;
  
  const iconMoon = themeToggle.querySelector('.icon-moon');
  const iconSun = themeToggle.querySelector('.icon-sun');

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('pratyush-portfolio-theme', theme);
    if (theme === 'light') {
      if (iconMoon) iconMoon.style.display = 'none';
      if (iconSun) iconSun.style.display = '';
    } else {
      if (iconMoon) iconMoon.style.display = '';
      if (iconSun) iconSun.style.display = 'none';
    }
  }

  // Init (default to simple light theme)
  const savedTheme = localStorage.getItem('pratyush-portfolio-theme') || 'light';
  setTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });
}
