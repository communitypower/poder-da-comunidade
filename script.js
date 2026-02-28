// ===== LANGUAGE TOGGLE =====
let currentLang = 'pt';

function toggleLang() {
  currentLang = currentLang === 'pt' ? 'en' : 'pt';
  const btn = document.getElementById('langToggle');
  btn.textContent = currentLang === 'pt' ? '🌐 EN' : '🌐 PT';
  applyLang();
}

function applyLang() {
  const attr = `data-${currentLang}`;

  // Text elements
  document.querySelectorAll(`[${attr}]`).forEach(el => {
    if (el.tagName !== 'INPUT') {
      el.textContent = el.getAttribute(attr);
    }
  });

  // Placeholder for inputs
  document.querySelectorAll(`[data-${currentLang}-placeholder]`).forEach(el => {
    el.placeholder = el.getAttribute(`data-${currentLang}-placeholder`);
  });

  // Update html lang
  document.documentElement.lang = currentLang === 'pt' ? 'pt-BR' : 'en';
}

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top
  const btn = document.getElementById('backToTop');
  if (window.scrollY > 400) {
    btn.classList.add('visible');
  } else {
    btn.classList.remove('visible');
  }
});

// ===== HAMBURGER MENU =====
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  navLinks.classList.toggle('open');
}

// Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// ===== FAQ TOGGLE =====
function toggleFAQ(element) {
  const item = element.parentElement;
  const isOpen = item.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

  // Open clicked (if it was closed)
  if (!isOpen) {
    item.classList.add('open');
  }
}

// ===== COPY CONTRACT =====
function copyContract() {
  const addr = document.getElementById('contractAddr').textContent;
  navigator.clipboard.writeText(addr).then(() => {
    const btn = document.querySelector('.copy-btn');
    const originalText = btn.getAttribute('data-pt');
    btn.textContent = '✓ Copiado!';
    btn.style.background = '#00cc66';
    setTimeout(() => {
      btn.textContent = currentLang === 'pt'
        ? btn.getAttribute('data-pt')
        : btn.getAttribute('data-en');
      btn.style.background = '';
    }, 2000);
  }).catch(() => {
    // Fallback
    const textarea = document.createElement('textarea');
    textarea.value = addr;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    const btn = document.querySelector('.copy-btn');
    btn.textContent = '✓ OK!';
    setTimeout(() => {
      btn.textContent = currentLang === 'pt'
        ? btn.getAttribute('data-pt')
        : btn.getAttribute('data-en');
    }, 2000);
  });
}

// ===== TOKENOMICS CHART =====
function initChart() {
  const ctx = document.getElementById('tokenChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: [
        'Comunidade & Recompensas',
        'Liquidez (DEX/CEX)',
        'Desenvolvimento',
        'Marketing',
        'Equipe'
      ],
      datasets: [{
        data: [40, 25, 15, 10, 10],
        backgroundColor: [
          '#00ff88',
          '#00ccff',
          '#a855f7',
          '#f59e0b',
          '#ef4444'
        ],
        borderColor: '#050d0a',
        borderWidth: 3,
        hoverOffset: 8
      }]
    },
    options: {
      cutout: '70%',
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#0d1f14',
          borderColor: '#00ff88',
          borderWidth: 1,
          titleColor: '#00ff88',
          bodyColor: '#c8f0d8',
          padding: 12,
          callbacks: {
            label: function(context) {
              return ` ${context.label}: ${context.raw}%`;
            }
          }
        }
      },
      animation: {
        animateRotate: true,
        duration: 1500,
        easing: 'easeInOutQuart'
      }
    }
  });
}

// ===== SCROLL REVEAL =====
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  const elements = document.querySelectorAll(
    '.feature-card, .token-item, .roadmap-item, .team-card, .step-card, .faq-item, .tax-card, .social-card'
  );

  elements.forEach((el, index) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${index * 0.08}s`;
    observer.observe(el);
  });
}

// ===== PARTICLES =====
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  for (let i = 0; i < 25; i++) {
    const particle = document.createElement('div');
    particle.style.cssText = `
      position: absolute;
      width: ${Math.random() * 4 + 2}px;
      height: ${Math.random() * 4 + 2}px;
      background: #00ff88;
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      opacity: ${Math.random() * 0.5 + 0.1};
      box-shadow: 0 0 6px #00ff88;
      animation: floatParticle ${Math.random() * 8 + 6}s ease-in-out infinite;
      animation-delay: ${Math.random() * 5}s;
    `;
    container.appendChild(particle);
  }

  // Add keyframes dynamically
  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatParticle {
      0%, 100% { transform: translateY(0) translateX(0); opacity: 0.2; }
      25% { transform: translateY(-30px) translateX(15px); opacity: 0.6; }
      50% { transform: translateY(-60px) translateX(-10px); opacity: 0.3; }
      75% { transform: translateY(-30px) translateX(20px); opacity: 0.5; }
    }
  `;
  document.head.appendChild(style);
}

// ===== ACTIVE NAV LINK =====
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.style.color = '';
      if (link.getAttribute('href') === `#${current}`) {
        link.style.color = 'var(--neon)';
      }
    });
  });
}

// ===== COUNTER ANIMATION =====
function animateCounters() {
  const stats = [
    { el: null, target: 1, suffix: 'B', decimals: 0 },
    { el: null, target: 50, suffix: 'K+', decimals: 0 },
    { el: null, target: 100, suffix: '%', decimals: 0 }
  ];

  const statNums = document.querySelectorAll('.stat-num');
  const targets  = [1, 50, 100];
  const suffixes = ['B', 'K+', '%'];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        statNums.forEach((el, i) => {
          let start = 0;
          const end = targets[i];
          const duration = 2000;
          const step = end / (duration / 16);

          const timer = setInterval(() => {
            start += step;
            if (start >= end) {
              start = end;
              clearInterval(timer);
            }
            el.textContent = Math.floor(start) + suffixes[i];
          }, 16);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) observer.observe(heroStats);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initChart();
  initReveal();
  initParticles();
  initActiveNav();
  animateCounters();

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
