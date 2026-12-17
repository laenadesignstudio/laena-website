/* Motion supports the actual project showcase. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), {threshold: .08});
  document.querySelectorAll('.about-copy-heading,.about-writing,.service-list article,.work-item,.steps article').forEach((element, i) => {
    element.classList.add('reveal-ready'); element.style.transitionDelay = `${i % 3 * 60}ms`; observer.observe(element);
  });
  document.querySelectorAll('.project-grid .project').forEach(card => {
    card.addEventListener('pointermove', event => {
      if (reduced.matches || event.pointerType !== 'mouse') return;
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - .5, y = (event.clientY - box.top) / box.height - .5;
      card.style.transform = `perspective(1000px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    card.addEventListener('blur', () => { card.style.transform = ''; });
  });
})();
