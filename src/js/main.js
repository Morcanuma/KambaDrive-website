// KambaDrive Website — Main JS

document.addEventListener('DOMContentLoaded', () => {
  // --- Header scroll effect ---
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  // --- Mobile menu toggle ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Active nav link ---
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // --- FAQ accordion ---
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const wasActive = item.classList.contains('active');

      // Close all
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));

      // Toggle clicked
      if (!wasActive) {
        item.classList.add('active');
      }
    });
  });

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- Scroll reveal animation ---
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.mission-card, .step-card, .testimonial-card, .pricing-card, .feature-row, .value-card, .timeline-item, .faq-item, .stat-card, .referral-step, .team-card, .featured-profile, .download-card, .news-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Revealed class
  const style = document.createElement('style');
  style.textContent = '.revealed { opacity: 1 !important; transform: translateY(0) !important; }';
  document.head.appendChild(style);

  // --- Earnings Calculator ---
  const calcRides = document.getElementById('calc-rides');
  const calcAvg = document.getElementById('calc-avg');
  const calcDays = document.getElementById('calc-days');

  function formatKz(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function updateCalc() {
    if (!calcRides || !calcAvg || !calcDays) return;

    const rides = parseInt(calcRides.value);
    const avg = parseInt(calcAvg.value);
    const days = parseInt(calcDays.value);

    document.getElementById('calc-rides-val').textContent = rides;
    document.getElementById('calc-avg-val').textContent = formatKz(avg) + ' Kz';
    document.getElementById('calc-days-val').textContent = days;

    const weeklyGross = rides * avg * days;
    const tradComm = Math.round(weeklyGross * 0.25);
    const tradNet = weeklyGross - tradComm;
    const kambaNet = weeklyGross - 10000;

    document.getElementById('calc-trad-week').textContent = formatKz(tradNet) + ' Kz/semana';
    document.getElementById('calc-trad-lost').textContent = formatKz(tradComm) + ' Kz';
    document.getElementById('calc-kamba-week').textContent = formatKz(kambaNet) + ' Kz/semana';
    document.getElementById('calc-saving').textContent = formatKz(kambaNet - tradNet) + ' Kz/semana';
  }

  if (calcRides) {
    calcRides.addEventListener('input', updateCalc);
    calcAvg.addEventListener('input', updateCalc);
    calcDays.addEventListener('input', updateCalc);
    updateCalc();
  }

  // --- Pre-register form ---
  const form = document.querySelector('.preregister-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const phone = form.querySelector('input[name="phone"]');
      if (phone && phone.value.trim()) {
        // WhatsApp redirect with pre-filled message
        const msg = encodeURIComponent(
          'Quero fazer pre-registo no KambaDrive! O meu numero: ' + phone.value.trim()
        );
        window.open('https://wa.me/244999999999?text=' + msg, '_blank');
        phone.value = '';
      }
    });
  }

  // --- Contact form ---
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('[name="name"]');
      const message = contactForm.querySelector('[name="message"]');
      if (name && message) {
        const msg = encodeURIComponent(
          'Contacto via site KambaDrive\nNome: ' + name.value +
          '\nMensagem: ' + message.value
        );
        window.open('https://wa.me/244999999999?text=' + msg, '_blank');
        contactForm.reset();
      }
    });
  }
});
