/* =========================================
   COREBYTE SOLUTIONS — MAIN JAVASCRIPT
   ========================================= */

'use strict';

// ---- EMAILJS CONFIGURATION ----
// ⚠️ REPLACE THESE WITH YOUR ACTUAL EMAILJS CREDENTIALS
const EMAILJS_PUBLIC_KEY   = 'YOUR_PUBLIC_KEY';       // e.g. 'abc123XYZ'
const EMAILJS_SERVICE_ID   = 'YOUR_SERVICE_ID';       // e.g. 'service_xxxxxx'
const EMAILJS_TEMPLATE_ID  = 'YOUR_TEMPLATE_ID';      // e.g. 'template_xxxxxx'

// ---- WHATSAPP NUMBER ----
// ⚠️ REPLACE WITH YOUR ACTUAL WHATSAPP NUMBER (with country code, no spaces/dashes)
const WHATSAPP_NUMBER = '919876543210';

// ===========================
//  PRELOADER
// ===========================
window.addEventListener('load', () => {
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.classList.add('hidden');
      setTimeout(() => { preloader.remove(); }, 700);
    }
    // Trigger hero animations
    document.querySelectorAll('.hero [data-reveal], .hero-title .line').forEach((el, i) => {
      el.style.animationDelay = `${i * 0.12}s`;
    });
    revealOnScroll(); // initial check
  }, 1600);
});

// ===========================
//  CUSTOM CURSOR
// ===========================
const cursorDot  = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

if (cursorDot && cursorRing && window.matchMedia('(pointer: fine)').matches) {
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, .service-card, .product-card, .wu-card, .trade-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorDot.style.width  = '12px';
      cursorDot.style.height = '12px';
      cursorRing.style.width = '56px';
      cursorRing.style.height= '56px';
      cursorRing.style.borderColor = 'rgba(59,130,246,0.8)';
    });
    el.addEventListener('mouseleave', () => {
      cursorDot.style.width  = '8px';
      cursorDot.style.height = '8px';
      cursorRing.style.width = '36px';
      cursorRing.style.height= '36px';
      cursorRing.style.borderColor = 'rgba(59,130,246,0.5)';
    });
  });
}

// ===========================
//  NAVIGATION
// ===========================
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNav();
  checkBackToTop();
});

hamburger && hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close mobile nav on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Active nav link on scroll
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinkEls.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}

// ===========================
//  SCROLL REVEAL
// ===========================
function revealOnScroll() {
  const revealEls = document.querySelectorAll('[data-reveal], [data-reveal-right]');
  revealEls.forEach((el, index) => {
    const rect = el.getBoundingClientRect();
    const windowH = window.innerHeight;
    if (rect.top < windowH - 80) {
      // Stagger siblings
      const siblings = Array.from(el.parentElement.children).filter(c => c.hasAttribute('data-reveal') || c.hasAttribute('data-reveal-right'));
      const sibIndex = siblings.indexOf(el);
      setTimeout(() => {
        el.classList.add('revealed');
      }, sibIndex * 100);
    }
  });
}

window.addEventListener('scroll', revealOnScroll, { passive: true });
window.addEventListener('resize', revealOnScroll, { passive: true });

// ===========================
//  COUNTER ANIMATION
// ===========================
function animateCounters() {
  const counters = document.querySelectorAll('.stat-num');
  counters.forEach(counter => {
    if (counter.dataset.animated) return;
    const rect = counter.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      counter.dataset.animated = 'true';
      const target = parseInt(counter.dataset.target);
      const duration = 1800;
      const start = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(updateCounter);
        else counter.textContent = target;
      }
      requestAnimationFrame(updateCounter);
    }
  });
}

window.addEventListener('scroll', animateCounters, { passive: true });
animateCounters(); // run on load too

// ===========================
//  BACK TO TOP
// ===========================
const backToTop = document.getElementById('backToTop');

function checkBackToTop() {
  if (backToTop) {
    if (window.scrollY > 500) backToTop.classList.add('visible');
    else backToTop.classList.remove('visible');
  }
}

backToTop && backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===========================
//  EMAILJS CONTACT FORM
// ===========================
(function initEmailJS() {
  if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }
})();

const contactForm = document.getElementById('contactForm');
const submitBtn   = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');
const formError   = document.getElementById('formError');

contactForm && contactForm.addEventListener('submit', function(e) {
  e.preventDefault();

  // Basic validation
  const requiredFields = contactForm.querySelectorAll('[required]');
  let valid = true;
  requiredFields.forEach(field => {
    field.style.borderColor = '';
    if (!field.value.trim() || (field.type === 'checkbox' && !field.checked)) {
      field.style.borderColor = '#ef4444';
      valid = false;
    }
  });
  if (!valid) {
    shakeForm();
    return;
  }

  // Show loading state
  const btnText    = submitBtn.querySelector('.btn-text');
  const btnLoading = submitBtn.querySelector('.btn-loading');
  btnText.style.display    = 'none';
  btnLoading.style.display = 'flex';
  submitBtn.disabled = true;
  formSuccess.style.display = 'none';
  formError.style.display   = 'none';

  // Build template params
  const templateParams = {
    from_name  : document.getElementById('from_name').value,
    from_email : document.getElementById('from_email').value,
    company    : document.getElementById('company').value || 'N/A',
    phone      : document.getElementById('phone').value || 'N/A',
    service    : document.getElementById('service').value,
    message    : document.getElementById('message').value,
    to_name    : 'Corebyte Solutions Team',
  };

  if (typeof emailjs !== 'undefined' && EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID') {
    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
      .then(() => {
        formSuccess.style.display = 'flex';
        contactForm.reset();
        scrollIntoViewSmoothly(formSuccess);
      })
      .catch((error) => {
        console.error('EmailJS Error:', error);
        formError.style.display = 'flex';
      })
      .finally(() => {
        btnText.style.display    = 'flex';
        btnLoading.style.display = 'none';
        submitBtn.disabled = false;
      });
  } else {
    // Demo mode — EmailJS not configured yet
    setTimeout(() => {
      formSuccess.style.display = 'flex';
      formSuccess.innerHTML = '<i class="fas fa-info-circle"></i> Demo mode: Configure EmailJS credentials in js/main.js to enable real email sending.';
      contactForm.reset();
      btnText.style.display    = 'flex';
      btnLoading.style.display = 'none';
      submitBtn.disabled = false;
    }, 1200);
  }
});

function shakeForm() {
  const wrap = document.querySelector('.contact-form-wrap');
  wrap.style.animation = 'shake 0.4s ease';
  setTimeout(() => { wrap.style.animation = ''; }, 400);
}

function scrollIntoViewSmoothly(el) {
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ===========================
//  WHATSAPP BUTTON UPDATE
// ===========================
const waBtn = document.querySelector('.whatsapp-fab');
if (waBtn && WHATSAPP_NUMBER !== '919876543210') {
  waBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Corebyte%20Solutions%2C%20I%27m%20interested%20in%20your%20services.`;
}

// ===========================
//  SMOOTH ANCHOR SCROLL
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href').slice(1);
    const target   = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      const offset = navbar ? navbar.offsetHeight + 16 : 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===========================
//  CARD TILT EFFECT
// ===========================
document.querySelectorAll('.product-card, .service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 8;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -8;
    card.style.transform = `perspective(600px) rotateY(${x}deg) rotateX(${y}deg) translateY(-5px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ===========================
//  CSS SHAKE KEYFRAME (inject)
// ===========================
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%,100% { transform: translateX(0); }
    20% { transform: translateX(-8px); }
    40% { transform: translateX(8px); }
    60% { transform: translateX(-5px); }
    80% { transform: translateX(5px); }
  }
`;
document.head.appendChild(shakeStyle);

// ===========================
//  ACTIVE SECTION HIGHLIGHT
// ===========================
// Trigger first reveal immediately for visible elements
document.addEventListener('DOMContentLoaded', () => {
  revealOnScroll();
  updateActiveNav();
});
