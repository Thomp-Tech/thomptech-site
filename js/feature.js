// Show a new frame only when it is ready, even on a slow connection.
(() => {
  const controls = document.querySelector('.feature-views');
  if (!controls) return;
  const display = document.querySelector('.feature-image');
  const buttons = [...controls.querySelectorAll('button')];
  let requested;
  controls.hidden = false;
  buttons.forEach(button => button.addEventListener('click', async () => {
    requested = button;
    const thumbnail = button.querySelector('img');
    const frame = new Image();
    frame.alt = thumbnail.alt;
    frame.sizes = display.querySelector('img').sizes;
    frame.srcset = thumbnail.src + ' 640w, ' + button.dataset.full + ' ' + button.dataset.width + 'w';
    frame.src = thumbnail.src;
    try {
      await frame.decode();
    } catch {
      return;
    }
    if (requested !== button) return;
    display.replaceChildren(frame);
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  }));
})();
