/* ===== Content: edit the data below to update the site ===== */
const I = 'assets/img/';
const links = [
  ['bxl-linkedin', 'LinkedIn', 'https://www.linkedin.com/in/ali-hamidi2000/'],
  ['bxl-github', 'GitHub', 'https://github.com/ali-hamidi2000/'],
  ['bxl-telegram', 'Telegram', 'https://t.me/frxfx'],
  ['bxl-whatsapp', 'WhatsApp', 'https://wa.me/989367030828'],
  ['bxl-instagram', 'Instagram', 'https://www.instagram.com/ali.mr100/'],
];

const jobs = [
  { logo: 'tosan.png', role: 'R&D Expert', org: 'TOSAN TECHNO Smart Innovation', when: 'Dec 2024 – Present',
    pts: ['Develop and optimize operating systems for Android- and Linux-based POS terminals: new features, performance testing and validation, and test applications.',
          'Establish and commission MES-based production lines for banking POS terminals, including lines for newly developed products.',
          'Integrate software into manufacturing, add production monitoring, optimize workflows and support new products moving from development to production.'],
    tags: ['Android', 'Linux', 'POS SDK', 'MES', 'Python', 'Computer Vision'] },
  { logo: 'tci.jpg', role: 'Django Developer (internship)', org: 'Telecommunications Company of Iran (TCI)', when: 'Jun 2023 – Sep 2023',
    pts: ['Built an employee information management system with Django for Iran\u2019s main fixed-line operator (DSL, fixed-line and voice services).'],
    tags: ['Django', 'REST API', 'SQLite'] },
  { logo: 'park.jpg', role: 'Python and Web Developer', org: 'Qazvin Science and Technology Park', when: 'May 2023 – Feb 2025',
    pts: ['Designed, developed and delivered software and web projects as part of a team.', 'Negotiated contracts with companies and managed projects remotely.'],
    tags: ['Python', 'Django', 'Flask', 'Project management'] },
  { logo: 'syntech.jpg', role: 'Python Developer', org: 'SYNTECH Technology and Innovation Center', when: 'Jan 2021 – Oct 2024',
    pts: ['Developed solutions at the intersection of robotics, mechanics, AI, software development and design at Qazvin Azad University.'],
    tags: ['Python', 'AI', 'Robotics'] },
];

const cats = { all: 'All', ai: 'AI and vision', web: 'Backend and web', hw: 'Embedded' };
const projects = [
  { cat: 'ai', img: 'shot-techno.jpg', title: 'Techno Vision: workforce productivity monitoring',
    desc: 'Computer vision system that monitors about 300 employees on factory lines and company facilities with minimal compute. It tracks productive presence at workstations, dress-code and safety-attire compliance, and excessive conversation, then turns the data into performance metrics for monthly bonus calculations.',
    client: ['tosan.png', 'Tosan Techno'], tags: ['Python', 'InsightFace', 'OpenCV', 'Flask', 'gRPC', 'WebRTC', 'RTSP', 'CCTV'] },
  { cat: 'ai', img: 'shot-roof.jpg', title: 'Face recognition and attendance monitoring',
    desc: 'InsightFace and CCTV cameras recognize employees entering and leaving a rooftop garden and restaurant. A Flask dashboard shows monthly and yearly attendance, and role-based classification separates managers and supervisors from regular staff.',
    client: ['tosan.png', 'Tosan Techno'], tags: ['InsightFace', 'OpenCV', 'Flask', 'Deep Learning', 'Analytics'] },
  { cat: 'ai', img: 'shot-plate.jpg', title: 'Iranian license plate recognition',
    desc: 'A 99%-accurate model trained on 30,000 images, integrated into web and desktop apps. It logs arrival and departure times with each car\u2019s color, type and brand, and includes a voice assistant.',
    client: ['police.png', 'Alumtech Company, Traffic Police'], tags: ['YOLO', 'Classification', 'Flask', 'Computer Vision'] },
  { cat: 'hw', img: 'shot-posdash.jpg', title: 'Android POS hardware diagnostic and testing system',
    desc: 'A Java Android app that tests every hardware module of Tosan Techno POS terminals through the POS SDK and shows hardware and software details. A Flask dashboard stores and reviews results from each terminal.',
    client: ['tosan.png', 'Tosan Techno'], tags: ['Java', 'Android', 'POS SDK', 'Flask', 'REST API'] },
  { cat: 'web', img: 'shot-sezin.jpg', title: 'Mezon Sezin e-commerce platform',
    desc: 'Full-featured store for women\u2019s fashion: product variants, inventory, OTP mobile login, cart, orders, payments and shipping, with a custom REST API and an admin panel.',
    client: ['sezin.png', 'Mezon Sezin'], link: 'https://mezonsezin.com', tags: ['Django', 'DRF', 'MySQL', 'Redis', 'Celery', 'Docker', 'Nginx'] },
  { cat: 'web', img: 'shot-employee.jpg', title: 'Employee information management system',
    desc: 'Web app to add, update, delete and search employee records by different criteria.',
    client: ['tci.jpg', 'Sold to Telecommunications Company of Iran'], tags: ['Django', 'REST API', 'SQLite', 'JavaScript'] },
  { cat: 'hw', img: 'shot-poultry.jpg', title: 'Smart poultry farm',
    desc: 'University project for a professor at Azad University of Qazvin: a web app to monitor and control sensors and actuators on IoT-equipped poultry farms, tracking temperature, humidity and air quality remotely.',
    client: ['qiau.jpg', 'Qazvin Azad University'], tags: ['Django', 'FPGA', 'IoT', 'Bootstrap', 'REST API'] },
];

const skills = [
  ['AI and vision', ['Machine Learning', 'Deep Learning', 'TensorFlow', 'Keras', 'NumPy', 'Pandas', 'OpenCV', 'YOLO', 'CNN', 'InsightFace', 'Image Processing']],
  ['Backend', ['Django', 'Django REST Framework', 'Flask', 'FastAPI', 'Node.js', 'REST API', 'Celery', 'Redis', 'Docker', 'Nginx']],
  ['Frontend', ['HTML', 'CSS', 'JavaScript', 'React', 'AJAX', 'Bootstrap', 'Sass', 'jQuery']],
  ['Data', ['SQL', 'PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'Redis']],
  ['Embedded, desktop and streaming', ['Android (Java)', 'POS SDK', 'Linux', 'MES', 'Hardware diagnostics', 'PyQt5', 'Tkinter', 'Qt5', 'gRPC', 'WebRTC', 'RTSP']],
  ['Engineering strengths', ['System debugging', 'Root-cause analysis', 'Performance optimization', 'Hardware–software integration', 'Test planning and validation', 'Rapid prototyping', 'Manufacturing handoff', 'Technical documentation', 'Cross-team collaboration', 'Remote project management', 'Continuous learning']],
];
const langs = [['Python', 'Advanced', 3], ['C / C++', 'Advanced', 3], ['JavaScript', 'Advanced', 3], ['Java', 'Mid-level', 2]];
const spoken = [['Persian', 'Native'], ['English', 'Professional working'], ['Turkish', 'Limited working'], ['Arabic', 'Limited working']];

const edu = [['MSc in AI Engineering', '2024 – 2026'], ['BSc in Computer Engineering (Software)', '2020 – 2024']];
const certs = [
  ['Supervised Machine Learning', 'DeepLearning.AI', 'dlai'],
  ['Unsupervised Learning, Recommenders, Reinforcement Learning', 'DeepLearning.AI', 'dlai'],
  ['Deep Learning with PyTorch: Image Segmentation', 'Coursera', 'coursera'],
  ['Python Intermediate', 'Sololearn', 'sololearn'],
  ['JavaScript Intermediate', 'Sololearn', 'sololearn'],
];

/* ===== Rendering ===== */
const $ = (s) => document.querySelector(s);
const tags = (a) => `<ul class="tags">${a.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const logo = (f) => `<span class="logo"><img src="${I}${f}" alt=""></span>`;

$('#social-hero').innerHTML = links.map(([i, n, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${n}"><i class="bx ${i}"></i></a>`).join('');

$('#jobs').innerHTML = jobs.map((j) => `<li class="job">
  <div class="job-head">${logo(j.logo)}<div><h3>${j.role}</h3><p class="org">${j.org}</p></div><span class="when">${j.when}</span></div>
  <ul>${j.pts.map((p) => `<li>${p}</li>`).join('')}</ul>${tags(j.tags)}</li>`).join('');

const grid = $('#projects-grid');
function drawProjects(cat) {
  grid.innerHTML = projects.filter((p) => cat === 'all' || p.cat === cat).map((p, i) => {
    const wide = p.wide && cat === 'all';
    return `<article class="card${wide ? ' wide' : ''}">
    <div class="shot"><img src="${I}${p.img}" alt="Screenshot of ${p.title}" loading="lazy"></div>
    <div class="body"><h3>${p.title}</h3><p>${p.desc}</p>
    <div class="client"><img src="${I}${p.client[0]}" alt="">${p.client[1]}</div>
    ${p.link ? `<a class="live" href="${p.link}" target="_blank" rel="noopener">Visit live site</a>` : ''}
    ${tags(p.tags)}</div></article>`;
  }).join('');
}
$('#filters').innerHTML = Object.entries(cats).map(([k, v]) => `<button data-c="${k}" aria-pressed="${k === 'all'}">${v}</button>`).join('');
$('#filters').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  document.querySelectorAll('#filters button').forEach((x) => x.setAttribute('aria-pressed', x === b));
  drawProjects(b.dataset.c);
});
drawProjects('all');

const dots = (n) => `<span class="dots" aria-hidden="true">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'f' : ''}"></i>`).join('')}</span>`;
$('#skills-grid').innerHTML =
  `<div class="sk"><h3>Programming languages</h3><ul class="lv">${langs.map(([n, l, d]) => `<li><span>${n}</span><span><small>${l}</small>${dots(d)}</span></li>`).join('')}</ul></div>` +
  skills.map(([h, a]) => `<div class="sk"><h3>${h}</h3>${tags(a)}</div>`).join('') +
  `<div class="sk"><h3>Spoken languages</h3><ul class="lv">${spoken.map(([n, l]) => `<li><span>${n}</span><small>${l}</small></li>`).join('')}</ul></div>`;

$('#edu').innerHTML = edu.map(([t, y]) => `<div class="edu">${logo('qiau.jpg')}<div><h3>${t}</h3><p>Qazvin Islamic Azad University (QIAU)</p><p>${y}</p></div></div>`).join('');
$('#certs').innerHTML = certs.map(([t, s, k]) => {
  const ic = `<img src="${I}${k}.png" alt="">`;
  return `<li><span class="logo">${ic}</span><div><strong>${t}</strong><span>${s}</span></div></li>`;
}).join('');

/* ===== Behavior ===== */
const root = document.documentElement, themeBtn = $('#theme');
const syncIcon = () => (themeBtn.firstElementChild.className = 'bx ' + (root.dataset.theme === 'dark' ? 'bx-sun' : 'bx-moon'));
syncIcon();
themeBtn.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  syncIcon();
};
const menu = $('#menu'), burger = $('#burger');
burger.onclick = () => burger.setAttribute('aria-expanded', menu.classList.toggle('open'));
menu.onclick = (e) => { if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); } };

const navLinks = [...menu.querySelectorAll('a')];
const spy = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach((s) => spy.observe(s));
$('#yr').textContent = new Date().getFullYear();

/* ===== Motion ===== */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const bar = $('#bar');
addEventListener('scroll', () => { bar.style.transform = `scaleX(${scrollY / (root.scrollHeight - innerHeight || 1)})`; }, { passive: true });

if (!reduce) {
  const h1 = $('h1'), name = h1.textContent;
  h1.setAttribute('aria-label', name);
  h1.innerHTML = [...name].map((c, i) => `<span class="ch" aria-hidden="true" style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</span>`).join('');

  const done = (el, ms) => setTimeout(() => el.classList.remove('rv', 'in'), ms);
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target); e.target.classList.add('in'); done(e.target, 1500);
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('main section:not(.hero) :is(h2,.prose p,.facts div,.job,.card,.sk,.edu,.certs li,.mail,.cards a,.lead)')
    .forEach((el, i) => { el.style.setProperty('--d', i % 5); el.classList.add('rv'); io.observe(el); });
  new MutationObserver(() => [...grid.children].forEach((el, i) => {
    el.style.setProperty('--d', i); el.classList.add('rv');
    requestAnimationFrame(() => requestAnimationFrame(() => { el.classList.add('in'); done(el, 1500); }));
  })).observe(grid, { childList: true });

  const cio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    cio.unobserve(e.target);
    const t = e.target, txt = t.textContent, m = txt.match(/\d+/); if (!m) return;
    const end = +m[0], t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / 1400, 1);
      t.textContent = txt.replace(/\d+/, Math.round(end * (1 - (1 - p) ** 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  document.querySelectorAll('.facts dt').forEach((d) => cio.observe(d));

  if (fine) {
    const st = $('.stage');
    addEventListener('pointermove', (e) => {
      st.style.setProperty('--ry', (e.clientX / innerWidth - 0.5) * 22 + 'deg');
      st.style.setProperty('--rx', (0.5 - e.clientY / innerHeight) * 16 + 'deg');
    });
    grid.addEventListener('pointermove', (e) => {
      const c = e.target.closest('.card'); if (!c) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--ry', (x - 0.5) * 10 + 'deg'); c.style.setProperty('--rx', (0.5 - y) * 8 + 'deg');
      c.style.setProperty('--gx', x * 100 + '%'); c.style.setProperty('--gy', y * 100 + '%');
    });
    grid.addEventListener('pointerout', (e) => {
      const c = e.target.closest('.card');
      if (c && !c.contains(e.relatedTarget)) { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); }
    });
    document.querySelectorAll('.btn, .social a').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.setProperty('--mx', (e.clientX - r.left - r.width / 2) * 0.25 + 'px');
        b.style.setProperty('--my', (e.clientY - r.top - r.height / 2) * 0.35 + 'px');
      });
      b.addEventListener('pointerleave', () => { b.style.removeProperty('--mx'); b.style.removeProperty('--my'); });
    });
  }
}