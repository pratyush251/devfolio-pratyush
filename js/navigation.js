export function initNavigation() {
  // Active nav link on scroll spy using IntersectionObserver (more performant)
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');

  if (sections.length > 0 && navLinks.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px', // triggers when section is in the middle of viewport
      threshold: 0
    };

    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === currentId);
          });
        }
      });
    }, observerOptions);

    sections.forEach(section => navObserver.observe(section));
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Resume Modal logic
  const openResume = document.getElementById('openResume');
  const closeResume = document.getElementById('closeResume');
  const resumeModal = document.getElementById('resumeModal');

  if (openResume && closeResume && resumeModal) {
    openResume.addEventListener('click', () => {
      resumeModal.classList.add('active');
    });
    closeResume.addEventListener('click', () => {
      resumeModal.classList.remove('active');
    });
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) {
        resumeModal.classList.remove('active');
      }
    });
  }
}
