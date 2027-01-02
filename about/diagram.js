// The link still opens the original PNG if native dialogs are unavailable.
(() => {
  const link = document.querySelector('.ab-diagram');
  const viewer = document.querySelector('.ab-viewer');
  if (!link || !viewer?.showModal) return;
  const canvas = viewer.querySelector('.ab-canvas');
  const size = viewer.querySelector('.ab-size');

  function fit(enabled) {
    canvas.classList.toggle('fit', enabled);
    size.textContent = enabled ? 'Full size' : 'Fit to screen';
    canvas.scrollTo(0, 0);
  }

  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    fit(true);
    viewer.showModal();
  });
  size.addEventListener('click', () => fit(!canvas.classList.contains('fit')));
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
})();
