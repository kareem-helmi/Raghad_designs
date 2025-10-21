// Smooth navbar color change on scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.glass-nav');
    if (window.scrollY > 80) {
      nav.style.background = 'rgba(255, 255, 255, 0.95)';
      nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
    } else {
      nav.style.background = 'rgba(255,255,255,0.75)';
      nav.style.boxShadow = 'none';
    }
  });
  
  // Initialize AOS
  AOS.init({
    duration: 1000,
    once: true,
    offset: 100
  });
  