document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, {threshold:0.15});

  document.querySelectorAll('.card, .testimonial, .hero-content')
    .forEach(el => observer.observe(el));
});
