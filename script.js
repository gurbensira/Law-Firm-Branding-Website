// ===================================================
//  Initialize Lucide icons
// ===================================================
lucide.createIcons();

// ===================================================
//  Navbar — add .scrolled class on scroll
// ===================================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ===================================================
//  Smooth scroll — offset for fixed navbar height
// ===================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ===================================================
//  Mobile menu toggle
// ===================================================
const hamburger   = document.getElementById('hamburger');
const mobileMenu  = document.getElementById('mobileMenu');

function openMenu() {
  mobileMenu.classList.add('open');
  hamburger.innerHTML = '<i data-lucide="x"></i>';
  lucide.createIcons();
  hamburger.setAttribute('aria-label', 'סגור תפריט');
}

function closeMenu() {
  mobileMenu.classList.remove('open');
  hamburger.innerHTML = '<i data-lucide="menu"></i>';
  lucide.createIcons();
  hamburger.setAttribute('aria-label', 'פתח תפריט');
}

hamburger.addEventListener('click', () => {
  mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
});

// Close mobile menu when any link is clicked
document.querySelectorAll('.mobile-link, .mobile-cta').forEach(link => {
  link.addEventListener('click', closeMenu);
});

// ===================================================
//  Scroll-triggered fade-in (IntersectionObserver)
//  Siblings inside the same parent are staggered
// ===================================================
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px',
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el     = entry.target;
    const parent = el.parentElement;

    // Find the index among un-animated siblings to create a stagger
    const siblings = [...parent.querySelectorAll('.fade-in:not(.visible)')];
    const index    = siblings.indexOf(el);
    const delay    = Math.max(0, index) * 90; // 90 ms between each

    setTimeout(() => {
      el.classList.add('visible');
    }, delay);

    observer.unobserve(el);
  });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ===================================================
//  Contact form — show success message, then reset
// ===================================================
const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = form.querySelector('button[type="submit"]');
  btn.disabled    = true;
  btn.textContent = 'שולח...';

  // Simulate async submission (replace with real fetch if needed)
  setTimeout(() => {
    form.reset();
    formSuccess.classList.add('show');
    btn.disabled    = false;
    btn.textContent = 'שלח פנייה';

    // Auto-hide success message after 5 s
    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  }, 800);
});
