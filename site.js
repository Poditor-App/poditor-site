document.documentElement.classList.add('js');
// Year in the footer
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Light and dark mode. With no choice saved the page follows the system setting.
// Picking the mode the system already uses clears the choice, so it follows the system again.
const THEME_KEY = 'poditor.site.theme';
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
const themeButton = document.querySelector('.theme-toggle');
const darkSources = [...document.querySelectorAll('source[media*="prefers-color-scheme"], meta[name="theme-color"]')];
darkSources.forEach((el) => { el.dataset.media = el.media; });
let theme = null;
try { const t = localStorage.getItem(THEME_KEY); if (t === 'light' || t === 'dark') theme = t; } catch { /* storage blocked */ }
const isDark = () => (theme ? theme === 'dark' : systemDark.matches);
const applyTheme = () => {
  const dark = isDark();
  if (theme) document.documentElement.dataset.theme = theme;
  else delete document.documentElement.dataset.theme;
  // Screenshots, logos and the browser bar colour pick their dark version from the media query,
  // so point those at the chosen mode when the visitor has picked one.
  darkSources.forEach((el) => {
    const wantsDark = el.dataset.media.includes('dark');
    el.media = theme ? (wantsDark === dark ? 'all' : 'not all') : el.dataset.media;
  });
  if (themeButton) {
    const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
    themeButton.setAttribute('aria-label', label);
    themeButton.title = label;
  }
};
themeButton?.addEventListener('click', () => {
  const next = isDark() ? 'light' : 'dark';
  theme = (next === 'dark') === systemDark.matches ? null : next;
  try {
    if (theme) localStorage.setItem(THEME_KEY, theme);
    else localStorage.removeItem(THEME_KEY);
  } catch { /* storage blocked: the choice lasts for this page only */ }
  applyTheme();
});
systemDark.addEventListener('change', applyTheme);
applyTheme();

// Top bar border once the page scrolls
const header = document.querySelector('header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Start each section's icon animation when it scrolls into view,
// and highlight that section in the top bar.
const links = new Map([...document.querySelectorAll('nav.sections a')].map((a) => [a.hash.slice(1), a]));
const seen = new IntersectionObserver((entries) => {
  for (const e of entries) {
    e.target.classList.toggle('in', e.isIntersecting);
    if (e.isIntersecting) e.target.classList.add('seen');
  }
}, { threshold: 0.2 });
const current = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    links.forEach((a) => a.classList.remove('active'));
    links.get(e.target.id)?.classList.add('active');
  }
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('.feature, .flow').forEach((s) => { seen.observe(s); current.observe(s); });
document.querySelectorAll('.why').forEach((s) => seen.observe(s));
const hero = document.querySelector('.hero');
if (hero) new IntersectionObserver(([e]) => { if (e.isIntersecting) links.forEach((a) => a.classList.remove('active')); }, { rootMargin: '-45% 0px -50% 0px' }).observe(hero);

// Title picker demo: picking an option fills the final title, and the counter follows edits.
const final = document.getElementById('final');
const count = document.getElementById('count');
if (final && count) {
  const max = 70;
  const update = () => {
    count.textContent = final.value.length;
    count.parentElement.classList.toggle('over', final.value.length > max);
  };
  document.querySelectorAll('.opt').forEach((opt) => {
    const text = opt.querySelector('span').textContent;
    opt.querySelector('em').textContent = text.length;
    opt.querySelector('input').addEventListener('change', () => { final.value = text; update(); });
  });
  final.addEventListener('input', update);
  update();
}
