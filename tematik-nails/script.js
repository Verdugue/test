// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile burger menu
const burger = document.getElementById('burger');
const navUl = document.querySelector('nav ul');
burger.addEventListener('click', () => {
  navUl.classList.toggle('open');
  burger.classList.toggle('active');
});

// Close menu on link click
document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', () => {
    navUl.classList.remove('open');
    burger.classList.remove('active');
  });
});

// Scroll reveal
const revealEls = document.querySelectorAll('[data-reveal]');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach(el => observer.observe(el));

// Auto-add reveal to main sections children
document.querySelectorAll(
  '.service-card, .gallery-item, .review-card, .about-values li, .info-list li'
).forEach(el => {
  el.setAttribute('data-reveal', '');
  observer.observe(el);
});
