document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const toggleBtn = document.querySelector('#menu-toggle');
  const mobileMenu = document.querySelector('#mobile-menu');
  if (toggleBtn && mobileMenu) {
    const setMenuOpen = (open) => {
      mobileMenu.style.display = open ? 'flex' : 'none';
      toggleBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };
    toggleBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.style.display === 'flex';
      setMenuOpen(!isOpen);
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    });
  }

  // Reveal on scroll
  const revealables = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealables.forEach(el => observer.observe(el));

  // Smooth scroll for same-page links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId.length > 1) {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // Active nav link highlighting
  const currentPath = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.endsWith(currentPath)) {
      link.classList.add('active');
    }
  });

  // Intake form handling
  const intakeForm = document.querySelector('#intake-form');
  if (intakeForm) {
    intakeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(intakeForm);
      const data = Object.fromEntries(formData.entries());
      console.log('Patient Intake Submission:', data);
      const alertEl = document.querySelector('#intake-success');
      if (alertEl) {
        alertEl.style.display = 'block';
        alertEl.textContent = 'Thank you. Your request has been received. Our team will contact you to confirm your appointment.';
      }
      intakeForm.reset();
    });
  }

  // Contact form handling
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData.entries());
      console.log('Contact Form Submission:', data);
      const alertEl = document.querySelector('#contact-success');
      if (alertEl) {
        alertEl.style.display = 'block';
        alertEl.textContent = 'Thanks for reaching out. We will get back to you shortly.';
      }
      contactForm.reset();
    });
  }

  // Footer year
  const yearEl = document.querySelector('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}); 