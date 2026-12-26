/* ============================================================================
   Nikitha Boddana — Personal Developer Portfolio
   SkillMe Week 2: Responsive Layout & Dynamic Project Cards (Vanilla JS)
   ============================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // Confirm that the JavaScript file loaded cleanly
  console.log('Portfolio script loaded successfully.');

  // Enable progressive scroll-reveal styling only when JS is active
  document.documentElement.classList.add('js-ready');

  const header = document.querySelector('#site-header');
  const mobileToggle = document.querySelector('#mobile-menu-toggle');
  const mobileDrawer = document.querySelector('#mobile-nav-drawer');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const mobileNavLinks = Array.from(document.querySelectorAll('.mobile-nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const projectsContainer = document.querySelector('#projects-container');
  const filterButtons = Array.from(document.querySelectorAll('.filter-tab'));

  /* ------------------------------------------------------------------------
     1. Single Source of Truth: Project Data Array
     To add a new project, append a new object below with:
       id, title, description, tags, link, image
     ("number" and "alt" are optional and auto-generated if omitted.)
     ------------------------------------------------------------------------ */
  const projects = [
    {
      id: 'tileverse-pro',
      number: 'Project 01',
      title: 'TileVerse Pro',
      description:
        'A tile browsing and visualization platform designed to explore different tile patterns and layouts.',
      tags: ['TypeScript', 'HTML', 'CSS'],
      link: 'https://github.com/nikithaboddana-stack',
      image: 'images/tileverse-pro.jpg',
      alt: 'Geometric slate and porcelain tile pattern grid representing TileVerse Pro',
    },
    {
      id: 'medical-management-system',
      number: 'Project 02',
      title: 'Medical Management System',
      description:
        'A Java-based application designed to organize medical records, doctor appointments and hospital-related information.',
      tags: ['Java', 'Advanced Java'],
      link: 'https://github.com/nikithaboddana-stack',
      image: 'images/medical-management.jpg',
      alt: 'Minimalist layered smoked-glass panels representing the Medical Management System',
    },
    {
      id: 'farmer-water-management',
      number: 'Project 03',
      title: 'Farmer Water Management',
      description:
        'A Flutter-based application focused on agricultural irrigation and water usage management.',
      tags: ['Flutter', 'Dart'],
      link: 'https://github.com/nikithaboddana-stack',
      image: 'images/farmer-water.jpg',
      alt: 'Aerial view of precision agricultural irrigation channels at twilight representing Farmer Water Management',
    },
    {
      id: 'smart-learning-progress-tracker',
      number: 'Project 04',
      title: 'Smart Learning Progress Tracker',
      description:
        'A learning and progress tracking application designed to help users organize goals and monitor learning progress.',
      tags: ['Java', 'TypeScript', 'CSS'],
      link: 'https://github.com/nikithaboddana-stack',
      image: 'images/learning-tracker.jpg',
      alt: 'Ascending dark geometric milestone blocks symbolizing Smart Learning Progress Tracker',
    },
    {
      id: 'ir-sentinel',
      number: 'Project 05',
      title: 'IR Sentinel',
      description:
        'An infrared movement monitoring and alert application designed for monitoring fields and premises.',
      tags: ['TypeScript', 'CSS'],
      link: 'https://github.com/nikithaboddana-stack',
      image: 'images/ir-sentinel.jpg',
      alt: 'Precision optical infrared sensor lens macro photo representing IR Sentinel',
    },
  ];

  /* ------------------------------------------------------------------------
     2. Safety Helpers for Dynamic Template Literals
     ------------------------------------------------------------------------ */
  const escapeHtml = (value) =>
    String(value ?? '').replace(/[&<>"']/g, (char) => {
      const entities = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      };
      return entities[char] || char;
    });

  const getSafeUrl = (rawUrl) => {
    if (typeof rawUrl !== 'string') return '';
    const trimmed = rawUrl.trim();
    if (!trimmed) return '';
    if (/^(https?:\/\/|mailto:|images\/|\.\/)/i.test(trimmed)) {
      return trimmed;
    }
    return '';
  };

  const formatCardNumber = (project, fallbackIndex) => {
    if (project.number) {
      const digits = String(project.number).replace(/\D+/g, '');
      if (digits) return digits.padStart(2, '0');
    }
    return String(fallbackIndex + 1).padStart(2, '0');
  };

  /* ------------------------------------------------------------------------
     3. Dynamic Project Card Rendering
     ------------------------------------------------------------------------ */
  function renderProjects(projectList) {
    if (!projectsContainer) return;

    // Clear existing cards before each render
    projectsContainer.innerHTML = '';

    if (!Array.isArray(projectList) || projectList.length === 0) {
      projectsContainer.innerHTML = `
        <p class="projects-empty">
          No projects match the selected filter yet. Try choosing another technology or view all projects.
        </p>
      `;
      return;
    }

    const cardsMarkup = projectList
      .map((project, index) => {
        const safeId = escapeHtml(project.id || `project-${index + 1}`);
        const safeTitle = escapeHtml(project.title || 'Untitled Project');
        const safeDescription = escapeHtml(project.description || '');
        const safeAlt = escapeHtml(project.alt || `${project.title || 'Project'} preview`);
        const safeImage = getSafeUrl(project.image);
        const safeLink = getSafeUrl(project.link);
        const globalIndex = projects.findIndex((item) => item.id === project.id);
        const displayNumber = escapeHtml(
          formatCardNumber(project, globalIndex >= 0 ? globalIndex : index)
        );
        const tags = Array.isArray(project.tags) ? project.tags : [];

        const techMarkup =
          tags.length > 0
            ? tags
                .map((tag) => `<span>${escapeHtml(tag)}</span>`)
                .join('<span class="sep" aria-hidden="true">·</span>')
            : '<span>Project</span>';

        const mediaMarkup = safeImage
          ? `
              <img
                src="${escapeHtml(safeImage)}"
                alt="${safeAlt}"
                width="800"
                height="600"
                loading="lazy"
                referrerpolicy="no-referrer"
              />
            `
          : `<div class="project-media-fallback" role="img" aria-label="${safeAlt}">${safeTitle}</div>`;

        const linkMarkup = safeLink
          ? `
              <a
                href="${escapeHtml(safeLink)}"
                target="_blank"
                rel="noopener noreferrer"
                class="project-link-secondary"
                aria-label="GitHub link for ${safeTitle}"
              >
                GitHub Link
              </a>
            `
          : `<span class="project-link-disabled">Link coming soon</span>`;

        return `
          <article class="project-card reveal is-visible" data-project-id="${safeId}">
            <div class="project-media">
              ${mediaMarkup}
              <div class="project-media-scrim" aria-hidden="true"></div>
              <span class="project-number">${displayNumber}</span>
            </div>
            <div class="project-body">
              <h3 class="project-title">${safeTitle}</h3>
              <p class="project-description">${safeDescription}</p>
              <p class="project-tech">${techMarkup}</p>
              <div class="project-links">
                <button
                  type="button"
                  class="project-link-primary"
                  data-project-id="${safeId}"
                >
                  <span>View Project</span>
                  <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </button>
                ${linkMarkup}
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    projectsContainer.innerHTML = cardsMarkup;
  }

  // Graceful runtime fallback if any project image fails to load
  if (projectsContainer) {
    projectsContainer.addEventListener(
      'error',
      (event) => {
        const target = event.target;
        if (!(target instanceof HTMLImageElement)) return;
        const card = target.closest('.project-card');
        const titleEl = card ? card.querySelector('.project-title') : null;
        const fallback = document.createElement('div');
        fallback.className = 'project-media-fallback';
        fallback.setAttribute('role', 'img');
        fallback.setAttribute('aria-label', target.alt || 'Project image unavailable');
        fallback.textContent = titleEl ? titleEl.textContent : 'Project Preview';
        target.replaceWith(fallback);
      },
      true
    );
  }

  // Initial dynamic render of all projects
  renderProjects(projects);

  /* ------------------------------------------------------------------------
     4. Mobile Hamburger Navigation
     ------------------------------------------------------------------------ */
  const closeMobileMenu = (restoreFocus = false) => {
    if (!mobileToggle || !mobileDrawer) return;
    const wasOpen = mobileDrawer.classList.contains('open');
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileToggle.classList.remove('open');
    mobileToggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus && wasOpen) {
      mobileToggle.focus();
    }
  };

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileToggle.classList.toggle('open', isOpen);
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    });

    // Close drawer automatically when any mobile navigation link is clicked
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeMobileMenu(false));
    });

    // Close drawer automatically if resized above the mobile breakpoint
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) {
        closeMobileMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Header Scroll Elevation & Active Navigation Highlighting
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
     6. Smooth Scroll Reveal Animations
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

    // Ensure above-the-fold hero elements are visible immediately
    requestAnimationFrame(() => {
      document.querySelectorAll('#home .reveal').forEach((el) => {
        el.classList.add('is-visible');
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Project Category Filter Buttons (using Array.filter())
     ------------------------------------------------------------------------ */
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedCategory = button.getAttribute('data-filter') || 'all';

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });

      if (selectedCategory === 'all') {
        renderProjects(projects);
      } else {
        const filteredProjects = projects.filter(
          (project) => Array.isArray(project.tags) && project.tags.includes(selectedCategory)
        );
        renderProjects(filteredProjects);
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Project Preview Lightbox Modal (event delegation for dynamic cards)
     ------------------------------------------------------------------------ */
  const modal = document.querySelector('#project-modal');
  const modalCloseBtn = document.querySelector('#modal-close-btn');
  const modalCloseSecondary = document.querySelector('#modal-close-secondary');
  const modalImage = document.querySelector('#modal-project-image');
  const modalNumber = document.querySelector('#modal-project-number');
  const modalTitle = document.querySelector('#modal-project-title');
  const modalDesc = document.querySelector('#modal-project-description');
  const modalTech = document.querySelector('#modal-project-tech');
  const modalPrimaryLink = modal ? modal.querySelector('.modal-actions a') : null;
  let lastFocusedTrigger = null;

  const openProjectModal = (projectId, triggerEl) => {
    const projectIndex = projects.findIndex((item) => item.id === projectId);
    const project = projects[projectIndex];
    if (!project || !modal) return;

    lastFocusedTrigger = triggerEl || null;
    const safeImage = getSafeUrl(project.image);
    const safeLink = getSafeUrl(project.link);

    if (modalImage) {
      if (safeImage) {
        modalImage.hidden = false;
        modalImage.src = safeImage;
        modalImage.alt = project.alt || `${project.title} preview`;
      } else {
        modalImage.hidden = true;
        modalImage.removeAttribute('src');
        modalImage.alt = '';
      }
    }

    if (modalNumber) {
      modalNumber.textContent = project.number || `Project ${formatCardNumber(project, projectIndex)}`;
    }
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalDesc) modalDesc.textContent = project.description;
    if (modalTech) {
      modalTech.textContent = Array.isArray(project.tags) ? project.tags.join(' · ') : '';
    }
    if (modalPrimaryLink) {
      if (safeLink) {
        modalPrimaryLink.hidden = false;
        modalPrimaryLink.href = safeLink;
      } else {
        modalPrimaryLink.hidden = true;
      }
    }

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

  // Delegate clicks on dynamically rendered "View Project" buttons
  if (projectsContainer) {
    projectsContainer.addEventListener('click', (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const trigger = target.closest('button[data-project-id]');
      if (!trigger || !projectsContainer.contains(trigger)) return;
      const projectId = trigger.getAttribute('data-project-id');
      if (projectId) {
        openProjectModal(projectId, trigger);
      }
    });
  }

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
      closeMobileMenu(true);
    }
  });

  /* ------------------------------------------------------------------------
     9. Contact Form Client-Side Validation & Draft Feedback
     ------------------------------------------------------------------------ */
  const contactForm = document.querySelector('#message-form');
  const formFeedback = document.querySelector('#form-feedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameInput = document.querySelector('#sender-name');
      const emailInput = document.querySelector('#sender-email');
      const messageInput = document.querySelector('#sender-message');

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

      formFeedback.textContent = `Thank you, ${name}. Your message has been validated locally — please reach out directly at nikithaboddana@gmail.com.`;
      contactForm.reset();
    });
  }
});
