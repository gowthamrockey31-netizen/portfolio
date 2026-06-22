/* ===== app.js — Gowtham M Portfolio ===== */

/* ── Typewriter ── */
const typewriterPhrases = [
  'Web Applications',
  'IoT Solutions',
  'Cloud-Deployed Apps',
  'Embedded Systems',
  'React.js Frontends',
  'Smart Devices',
];
let twIndex = 0;
let twChar = 0;
let twDeleting = false;
let twTimeout;

function typeWriter() {
  const el = document.getElementById('typewriterText');
  if (!el) return;
  const phrase = typewriterPhrases[twIndex];

  if (!twDeleting) {
    el.textContent = phrase.slice(0, ++twChar);
    if (twChar === phrase.length) {
      twDeleting = true;
      twTimeout = setTimeout(typeWriter, 1800);
    } else {
      twTimeout = setTimeout(typeWriter, 65);
    }
  } else {
    el.textContent = phrase.slice(0, --twChar);
    if (twChar === 0) {
      twDeleting = false;
      twIndex = (twIndex + 1) % typewriterPhrases.length;
      twTimeout = setTimeout(typeWriter, 400);
    } else {
      twTimeout = setTimeout(typeWriter, 35);
    }
  }
}
typeWriter();

/* ── Navbar Scroll Behavior ── */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function updateNavbar() {
  const scrolled = window.scrollY > 60;
  navbar.classList.toggle('scrolled', scrolled);

  // Active link highlight
  let current = 'home';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 140) {
      current = section.id;
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.section === current);
  });
}

window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

/* ── Hamburger Menu ── */
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinksContainer.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinksContainer.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

/* ── Scroll Reveal ── */
const revealElements = document.querySelectorAll(
  '.glass-card, .timeline-item, .project-card, .cert-card, .edu-card, .about-summary'
);

revealElements.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 4) * 0.1}s`;
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

/* ── Contact Form ── */
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('formSubmitBtn');
  const form = document.getElementById('contactFormEl');
  const success = document.getElementById('formSuccess');

  btn.disabled = true;
  btn.querySelector('span').textContent = 'Sending…';

  setTimeout(() => {
    form.style.display = 'none';
    success.style.display = 'flex';
    success.style.flexDirection = 'column';
    success.style.alignItems = 'center';
    success.style.gap = '0.5rem';
  }, 1200);
}

/* ── Particle Background ── */
(function initParticles() {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = `
    position: fixed; top: 0; left: 0;
    width: 100%; height: 100%;
    z-index: 0; pointer-events: none; opacity: 0.4;
  `;
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  let W, H, particles;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createParticles() {
    const count = Math.min(60, Math.floor(W * H / 18000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.5 + 0.2,
      color: Math.random() > 0.5 ? '#00d4ff' : '#8b5cf6',
    }));
  }

  let mouseX = -9999, mouseY = -9999;
  window.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

  function draw() {
    ctx.clearRect(0, 0, W, H);

    particles.forEach(p => {
      // Move toward mouse slowly
      const dx = mouseX - p.x;
      const dy = mouseY - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 180) {
        p.vx += dx * 0.00008;
        p.vy += dy * 0.00008;
      }

      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.99;
      p.vy *= 0.99;

      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    });

    // Draw lines between close particles
    ctx.globalAlpha = 1;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = particles[i].color;
          ctx.globalAlpha = (1 - d / 120) * 0.12;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => { resize(); createParticles(); });
  resize();
  createParticles();
  draw();
})();

/* ── Avatar fallback ── */
(function setAvatar() {
  const img = document.getElementById('heroAvatar');
  if (!img) return;
  img.onerror = () => {
    img.style.display = 'none';
    const wrapper = img.parentElement;
    const fallback = document.createElement('div');
    fallback.style.cssText = `
      width:140px; height:140px; border-radius:50%;
      background: linear-gradient(135deg, #00d4ff22, #8b5cf622);
      border: 3px solid #00d4ff44;
      display:flex; align-items:center; justify-content:center;
      font-size:3rem; font-weight:900;
      font-family: 'Outfit', sans-serif;
      position: absolute; top:50%; left:50%;
      transform: translate(-50%,-50%); z-index:2;
      color: #00d4ff;
    `;
    fallback.textContent = 'GM';
    wrapper.appendChild(fallback);
  };
})();

/* ── Smooth scroll polyfill offset for fixed navbar ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
