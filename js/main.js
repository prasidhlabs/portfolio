/* ============================================
   PRASIDH T PRATHEESH — PORTFOLIO JS
   All functional features, simplified visuals
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── Typing Effect ─── */
  const typedEl = document.getElementById('typed-text');
  const words = [
    'Web Experiences',
    'Python Scripts',
    'UI/UX Designs',
    'Smart Solutions',
    'Creative Projects'
  ];
  let wIdx = 0, cIdx = 0, isDeleting = false;

  function type() {
    const current = words[wIdx];
    if (isDeleting) {
      typedEl.textContent = current.substring(0, cIdx - 1);
      cIdx--;
    } else {
      typedEl.textContent = current.substring(0, cIdx + 1);
      cIdx++;
    }
    if (!isDeleting && cIdx === current.length) {
      isDeleting = true;
      setTimeout(type, 1800);
      return;
    }
    if (isDeleting && cIdx === 0) {
      isDeleting = false;
      wIdx = (wIdx + 1) % words.length;
    }
    setTimeout(type, isDeleting ? 55 : 100);
  }
  type();

  /* ─── Navbar Scroll ─── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    updateActiveNav();
    handleBackToTop();
    maybeAnimateSkillBars();
    maybeAnimateCounters();
  }, { passive: true });

  /* ─── Hamburger Menu ─── */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  /* ─── Active Nav Highlight ─── */
  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }

  /* ─── Scroll Reveal ─── */
  const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  reveals.forEach(el => revealObserver.observe(el));

  /* ─── Skill Bars Animation ─── */
  let skillsAnimated = false;
  function maybeAnimateSkillBars() {
    if (skillsAnimated) return;
    const sec = document.getElementById('skills');
    if (!sec) return;
    if (sec.getBoundingClientRect().top < window.innerHeight * 0.85) {
      document.querySelectorAll('.skill-fill').forEach((bar, i) => {
        setTimeout(() => {
          bar.style.width = bar.dataset.width + '%';
        }, i * 80);
      });
      skillsAnimated = true;
    }
  }

  /* ─── Counter Animation ─── */
  let countersAnimated = false;
  function maybeAnimateCounters() {
    if (countersAnimated) return;
    const sec = document.getElementById('about');
    if (!sec) return;
    if (sec.getBoundingClientRect().top < window.innerHeight * 0.85) {
      document.querySelectorAll('.stat-num').forEach(el => {
        const target = parseInt(el.dataset.target);
        let count = 0;
        const step = Math.max(1, Math.ceil(target / 25));
        const timer = setInterval(() => {
          count += step;
          if (count >= target) {
            el.textContent = target + '+';
            clearInterval(timer);
          } else {
            el.textContent = count;
          }
        }, 50);
      });
      countersAnimated = true;
    }
  }

  /* ─── Back to Top ─── */
  const backToTop = document.getElementById('back-to-top');
  function handleBackToTop() {
    backToTop.classList.toggle('visible', window.scrollY > 400);
  }
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ─── Smooth Scroll for Anchor Links ─── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ─── Contact Form Validation ─── */
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let valid = true;

    // Clear errors
    ['error-name','error-email','error-message'].forEach(id => {
      document.getElementById(id).textContent = '';
    });

    if (!name) { document.getElementById('error-name').textContent = 'Name is required.'; valid = false; }
    if (!email || !emailRegex.test(email)) { document.getElementById('error-email').textContent = 'A valid email is required.'; valid = false; }
    if (!message) { document.getElementById('error-message').textContent = 'Message cannot be empty.'; valid = false; }

    if (valid) {
      const btn = document.getElementById('form-submit-btn');
      const btnText = document.getElementById('btn-text');
      btn.disabled = true;
      btnText.textContent = 'Sending...';
      setTimeout(() => {
        document.getElementById('form-success').classList.remove('hidden');
        form.reset();
        btn.disabled = false;
        btnText.textContent = 'Send Message';
        setTimeout(() => document.getElementById('form-success').classList.add('hidden'), 5000);
      }, 900);
    }
  });

  /* ─── Run on load ─── */
  updateActiveNav();
  handleBackToTop();
  maybeAnimateSkillBars();
  maybeAnimateCounters();

});
