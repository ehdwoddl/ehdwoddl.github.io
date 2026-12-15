(() => {
  const revealTargets = [
    ...document.querySelectorAll(
      '.showing-page > img, .showing-page > video, .showing-page > section:not(.showing-intro) > *, .showing-page > .visual-posters > img, .showing-page > footer > *, .showing-page > .lucky-feed-frame, .showing-page > .dg-footer-title, .showing-page > .cue-footer-copy, ' +
      '.oreum-page > .hero-mockup, .oreum-page > section:not(.oreum-intro):not(.oreum-footer) > :not(.character-text), .oreum-footer > :not(.back-to-top)'
    ),
  ];

  if (!('IntersectionObserver' in window)) {
    revealTargets.forEach((element) => element.classList.add('scroll-reveal', 'scroll-revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('scroll-revealed');
      currentObserver.unobserve(entry.target);
    }
  }, { threshold: 0, rootMargin: '0px' });

  revealTargets.forEach((element, index) => {
    // A tiny stagger keeps neighboring text and artwork from moving as one block.
    element.classList.add('scroll-reveal');
    element.style.setProperty('--reveal-delay', `${Math.min(index % 3, 2) * 55}ms`);
    observer.observe(element);
  });
})();
