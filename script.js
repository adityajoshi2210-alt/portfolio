// ==========================================================================
// 1. MOBILE NAVIGATION & STICKY NAVBAR
// ==========================================================================
const navbar = document.getElementById('navbar');
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navLinks = document.getElementById('navLinks');
const allNavLinks = document.querySelectorAll('.nav-link');

hamburgerBtn?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
});

allNavLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    hamburgerBtn?.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('scroll', () => {
  navbar?.classList.toggle('is-scrolled', window.scrollY > 18);
}, { passive: true });

// Highlight active section link on scroll
const sections = document.querySelectorAll('main section[id]');
const navSpyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        allNavLinks.forEach((a) => {
          a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { rootMargin: '-40% 0px -50% 0px' }
);
sections.forEach((sec) => navSpyObserver.observe(sec));

// ==========================================================================
// 2. SCROLL REVEAL ANIMATIONS
// ==========================================================================
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealElements.forEach((el) => revealObserver.observe(el));

// ==========================================================================
// 3. ANIMATED HERO COUNTERS
// ==========================================================================
const counters = document.querySelectorAll('.stat-item__num');
let countersStarted = false;

function animateCounters() {
  if (countersStarted) return;
  countersStarted = true;

  counters.forEach((counter) => {
    const target = Number(counter.dataset.target || 0);
    const duration = 1100;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = String(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  });
}

const heroSection = document.getElementById('hero');
if (heroSection) {
  const heroObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        animateCounters();
        heroObserver.disconnect();
      }
    },
    { threshold: 0.25 }
  );
  heroObserver.observe(heroSection);
}

// ==========================================================================
// 4. PROJECT TOOL FILTERING (ALL / SQL / PYTHON / EXCEL / POWER BI)
// ==========================================================================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const selected = btn.dataset.filter;

    filterButtons.forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');

    projectCards.forEach((card) => {
      const tools = (card.dataset.tools || '').split(/\s+/);
      const matches = selected === 'all' || tools.includes(selected);
      card.classList.toggle('is-hidden', !matches);
    });
  });
});

// ==========================================================================
// 5. PROJECT SCREENSHOT MODAL PREVIEW
// ==========================================================================
const modal = document.getElementById('projectModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalTags = document.getElementById('modalTags');

function openProjectModal(card) {
  const img = card.querySelector('.project-card__media img');
  const title = card.querySelector('.project-card__title');
  const desc = card.querySelector('.project-card__desc');
  const tags = card.querySelectorAll('.project-card__tags .chip');

  if (!img || !modal) return;

  modalImg.src = img.src;
  modalImg.alt = img.alt;
  modalTitle.textContent = title ? title.textContent : '';
  modalDesc.textContent = desc ? desc.textContent : '';
  modalTags.innerHTML = '';

  tags.forEach((chip) => {
    const clone = document.createElement('span');
    clone.className = 'chip';
    clone.textContent = chip.textContent;
    modalTags.appendChild(clone);
  });

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-modal-trigger]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const card = trigger.closest('.project-card');
    if (card) openProjectModal(card);
  });
});

modalClose?.addEventListener('click', closeProjectModal);
modalBackdrop?.addEventListener('click', closeProjectModal);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal && !modal.hidden) {
    closeProjectModal();
  }
});

// ==========================================================================
// 6. CONTACT FORM VALIDATION & SUBMISSION FEEDBACK
// ==========================================================================
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const subject = contactForm.subject.value.trim();
  const message = contactForm.message.value.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !emailValid || !subject || !message) {
    formStatus.textContent = 'Please complete all fields with a valid email address.';
    formStatus.classList.add('is-error');
    return;
  }

  formStatus.classList.remove('is-error');
  // Tip: Connect Formspree, EmailJS, or a backend endpoint here when deploying.
  formStatus.textContent = `Thanks, ${name}! Your message is ready to send—connect a form endpoint in script.js to deliver live submissions.`;
  contactForm.reset();
});

// ==========================================================================
// 7. CURRENT YEAR IN FOOTER
// ==========================================================================
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}