/* ── app.js ── */

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ── PARTICLES ──
const particlesContainer = document.getElementById('particles');
const colors = ['#60a5fa', '#a78bfa', '#f472b6', '#34d399'];
for (let i = 0; i < 30; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.left = Math.random() * 100 + '%';
  p.style.animationDuration = (8 + Math.random() * 14) + 's';
  p.style.animationDelay = (Math.random() * 12) + 's';
  p.style.background = colors[Math.floor(Math.random() * colors.length)];
  p.style.width = p.style.height = (Math.random() > 0.5 ? 2 : 3) + 'px';
  particlesContainer.appendChild(p);
}

// ── RANDOM USERNAME GENERATOR ──
const adjectives = ['Hëna','Ylli','Deti','Mali','Dielli','Lumi','Reja','Toka','Erëza','Bora','Nata','Agimi','Vjeshta','Pranvera'];
const numbers = () => Math.floor(1000 + Math.random() * 9000);

function generateUsername() {
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  return `${adj}_${numbers()}`;
}

const usernameDisplay = document.getElementById('usernameDisplay');
const regenBtn = document.getElementById('regenBtn');

regenBtn.addEventListener('click', () => {
  usernameDisplay.style.opacity = '0';
  usernameDisplay.style.transform = 'translateY(-8px)';
  setTimeout(() => {
    usernameDisplay.textContent = generateUsername();
    usernameDisplay.style.opacity = '1';
    usernameDisplay.style.transform = 'translateY(0)';
  }, 200);
});
usernameDisplay.style.transition = 'opacity 0.2s, transform 0.2s';

// ── STAT COUNTER ANIMATION ──
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

// ── STAT BAR + COUNTER on scroll ──
const statFills = document.querySelectorAll('.stat-fill');
const statNumbers = document.querySelectorAll('.stat-number');
let statsAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !statsAnimated) {
      statsAnimated = true;
      statFills.forEach(fill => {
        const target = fill.style.width;
        fill.style.width = target;
      });
      statNumbers.forEach(el => {
        const target = parseInt(el.dataset.target);
        animateCounter(el, target);
      });
    }
  });
}, { threshold: 0.3 });

const problemSection = document.getElementById('problem');
if (problemSection) statsObserver.observe(problemSection);

// ── SCROLL FADE-IN for cards ──
const animateEls = document.querySelectorAll('.stat-card, .pillar-card, .feature-card, .promise-item, .privacy-card');

const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, i * 80);
      scrollObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

animateEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  scrollObserver.observe(el);
});

// ── MOOD EMOJI SELECTOR ──
document.querySelectorAll('.mood-emojis span').forEach(emoji => {
  emoji.addEventListener('click', () => {
    document.querySelectorAll('.mood-emojis span').forEach(e => e.classList.remove('active'));
    emoji.classList.add('active');
  });
});

// ── FEATURE CARD HOVER GLOW ──
const featureCards = document.querySelectorAll('.feature-card');
featureCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(99,102,241,0.07), rgba(255,255,255,0.03))`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = '';
  });
});

// ── ACTIVE NAV LINK on scroll ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}` ? '#60a5fa' : '';
  });
});

// ── CTA BUTTON RIPPLE ──
document.getElementById('cta-download').addEventListener('click', function(e) {
  const ripple = document.createElement('span');
  const rect = this.getBoundingClientRect();
  ripple.style.cssText = `
    position:absolute; border-radius:50%; background:rgba(255,255,255,0.3);
    width:200px; height:200px; margin-top:-100px; margin-left:-100px;
    top:${e.clientY - rect.top}px; left:${e.clientX - rect.left}px;
    animation:ripple 0.6s linear; pointer-events:none;
  `;
  this.style.position = 'relative'; this.style.overflow = 'hidden';
  this.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
});

const style = document.createElement('style');
style.textContent = `@keyframes ripple{to{transform:scale(2.5);opacity:0}}`;
document.head.appendChild(style);

// ── SMOOTH SCROLL for all anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
