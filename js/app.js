document.addEventListener('DOMContentLoaded', () => {
  /* --- Mobile Menu Toggle --- */
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  /* --- Scroll Reveal Animation --- */
  function reveal() {
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    for (let i = 0; i < reveals.length; i++) {
      const windowHeight = window.innerHeight;
      const elementTop = reveals[i].getBoundingClientRect().top;
      const elementVisible = 100; // when to reveal

      if (elementTop < windowHeight - elementVisible) {
        reveals[i].classList.add('active');
      }
    }
  }

  window.addEventListener('scroll', reveal);
  // Trigger once on load
  reveal();

  /* --- Navbar Scroll Effect --- */
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(2, 12, 27, 0.95)';
      navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
    } else {
      navbar.style.background = 'rgba(2, 12, 27, 0.85)';
      navbar.style.boxShadow = 'none';
    }
  });

  /* --- FAQ Accordion --- */
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', function() {
      const parentItem = this.parentElement;
      
      // Close other active items if desired (optional)
      const currentlyActive = document.querySelector('.accordion-item.active');
      if(currentlyActive && currentlyActive !== parentItem) {
        currentlyActive.classList.remove('active');
      }

      // Toggle current item
      parentItem.classList.toggle('active');
    });
  });
});
