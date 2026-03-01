/* =============================================
   LUMINA GROUP — COMPANY PROFILE JS
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- NAVBAR SCROLL & HAMBURGER ---- */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close mobile nav on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* ---- REVEAL ON SCROLL ---- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal, .reveal-right').forEach(el => {
    revealObserver.observe(el);
  });

  /* ---- COUNT-UP ANIMATION ---- */
  const countEls = document.querySelectorAll('.count-up');
  let counted = false;

  const countObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !counted) {
      counted = true;
      countEls.forEach(el => {
        const target = parseInt(el.closest('.stat-item').dataset.count);
        const duration = 1800;
        const step = Math.ceil(target / (duration / 16));
        let current = 0;

        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = current.toLocaleString('id-ID');
          if (current >= target) clearInterval(timer);
        }, 16);
      });
    }
  }, { threshold: 0.4 });

  const statsSection = document.querySelector('.stats');
  if (statsSection) countObserver.observe(statsSection);

  /* ---- TESTIMONIAL SLIDER ---- */
  const cards = document.querySelectorAll('.testi-card');
  const dots = document.querySelectorAll('.dot');
  let currentTesti = 0;
  let autoSlide;

  function showTesti(idx) {
    cards.forEach(c => c.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    cards[idx].classList.add('active');
    dots[idx].classList.add('active');
    currentTesti = idx;
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      showTesti(parseInt(dot.dataset.idx));
      resetAutoSlide();
    });
  });

  function resetAutoSlide() {
    clearInterval(autoSlide);
    autoSlide = setInterval(() => {
      showTesti((currentTesti + 1) % cards.length);
    }, 4500);
  }

  resetAutoSlide();

  /* ---- CONTACT FORM ---- */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.textContent = 'Mengirim...';
      btn.disabled = true;

      setTimeout(() => {
        formSuccess.classList.add('show');
        contactForm.reset();
        btn.textContent = 'Kirim Pesan →';
        btn.disabled = false;

        setTimeout(() => formSuccess.classList.remove('show'), 5000);
      }, 1500);
    });
  }

  /* ---- SMOOTH ACTIVE LINK HIGHLIGHT ---- */
  const sections = document.querySelectorAll('section[id]');

  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.querySelectorAll('a').forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--primary)' : '';
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => activeObserver.observe(s));

  /* ---- SERVICE CARD HOVER TILT ---- */
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-6px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
      card.style.transition = 'transform 0.1s';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.3s, box-shadow 0.3s';
    });
  });

});
