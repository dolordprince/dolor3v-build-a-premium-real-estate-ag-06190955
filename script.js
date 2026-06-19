// Premium Real Estate Agency - script.js

// Smooth scroll for navigation links
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

// FAQ accordion functionality
const faqTerms = document.querySelectorAll('.faq dt');
faqTerms.forEach(dt => {
  dt.addEventListener('click', () => {
    const isActive = dt.classList.contains('active');
    // Close all
    faqTerms.forEach(item => item.classList.remove('active'));
    // Toggle current
    if (!isActive) dt.classList.add('active');
  });
});
