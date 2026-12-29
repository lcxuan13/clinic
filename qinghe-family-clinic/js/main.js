(() => {
 const backTop = document.querySelector('.back-top');
 const update = () => backTop?.classList.toggle('is-visible', window.scrollY > 500);
 window.addEventListener('scroll', update, {passive:true}); update();
 backTop?.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
 // Respect reduced-motion preferences and reveal content progressively.
 if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
   const observer = new IntersectionObserver(entries => entries.forEach(entry => {
     if (entry.isIntersecting) { entry.target.classList.add('is-revealed'); observer.unobserve(entry.target); }
   }), {threshold:.12});
   document.querySelectorAll('.service-feature-card,.home-article,.values-grid article,.doctor-card,.article-card,.service-list-card').forEach(el => {
     el.classList.add('reveal-ready'); observer.observe(el);
   });
 }
})();
