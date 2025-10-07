(function () {
  const progress = document.getElementById('progress');
  const againBtn = document.querySelector('.cta .again');
  const reveals = document.querySelectorAll('.reveal');
  const finalLine = document.querySelector('.final-line');

  // Scroll progress bar update
  function updateProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const p = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progress.style.width = p + '%';
  }
  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });

  // Reveal text on scroll
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    },
    { threshold: 0.25 }
  );
  reveals.forEach((el) => io.observe(el));

  // Reveal the CTA after the final line is visible for a moment
  if (finalLine && againBtn) {
    const finalIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              againBtn.hidden = false;
              againBtn.classList.add('show');
            }, 700); // small delay after the text appears
          }
        });
      },
      { threshold: 0.6 }
    );
    finalIO.observe(finalLine);
  }

  // Restart button
  if (againBtn) {
    againBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // reset reveal animation after the scroll completes a bit
      setTimeout(() => {
        reveals.forEach((el) => el.classList.remove('in-view'));
        setTimeout(() => reveals.forEach((el) => io.observe(el)), 200);
      }, 600);
      // hide CTA until end again
      againBtn.classList.remove('show');
      againBtn.hidden = true;
    });
  }
})();
