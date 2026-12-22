/* ============================================================================
   Nikitha Boddana — Personal Developer Portfolio
   Lightweight Vanilla JavaScript Interactions
   ============================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // Enable progressive scroll-reveal styling only when JS is active
  document.documentElement.classList.add('js-ready');

  const header = document.getElementById('site-header');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const mobileNavLinks = Array.from(document.querySelectorAll('.mobile-nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  /* ------------------------------------------------------------------------
     1. Project Preview Data (matches exact HTML card details)
     ------------------------------------------------------------------------ */
  const projects = [
    {
      number: 'Project 01',
      title: 'TileVerse Pro',
      description:
        'A tile browsing and visualization platform designed to explore different tile patterns and layouts.',
      technologies: 'TypeScript · HTML · CSS',
      image: 'images/tileverse-pro.jpg',
      alt: 'Geometric slate and porcelain tile pattern grid representing TileVerse Pro',
    },
    {
      number: 'Project 02',
      title: 'Medical Management System',
      description:
        'A Java-based application designed to organize medical records, doctor appointments and hospital-related information.',
      technologies: 'Java · Advanced Java',
      image: 'images/medical-management.jpg',
      alt: 'Minimalist layered smoked-glass panels representing the Medical Management System',
    },
    {
      number: 'Project 03',
      title: 'Farmer Water Management',
      description:
        'A Flutter-based application focused on agricultural irrigation and water usage management.',
      technologies: 'Flutter · Dart',
      image: 'images/farmer-water.jpg',
      alt: 'Aerial view of precision agricultural irrigation channels at twilight representing Farmer Water Management',
    },
    {
      number: 'Project 04',
      title: 'Smart Learning Progress Tracker',
      description:
        'A learning and progress tracking application designed to help users organize goals and monitor learning progress.',
      technologies: 'Java · TypeScript · CSS',
      image: 'images/learning-tracker.jpg',
      alt: 'Ascending dark geometric milestone blocks symbolizing Smart Learning Progress Tracker',
    },
    {
      number: 'Project 05',
      title: 'IR Sentinel',
      description:
        'An infrared movement monitoring and alert application designed for monitoring fields and premises.',
      technologies: 'TypeScript · CSS',
      image: 'images/ir-sentinel.jpg',
      alt: 'Precision optical infrared sensor lens macro photo representing IR Sentinel',
    },
  ];

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const closeMobileMenu = () => {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.classList.remove('is-open');
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.hidden = true;
  };

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileToggle.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.hidden = !isOpen;
    });

    // Close drawer when any mobile link is tapped
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    // Close drawer if resized past mobile breakpoint
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) {
        closeMobileMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Header Scroll Elevation & Active Navigation Highlighting
     ------------------------------------------------------------------------ */
  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 18);
  };

  const setActiveNav = (activeId) => {
    const apply = (links) => {
      links.forEach((link) => {
        const href = link.getAttribute('href');
        link.classList.toggle('is-active', href === `#${activeId}`);
      });
    };
    apply(navLinks);
    apply(mobileNavLinks);
  };

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-32% 0px -56% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => {
      if (section.id !== 'achievements') {
        sectionObserver.observe(section);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Smooth Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    // Safety net: ensure above-the-fold hero elements are visible immediately
    requestAnimationFrame(() => {
      document.querySelectorAll('#home .reveal').forEach((el) => {
        el.classList.add('is-visible');
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Interactive Project Category Filter
     ------------------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll('.filter-tab'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter') || 'all';

      filterButtons.forEach((btn) => btn.classList.toggle('is-active', btn === button));

      projectCards.forEach((card) => {
        const categories = (card.getAttribute('data-category') || '').split(/\s+/);
        const shouldShow = filter === 'all' || categories.includes(filter);
        card.hidden = !shouldShow;
        if (shouldShow) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. Project Preview Lightbox Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalCloseSecondary = document.getElementById('modal-close-secondary');
  const modalImage = document.getElementById('modal-project-image');
  const modalNumber = document.getElementById('modal-project-number');
  const modalTitle = document.getElementById('modal-project-title');
  const modalDesc = document.getElementById('modal-project-description');
  const modalTech = document.getElementById('modal-project-tech');
  let lastFocusedTrigger = null;

  const openProjectModal = (index, triggerEl) => {
    const project = projects[index];
    if (!project || !modal) return;

    lastFocusedTrigger = triggerEl || null;
    if (modalImage) {
      modalImage.src = project.image;
      modalImage.alt = project.alt;
    }
    if (modalNumber) modalNumber.textContent = project.number;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalDesc) modalDesc.textContent = project.description;
    if (modalTech) modalTech.textContent = project.technologies;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  };

  const closeProjectModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  };

  document.querySelectorAll('[data-project-index]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const idx = Number.parseInt(trigger.getAttribute('data-project-index') || '', 10);
      if (!Number.isNaN(idx)) {
        openProjectModal(idx, trigger);
      }
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalCloseSecondary) modalCloseSecondary.addEventListener('click', closeProjectModal);

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeProjectModal();
      closeMobileMenu();
    }
  });

  /* ------------------------------------------------------------------------
     7. Contact Form Client-Side Validation & Draft Feedback
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('message-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameInput = document.getElementById('sender-name');
      const emailInput = document.getElementById('sender-email');
      const messageInput = document.getElementById('sender-message');

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';

      formFeedback.classList.remove('is-error');

      if (!name || !email || !message) {
        formFeedback.textContent = 'Please complete your name, email address, and message.';
        formFeedback.classList.add('is-error');
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        formFeedback.textContent = 'Please enter a valid email address.';
        formFeedback.classList.add('is-error');
        return;
      }

      formFeedback.textContent =
        `Thank you, ${name}. This static portfolio preview validated your message locally — add your email link in index.html to connect submissions.`;
      contactForm.reset();
    });
  }
});
