// Year in the footer
document.getElementById('year').textContent = new Date().getFullYear();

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
