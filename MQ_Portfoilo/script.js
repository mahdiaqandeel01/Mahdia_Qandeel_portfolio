/* =====================================================
   MAHDIA QANDEEL – MQ Portfolio | script.js
   ===================================================== */

'use strict';

/* ── DOM Ready ── */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initNavbar();
  initHamburger();
  initTyping();
  initScrollReveal();
  initSkillBars();
  initProjectFilter();
  initContactForm();
  initScrollTop();
  initActiveNav();
});

/* =====================================================
   LOADER
   ===================================================== */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hide');
      document.body.style.overflow = 'auto';
    }, 1800);
  });

  // Fallback
  setTimeout(() => {
    loader.classList.add('hide');
    document.body.style.overflow = 'auto';
  }, 3500);
}

/* =====================================================
   NAVBAR
   ===================================================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once
}

/* =====================================================
   HAMBURGER MENU
   ===================================================== */
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on nav-link click
  links.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', false);
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!navbar.contains(e.target) && links.classList.contains('open')) {
      links.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', false);
      document.body.style.overflow = '';
    }
  });
}

/* =====================================================
   TYPING ANIMATION
   ===================================================== */
function initTyping() {
  const el = document.getElementById('typedText');
  if (!el) return;

  const roles = [
    'Web Developer',
    'Graphic Designer',
    'Canva Expert',
    'Content Writer',
    'English Teacher',
    'Study Material Creator'
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let paused = false;

  function type() {
    const current = roles[roleIdx];

    if (paused) return;

    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        paused = true;
        setTimeout(() => { paused = false; deleting = true; tick(); }, 2000);
        return;
      }
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
      }
    }

    tick();
  }

  function tick() {
    const speed = deleting ? 50 : 90;
    setTimeout(type, speed);
  }

  tick();
}

/* =====================================================
   SCROLL REVEAL
   ===================================================== */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-right');

  if (!elements.length) return;

  const options = {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;

        setTimeout(() => {
          el.classList.add('visible');
        }, delay);

        observer.unobserve(el);
      }
    });
  }, options);

  elements.forEach(el => observer.observe(el));
}

/* =====================================================
   SKILL BARS ANIMATION
   ===================================================== */
function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  fills.forEach(fill => observer.observe(fill));
}

/* =====================================================
   PROJECT FILTER
   ===================================================== */
function initProjectFilter() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const cat = card.dataset.category;
        const show = filter === 'all' || cat === filter;

        if (show) {
          card.style.display = 'block';
          card.style.animation = 'fadeInCard 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Inject keyframe if not exists
  if (!document.getElementById('cardAnim')) {
    const style = document.createElement('style');
    style.id = 'cardAnim';
    style.textContent = `
      @keyframes fadeInCard {
        from { opacity:0; transform:translateY(20px); }
        to   { opacity:1; transform:translateY(0); }
      }
    `;
    document.head.appendChild(style);
  }
}

/* =====================================================
   CONTACT FORM
   ===================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
    btn.disabled = true;

    // Simulate async submission (replace with real endpoint)
    await new Promise(r => setTimeout(r, 2000));

    // Success
    status.textContent = '✅ Message sent successfully! I\'ll get back to you within 24 hours.';
    status.className = 'form-status success';
    form.reset();

    btn.innerHTML = originalText;
    btn.disabled = false;

    // Hide status after 6s
    setTimeout(() => {
      status.style.display = 'none';
    }, 6000);
  });
}

/* =====================================================
   SCROLL TO TOP
   ===================================================== */
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* =====================================================
   ACTIVE NAV HIGHLIGHTING
   ===================================================== */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, {
    threshold: 0.35,
    rootMargin: `-${72}px 0px 0px 0px`
  });

  sections.forEach(sec => observer.observe(sec));
}

/* =====================================================
   SMOOTH HOVER TILT (cards) – subtle 3D effect
   ===================================================== */
(function initTilt() {
  const cards = document.querySelectorAll('.service-card, .skill-card, .stat-box');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-6px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
      card.style.transition = 'transform 0.1s ease';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'all 0.35s cubic-bezier(0.4,0,0.2,1)';
    });
  });
})();

/* =====================================================
   COUNTER ANIMATION (stats)
   ===================================================== */
(function initCounters() {
  const nums = document.querySelectorAll('.stat-num');
  if (!nums.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.textContent);
      const suffix = el.textContent.replace(/[0-9]/g, '');
      let current = 0;
      const step = Math.ceil(target / 40);
      const interval = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current + suffix;
        if (current >= target) clearInterval(interval);
      }, 40);
      observer.unobserve(el);
    });
  }, { threshold: 0.8 });

  nums.forEach(n => observer.observe(n));
})();

/* =====================================================
   NAVBAR LOGO RIPPLE ON CLICK
   ===================================================== */
(function initLogoRipple() {
  const logo = document.querySelector('.nav-logo');
  if (!logo) return;
  logo.addEventListener('click', e => {
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute; border-radius:50%; pointer-events:none;
      background:rgba(99,102,241,0.15); transform:scale(0);
      animation:ripple 0.5s ease; width:60px; height:60px;
      left:${e.clientX - logo.getBoundingClientRect().left - 30}px;
      top:${e.clientY - logo.getBoundingClientRect().top - 30}px;
    `;
    logo.style.position = 'relative'; logo.style.overflow = 'hidden';
    logo.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });

  if (!document.getElementById('rippleKf')) {
    const s = document.createElement('style');
    s.id = 'rippleKf';
    s.textContent = '@keyframes ripple{to{transform:scale(4);opacity:0}}';
    document.head.appendChild(s);
  }
})();