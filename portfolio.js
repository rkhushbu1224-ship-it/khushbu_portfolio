/* ====== LOADER ====== */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hide'), 700);
});

/* ====== YEAR ====== */
document.getElementById('year').textContent = new Date().getFullYear();

/* ====== CUSTOM CURSOR ====== */
const dot = document.getElementById('cursorDot');
const glow = document.getElementById('cursorGlow');
let mx = window.innerWidth / 2, my = window.innerHeight / 2;
let gx = mx, gy = my;
window.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
});
function animateGlow(){
  gx += (mx - gx) * 0.12;
  gy += (my - gy) * 0.12;
  glow.style.transform = `translate(${gx}px, ${gy}px) translate(-50%,-50%)`;
  requestAnimationFrame(animateGlow);
}
animateGlow();
document.querySelectorAll('a, button, .glass-card, .project-card, .skill-card, .filter, .social').forEach(el => {
  el.addEventListener('mouseenter', () => dot.classList.add('hover'));
  el.addEventListener('mouseleave', () => dot.classList.remove('hover'));
});

/* ====== SCROLL PROGRESS + NAVBAR ====== */
const navbar = document.getElementById('navbar');
const progress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  progress.style.width = pct + '%';
  navbar.classList.toggle('scrolled', h.scrollTop > 30);
  updateActiveNav();
});

/* ====== ACTIVE NAV ====== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
function updateActiveNav(){
  const y = window.scrollY + 120;
  sections.forEach(sec => {
    if (y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight) {
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + sec.id));
    }
  });
}

/* ====== MOBILE MENU ====== */
const menuToggle = document.getElementById('menuToggle');
const navList = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => navList.classList.toggle('open'));
navLinks.forEach(l => l.addEventListener('click', () => navList.classList.remove('open')));

/* ====== TYPING EFFECT ====== */
const phrases = [
  'B.Tech CSE | Data Science | AI & ML Enthusiast',
  'Turning data into intelligent decisions.',
  'Python · SQL · Power BI · Scikit-learn',
  'Building dashboards & ML models.'
];
const typedEl = document.getElementById('typed');
let pi = 0, ci = 0, deleting = false;
function type(){
  const cur = phrases[pi];
  typedEl.textContent = cur.slice(0, ci);
  if (!deleting && ci < cur.length){ ci++; setTimeout(type, 55); }
  else if (deleting && ci > 0){ ci--; setTimeout(type, 25); }
  else { deleting = !deleting; if (!deleting) pi = (pi + 1) % phrases.length; setTimeout(type, 1300); }
}
type();

/* ====== PARTICLES ====== */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let W, H, particles;
function resize(){
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
  const count = Math.min(80, Math.floor((W * H) / 22000));
  particles = Array.from({length: count}, () => ({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4,
    r: Math.random() * 1.6 + .4,
    c: ['#9b5cff','#ff6ad5','#22e6ff','#3b82f6'][Math.floor(Math.random()*4)]
  }));
}
resize();
window.addEventListener('resize', resize);
function drawParticles(){
  ctx.clearRect(0, 0, W, H);
  for (let i = 0; i < particles.length; i++){
    const p = particles[i];
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > W) p.vx *= -1;
    if (p.y < 0 || p.y > H) p.vy *= -1;
    ctx.beginPath(); ctx.fillStyle = p.c;
    ctx.shadowBlur = 8; ctx.shadowColor = p.c;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    for (let j = i + 1; j < particles.length; j++){
      const q = particles[j];
      const d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < 120){
        ctx.strokeStyle = `rgba(155,92,255,${(1 - d / 120) * 0.18})`;
        ctx.lineWidth = .5; ctx.shadowBlur = 0;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawParticles);
}
drawParticles();

/* ====== SKILLS ====== */
const skills = [
  {n:'Python',v:92},{n:'SQL',v:88},{n:'Machine Learning',v:82},
  {n:'Data Science',v:85},{n:'Power BI',v:88},{n:'Tableau',v:80},
  {n:'Pandas / NumPy',v:90},{n:'Scikit-learn',v:80},{n:'Deep Learning',v:72},
  {n:'JavaScript',v:80},{n:'HTML / CSS',v:92},{n:'Java',v:70},
  {n:'C++',v:72},{n:'Excel / Power Query',v:88}
];
const skillsGrid = document.getElementById('skillsGrid');
skillsGrid.innerHTML = skills.map(s => `
  <div class="skill-card reveal">
    <div class="skill-top"><span class="skill-name">${s.n}</span><span class="skill-pct">${s.v}%</span></div>
    <div class="skill-bar"><div class="skill-fill" data-w="${s.v}"></div></div>
  </div>
`).join('');

/* ====== PROJECTS ====== */
const projects = [
  {t:'Online Voting System',d:'Full-stack web app with secure auth and vote management — prevents duplicate voting and ensures data integrity.',tech:['Python','HTML','CSS','JS'],cat:['web'],e:'🗳️'},
  {t:'Voting Dashboard',d:'Visualised voter turnout and candidate performance with clean data pipelines.',tech:['Power BI','Tableau','Python'],cat:['ds'],e:'📊'},
  {t:'Iris Classification Model',d:'ML pipeline to classify iris species with preprocessing, training and evaluation metrics.',tech:['Python','Pandas','Scikit-learn'],cat:['ml','ai'],e:'🌸'},
  {t:'Customer Behaviour Dashboard',d:'Interactive dashboard with KPIs and filters delivering targeted business insights.',tech:['Power BI','Tableau'],cat:['ds'],e:'🧭'},
  {t:'Store Management Dashboard',d:'Revenue, stock and sales-trend visualisation supporting data-driven decisions.',tech:['Power BI','Excel'],cat:['ds'],e:'🏬'},
  {t:'Spotify Web Clone',d:'Responsive frontend recreating Spotify UI components with smooth interactions.',tech:['HTML','CSS','JS'],cat:['web'],e:'🎧'}
];
const grid = document.getElementById('projectsGrid');
grid.innerHTML = projects.map(p => `
  <article class="project-card reveal" data-cat="${p.cat.join(' ')}">
    <div class="project-thumb"><div class="project-emoji">${p.e}</div></div>
    <div class="project-body">
      <h3>${p.t}</h3>
      <p>${p.d}</p>
      <div class="tech-tags">${p.tech.map(t=>`<span class="tech">${t}</span>`).join('')}</div>
      <div class="project-actions">
        <a class="btn btn-primary" href="https://github.com/rkhushbu1224-ship-it" target="_blank"><span>GitHub</span></a>
        <a class="btn btn-ghost" href="#"><span>Demo</span></a>
      </div>
    </div>
  </article>
`).join('');

/* ====== FILTERS ====== */
document.querySelectorAll('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(c => {
      const match = f === 'all' || c.dataset.cat.split(' ').includes(f);
      c.classList.toggle('hidden', !match);
      if (match){ c.style.animation = 'none'; void c.offsetWidth; c.style.animation = 'floatY 0.6s ease'; }
    });
  });
});

/* ====== CERTS ====== */
const certs = [
  {b:'2025 · 2026',t:'Python for ML & Visualization',i:'UpGrad'},
  {b:'2025–26',t:'Brewing Codes 4.0 & 3.0',i:'MUIT × UpGrad'},
  {b:'2024',t:'Brewing Codes 2.0',i:'Tech for Mental Health'},
  {b:'2026',t:'Generative AI Workshop',i:'iHUB DivyaSampark'},
  {b:'2024',t:'Fundamentals of Python',i:'iHUB'},
  {b:'2025',t:'Python 3.4.3 Training',i:'IIT Bombay — Spoken Tutorial'}
];
document.getElementById('certsGrid').innerHTML = certs.map(c => `
  <div class="cert-card reveal">
    <span class="cert-badge">${c.b}</span>
    <h3>${c.t}</h3>
    <p>${c.i}</p>
  </div>
`).join('');

/* ====== REVEAL ON SCROLL ====== */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting){
      e.target.classList.add('in');
      // animate skill bars
      e.target.querySelectorAll?.('.skill-fill').forEach(f => f.style.width = f.dataset.w + '%');
      // animate counters
      e.target.querySelectorAll?.('.stat-num').forEach(animateCount);
      const self = e.target;
      if (self.classList.contains('skill-card')){
        const f = self.querySelector('.skill-fill');
        if (f) f.style.width = f.dataset.w + '%';
      }
      if (self.classList.contains('stat')){
        const n = self.querySelector('.stat-num');
        if (n) animateCount(n);
      }
      io.unobserve(self);
    }
  });
}, {threshold: .15});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ====== COUNTERS ====== */
function animateCount(el){
  if (el.dataset.done) return;
  el.dataset.done = '1';
  const target = +el.dataset.count;
  const dur = 1600, start = performance.now();
  function step(t){
    const p = Math.min(1, (t - start) / dur);
    el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3))) + (p === 1 && target >= 100 ? '+' : '');
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ====== MAGNETIC BUTTONS + RIPPLE ====== */
document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    btn.style.transform = `translate(${x * .25}px, ${y * .3}px)`;
    btn.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
    btn.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
  });
  btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
});

/* ====== TILT ====== */
document.querySelectorAll('[data-tilt]').forEach(el => {
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    el.style.transform = `translateY(-6px) perspective(800px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg)`;
  });
  el.addEventListener('mouseleave', () => { el.style.transform = ''; });
});

/* ====== CONTACT FORM ====== */
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const status = document.getElementById('formStatus');
  status.textContent = 'Transmitting…';
  setTimeout(() => {
    status.textContent = '✓ Message queued — I will reach out soon!';
    e.target.reset();
  }, 900);
});

/* placeholder so floating-label CSS works */
document.querySelectorAll('.field input, .field textarea').forEach(i => i.setAttribute('placeholder', ' '));
