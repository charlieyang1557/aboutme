// Interpolate the welcome as the profile moves up. Native scrolling stays in control.
(() => {
  const header = document.getElementById('header');
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  let frame = 0;

  function paint() {
    frame = 0;
    const distance = Math.max(1, header.offsetHeight);
    const progress = Math.max(0, Math.min(1, window.scrollY / distance));
    header.style.setProperty('--scroll', progress.toFixed(4));
  }

  function update() {
    if (!frame) frame = requestAnimationFrame(paint);
  }

  function setup() {
    if (motion.matches) {
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      window.addEventListener('pageshow', update);
      update();
    } else {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('pageshow', update);
      cancelAnimationFrame(frame);
      frame = 0;
      header.style.removeProperty('--scroll');
    }
  }

  motion.addEventListener('change', setup);
  setup();
})();
