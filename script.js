// ✏️ 여기만 수정하면 사이트 내용이 바뀝니다 (샘플 값)
const profile = {
  name: '홍길동',
  role: '프론트엔드 개발자',
  tagline: '사용자 경험을 소중히 여기는 개발자입니다.',
  about:
    '안녕하세요! 웹의 작은 디테일까지 신경 쓰는 프론트엔드 개발자 홍길동입니다. ' +
    '깔끔하고 접근성 좋은 인터페이스를 만드는 것을 좋아합니다. ' +
    '새로운 기술을 배우고 나누는 일에 즐거움을 느낍니다.',
  skills: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'Git', 'React', 'TypeScript', 'Figma'],
  projects: [
    { title: '프로젝트 하나', desc: '프로젝트에 대한 간단한 설명을 적어주세요.', tags: ['HTML', 'CSS', 'JS'], link: '#' },
    { title: '프로젝트 둘', desc: '해결한 문제와 결과를 한두 줄로 소개해요.', tags: ['React', 'Tailwind'], link: '#' },
    { title: '프로젝트 셋', desc: '여러분의 포트폴리오 작품을 여기에 추가하세요.', tags: ['TypeScript'], link: '#' },
  ],
  email: 'hello@example.com',
  github: 'https://github.com/',
};

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Render content
$('nav-logo').textContent = profile.name;
$('hero-name').textContent = profile.name;
$('hero-role').textContent = profile.role;
$('hero-tagline').textContent = profile.tagline;
$('about-text').textContent = profile.about;
$('avatar').textContent = profile.name.charAt(0);
$('footer-name').textContent = profile.name;
$('year').textContent = new Date().getFullYear();
$('contact-email').textContent = profile.email;
$('contact-email').href = 'mailto:' + profile.email;
$('contact-github').href = profile.github;
document.title = `${profile.name} | ${profile.role}`;

$('skills-list').innerHTML = profile.skills
  .map((s) => `<div class="card px-4 py-5 text-center font-semibold">${esc(s)}</div>`)
  .join('');

$('projects-list').innerHTML = profile.projects
  .map(
    (p) => `
  <a href="${esc(p.link)}" target="_blank" rel="noopener" class="card block p-6">
    <h3 class="text-xl font-bold text-slate-900 dark:text-white">${esc(p.title)}</h3>
    <p class="mt-3 text-sm leading-relaxed">${esc(p.desc)}</p>
    <div class="mt-4 flex flex-wrap gap-2">
      ${p.tags.map((t) => `<span class="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">${esc(t)}</span>`).join('')}
    </div>
  </a>`
  )
  .join('');

// Theme
const root = document.documentElement;
const saved = localStorage.getItem('theme');
if (saved === 'dark' || (!saved && matchMedia('(prefers-color-scheme: dark)').matches)) root.classList.add('dark');
const toggleTheme = () => {
  root.classList.toggle('dark');
  localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
};
$('theme-toggle').addEventListener('click', toggleTheme);
$('theme-toggle-m').addEventListener('click', toggleTheme);

// Mobile menu
const menu = $('mobile-menu');
$('menu-btn').addEventListener('click', () => menu.classList.toggle('hidden'));
menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => menu.classList.add('hidden')));

// Reveal on scroll
const revealObs = new IntersectionObserver(
  (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } }),
  { threshold: 0.1 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));

// Active nav link
const links = document.querySelectorAll('.nav-link');
const sectionObs = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  }),
  { rootMargin: '-40% 0px -55% 0px' }
);
document.querySelectorAll('main section[id]').forEach((s) => sectionObs.observe(s));
