/* EDIT YOUR DETAILS HERE */
const links = { LinkedIn: 'https://www.linkedin.com/in/tejashri-t/', 
                GitHub: 'https://github.com/ttejashri', 
                Email: 'ttejashri246@gmail.com' };
const resume = 'Resume.pdf'; // e.g. 'resume.pdf'
const projects = [
  { name: 'PORTFOLIO', status: 'Active', desc: 'A personal portfolio website with a pastel pixel theme. It showcases my projects, tech stack, certifications and resume, with smooth section navigation and a cartoon avatar.', langs: 'HTML , CSS , JAVASCRIPT', repo: 'https://github.com/ttejashri/portfolio-teja' },
  { name: 'FULL STACK PROJECT', status: 'Not Started', desc: '', langs: '', repo: '' },
  { name: 'CYBERCRIME PORTAL', status: 'In Progress', desc: '', langs: 'HTML , CSS', repo: 'https://github.com/ttejashri/cybercrime-portal-teja' },
  { name: 'PERSONAL EXPENSE TRACKER', status: 'Completed', desc:'Full stack web app built with HTML, CSS, JAVASCRIPT, JAVA(SpringBoot) and MYSQL, with Chart.js graphs of spending by category.', langs: 'HTML , CSS , JAVASCRIPT , JAVA , SQL , FRAMEWORK , LIBRARY , DATABASE , SOFTWARE', repo:''}
];
const skills = ['HTML','CSS','JAVASCRIPT','PYTHON','JAVA'];
const certs = [
  { name: 'Foundational Course on machine learning and AI', by: 'CII 2026'},
  { name: 'C++ Course For Begineers', by: 'HCL GUVI 2026'},
  { name: 'Employability Skills', by: 'Wahwani foundation 2026'}
];

/* Helpers */
const $ = id => document.getElementById(id);
function el(tag, text, cls) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}
function linkTo(a, url) {
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener';
}

/* Sliding highlight on the top bar */
const nav = document.querySelector('nav');
const tabs = [...nav.querySelectorAll('a')];
function highlight(i) {
  nav.style.setProperty('--i', i);
  tabs.forEach((a, k) => k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
let lock = 0;
tabs.forEach((a, i) => a.addEventListener('click', () => { highlight(i); lock = Date.now() + 900; }));
addEventListener('scroll', () => {
  if (Date.now() < lock) return;
  let n = 0;
  tabs.forEach((a, i) => {
    if (i && document.querySelector(a.getAttribute('href')).getBoundingClientRect().top < innerHeight * 0.4) n = i;
  });
  highlight(n);
}, { passive: true });

/* LinkedIn, GitHub, Email buttons */
$('links').replaceChildren(...Object.entries(links).map(([label, value]) => {
  const e = el(value ? 'a' : 'span', label);
  if (value) linkTo(e, label === 'Email' ? 'mailto:' + value : value);
  return e;
}));

/* Resume */
if (resume) {
  $('cvmsg').textContent = 'Resume';
  document.querySelector('.cv').classList.add('has');
  $('cvget').disabled = false;
  $('cvget').onclick = () => {
    const a = el('a');
    a.href = resume;
    a.download = 'Resume.pdf';
    a.click();
  };
}

/* Projects */
$('status').hidden = true;
projects.forEach(p => {
  const card = el('article', null, 'proj');
  const head = el('div', null, 'head');
  const badge = el('span', p.status || '[Status]', 'status');
  badge.dataset.s = p.status;
  head.append(el('h3', p.name), badge);

  const tags = el('div', null, 'tags');
  (p.langs || '[Language 1], [Language 2]').split(',').forEach(s => tags.append(el('span', s.trim())));

  const src = el('a', 'Source code', 'src');
  if (p.repo) linkTo(src, p.repo);

  card.append(head, el('p', p.desc || '[A short description of this project]'), tags, src);
  $('projects').append(card);
});

/* Tech stack */
$('skills').replaceChildren(...skills.map(name => {
  const li = el('li');
  li.append(el('b', name[0].toUpperCase(), 'logo'), el('span', name));
  return li;
}));

/* Certifications */
$('certs').replaceChildren(...certs.map(c => {
  const box = el('div', null, 'cert');
  box.append(el('h3', c.name), el('p', c.by));
  if (c.link) {
    const a = el('a', 'View certificate');
    linkTo(a, c.link);
    box.append(a);
  }
  return box;
}));
