// ═══════════════════════════════════════════════
// SK TECHNOLOGIES — God Tier script.js
// ═══════════════════════════════════════════════

/* ─── PAGE LOADER ─── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('pageLoader')?.classList.add('done');
  }, 1400);
});

/* ─── CUSTOM CURSOR ─── */
(function () {
  const cursor = document.getElementById('skCursor');
  if (!cursor) return;
  let mx = -100, my = -100, cx = -100, cy = -100;

  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  function moveCursor() {
    cx += (mx - cx) * 0.15;
    cy += (my - cy) * 0.15;
    cursor.style.left = cx + 'px';
    cursor.style.top  = cy + 'px';
    requestAnimationFrame(moveCursor);
  }
  moveCursor();

  document.querySelectorAll('a, button, .srv-card, .product-card, .fbox').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('active'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
  });
})();

/* ─── NAVBAR ─── */
(function () {
  const nav    = document.getElementById('siteNav');
  const burger = document.getElementById('navBurger');
  const links  = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  burger?.addEventListener('click', () => {
    links.classList.toggle('open');
  });

  // Close on link click
  links?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });

  // Active link on scroll
  const sections  = document.querySelectorAll('section[id], header[id]');
  const navAs     = document.querySelectorAll('.nav-a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 140) current = s.id;
    });
    navAs.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  });
})();

/* ─── TYPING EFFECT ─── */
(function () {
  const target = document.querySelector('.typing-text');
  if (!target) return;
  const words = ['Precision Electronics', 'Industrial Automation', 'Smart IoT Systems', 'Custom PCBs'];
  let wi = 0, ci = 0, deleting = false;

  function tick() {
    const word = words[wi];
    target.textContent = deleting
      ? word.substring(0, ci - 1)
      : word.substring(0, ci + 1);
    deleting ? ci-- : ci++;

    let delay = deleting ? 45 : 85;
    if (!deleting && ci === word.length)  { delay = 2200; deleting = true; }
    else if (deleting && ci === 0)        { deleting = false; wi = (wi + 1) % words.length; delay = 500; }

    setTimeout(tick, delay);
  }
  tick();
})();

/* ─── HERO PARTICLES ─── */
(function () {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  class Dot {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.6;
      this.vy = (Math.random() - 0.5) * 0.6;
      this.r  = Math.random() * 1.6 + 0.4;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W) this.vx *= -1;
      if (this.y < 0 || this.y > H) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(13,202,240,0.65)';
      ctx.fill();
    }
  }

  const count = window.innerWidth < 768 ? 55 : 100;
  particles = Array.from({ length: count }, () => new Dot());

  // Draw connecting lines between nearby particles
  function drawLines() {
    const maxDist = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < maxDist) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(13,202,240,${0.18 * (1 - d / maxDist)})`;
          ctx.lineWidth   = 0.6;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    drawLines();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ─── SCROLL REVEAL ─── */
(function () {
  const els = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
})();

/* ─── FLOATING BACKGROUND BOXES ─── */
(function () {
  const layer = document.getElementById('floating-boxes-layer');
  if (!layer) return;

  const COLORS = [
    'rgba(0,80,100,0.50)',
    'rgba(0,95,115,0.44)',
    'rgba(0,65,85,0.40)',
    'rgba(110,15,55,0.46)',
    'rgba(0,120,145,0.38)',
    'rgba(5,50,90,0.42)',
  ];
  const SIZES = [95, 75, 58, 42, 115, 30];
  const COUNT = 14;

  function rand(a, b) { return Math.random() * (b - a) + a; }
  function pick(arr)   { return arr[Math.floor(Math.random() * arr.length)]; }

  function getSnap(el) {
    const m = window.getComputedStyle(el).transform;
    if (!m || m === 'none') return 45;
    const v = m.match(/matrix\(([^)]+)\)/);
    if (!v) return 45;
    const [a, b] = v[1].split(',').map(Number);
    return Math.round(Math.atan2(b, a) * (180 / Math.PI));
  }

  function spawn(el) {
    const box  = el || document.createElement('div');
    box.className = 'fbox';

    const size  = pick(SIZES);
    const color = pick(COLORS);
    const left  = rand(2, 93);
    const startY= rand(100, 118);
    const travel= -(startY + rand(18, 38));
    const rs    = rand(32, 58);
    const re    = rs + rand(-22, 22);
    const dur   = rand(22, 44);
    const delay = el ? rand(1, 6) : rand(0, 32);
    const op    = rand(0.38, 0.72);

    box.style.cssText = `
      width:${size}px; height:${size}px;
      left:${left}vw; top:${startY}vh;
      background:${color};
      border-radius:10px;
      --rs:${rs}deg; --re:${re}deg;
      --rn:${rs}deg; --tr:${travel}vh; --op:${op};
      animation-duration:${dur}s;
      animation-delay:-${delay}s;
      animation-name:fboxFloat;
    `;
    return box;
  }

  function onBreak(e) {
    const box = e.currentTarget;
    box.style.setProperty('--rn', getSnap(box) + 'deg');
    box.classList.add('breaking');
    box.addEventListener('animationend', () => {
      box.classList.remove('breaking');
      spawn(box);
    }, { once: true });
  }

  for (let i = 0; i < COUNT; i++) {
    const box = spawn(null);
    box.addEventListener('click', onBreak);
    layer.appendChild(box);
  }
})();
