// Collapsible Menu
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const navAnchors = document.querySelectorAll('.nav-links a');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('active');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navAnchors.forEach(anchor => {
  anchor.addEventListener('click', () => {
    navLinks.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Scroll Animation & Active Nav Highlight
const fadeEls = document.querySelectorAll('.fade-in');
const sections = document.querySelectorAll('section[id]');

function revealVisibleElements() {
  fadeEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
}

function updateActiveNav() {
  const scrollPos = window.scrollY + 140;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollPos >= top && scrollPos < top + height) {
        navAnchors.forEach(a => a.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

window.addEventListener('load', () => {
  revealVisibleElements();
  updateActiveNav();
});

window.addEventListener('scroll', () => {
  revealVisibleElements();
  updateActiveNav();
});
