// ── Scroll reveal (sections & timeline items) ──────────────────────────────
const revealEls = document.querySelectorAll('.reveal, .tl-item');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObserver.observe(el));

// ── Skill bar animations ───────────────────────────────────────────────────
const skillsSection = document.querySelector('#skills');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.pct + '%';
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

if (skillsSection) skillObserver.observe(skillsSection);

// ── Animated counters ──────────────────────────────────────────────────────
const heroStats = document.querySelector('.hero-stats');
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.count-up').forEach(el => {
        const target = +el.dataset.target;
        let current = 0;
        const step = target / 40;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = Math.floor(current);
        }, 30);
      });
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

if (heroStats) countObserver.observe(heroStats);

// ── Active nav link on scroll ──────────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 80) {
      current = section.id;
    }
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === '#' + current
      ? 'var(--text)'
      : '';
  });
});

// ── Contact form submit ────────────────────────────────────────────────────
const sendBtn = document.querySelector('.contact-form .btn-primary');
if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    alert('Message sent! Mark will get back to you soon.');
  });
}