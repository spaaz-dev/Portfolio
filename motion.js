const preference = matchMedia('(prefers-reduced-motion: reduce)');

async function startMotion() {
  const { animate, stagger } = await import('./assets/anime.esm.min.js');
  if (preference.matches) return;

  const active = new Set();

  function enter(targets, { distance = 16, duration = 550, delay = 0, scale = 1 } = {}) {
    if (!targets.length || preference.matches) return;

    const animation = animate(targets, {
      translateY: [distance, 0],
      scale: [scale, 1],
      opacity: [0.7, 1],
      duration,
      delay,
      ease: 'outCubic',
      onComplete: instance => active.delete(instance)
    });
    active.add(animation);
  }

  enter(document.querySelectorAll('.hero-copy > *, .page-hero .container > *'), {
    distance: 18,
    duration: 680,
    delay: stagger(65)
  });

  const observer = new IntersectionObserver(entries => {
    const entering = [];
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      entering.push(entry.target);
    }

    enter(entering, { delay: (_, index) => Math.min(index * 45, 180) });
  }, { threshold: 0.12 });

  document.querySelectorAll(
    '.section-head, .grid > *, .service-list > *, .footer .container'
  ).forEach(element => observer.observe(element));

  preference.addEventListener('change', () => {
    if (!preference.matches) return;

    observer.disconnect();
    for (const animation of active) animation.complete();
    active.clear();
  });
}

if (!preference.matches) startMotion();
