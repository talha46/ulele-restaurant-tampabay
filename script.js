/**
 * Ulele Restaurant Website — Main Script
 */

(function () {
  'use strict';

  // Elements
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const revealElements = document.querySelectorAll('.reveal');
  const menuModal = document.getElementById('menu-modal');
  const openMenuModal = document.getElementById('open-menu-modal');
  const closeMenuModal = document.getElementById('close-menu-modal');
  const menuModalBackdrop = document.getElementById('menu-modal-backdrop');
  const modalReserveLink = document.getElementById('modal-reserve-link');
  const reservationForm = document.getElementById('reservation-form');
  const eventForm = document.getElementById('event-inquiry-form');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');

  // Sticky header scroll effect
  function handleScroll() {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    updateActiveNav();
  }

  // Active nav link on scroll
  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // Mobile menu toggle
  function toggleMobileMenu() {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMobileMenu() {
    mainNav.classList.remove('open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  // Scroll reveal animation
  function initReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealElements.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  // Menu modal
  function openModal() {
    menuModal.classList.add('open');
    menuModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeMenuModal.focus();
  }

  function closeModal() {
    menuModal.classList.remove('open');
    menuModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    openMenuModal.focus();
  }

  // Toast notification
  function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    toast.setAttribute('aria-hidden', 'false');

    setTimeout(() => {
      toast.classList.remove('show');
      toast.setAttribute('aria-hidden', 'true');
    }, 4500);
  }

  // Form validation
  function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');

    requiredFields.forEach((field) => {
      field.classList.remove('error');
      if (!field.value.trim()) {
        field.classList.add('error');
        isValid = false;
      }
      if (field.type === 'email' && field.value) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(field.value)) {
          field.classList.add('error');
          isValid = false;
        }
      }
    });

    return isValid;
  }

  function handleFormSubmit(e, successMessage) {
    e.preventDefault();
    const form = e.target;

    if (!validateForm(form)) {
      showToast('Please fill in all required fields.');
      return;
    }

    // Demo: simulate submission
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    console.log('Form submitted:', data);

    form.reset();
    showToast(successMessage);
  }

  // Set minimum date for date inputs
  function setMinDates() {
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach((input) => {
      input.setAttribute('min', today);
    });
  }

  // Event listeners
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  menuToggle.addEventListener('click', toggleMobileMenu);

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // Close mobile menu on resize
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      closeMobileMenu();
    }
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        closeMobileMenu();
        if (targetId === '#menu-modal') return;
        closeModal();
      }
    });
  });

  // Menu modal events
  openMenuModal.addEventListener('click', openModal);
  closeMenuModal.addEventListener('click', closeModal);
  menuModalBackdrop.addEventListener('click', closeModal);

  modalReserveLink.addEventListener('click', () => {
    closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeMobileMenu();
    }
  });

  // Form submissions
  reservationForm.addEventListener('submit', (e) => {
    handleFormSubmit(
      e,
      'Thank you! Your reservation request has been received. We will contact you shortly to confirm.'
    );
  });

  eventForm.addEventListener('submit', (e) => {
    handleFormSubmit(
      e,
      'Thank you! Your event inquiry has been received. Our team will be in touch soon.'
    );
  });

  // Clear error state on input
  document.querySelectorAll('input, select, textarea').forEach((field) => {
    field.addEventListener('input', () => field.classList.remove('error'));
    field.addEventListener('change', () => field.classList.remove('error'));
  });

  // Init
  initReveal();
  setMinDates();
})();
