// Keep the original image links usable without scripting or a native dialog.
(() => {
  const dialog = document.querySelector('dialog.lightbox');
  const links = [...document.querySelectorAll('a.lb')];
  if (!dialog?.showModal || !links.length) return;

  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  const count = dialog.querySelector('.lb-count');
  const previous = dialog.querySelector('.lb-prev');
  const next = dialog.querySelector('.lb-next');
  const close = dialog.querySelector('.lb-close');
  let index = 0;
  let opener;
  let start;

  function show(n) {
    index = (n + links.length) % links.length;
    image.src = links[index].href;
    if (!dialog.open || image.complete) updateDetails();
  }

  // The last photo stays visible while its replacement loads. Keep its framing too.
  function updateDetails() {
    const link = links[index];
    const thumbnail = link.querySelector('img');
    image.alt = thumbnail.alt;
    dialog.classList.toggle('phone-frame', link.classList.contains('phone-frame'));
    caption.textContent = link.dataset.caption || thumbnail.alt;
    count.textContent = (index + 1) + ' / ' + links.length;
  }

  image.addEventListener('load', updateDetails);
  image.addEventListener('error', updateDetails);

  function openAt(n, trigger) {
    opener = trigger;
    show(n);
    dialog.showModal();
    close.focus();
  }

  links.forEach((link, n) => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openAt(n, link);
  }));

  const browse = document.querySelector('.pp-browse');
  if (browse) {
    browse.append('View ' + links.length + ' ' + (browse.dataset.itemLabel || 'screenshots'));
    browse.hidden = false;
    browse.addEventListener('click', () => openAt(0, browse));
  }

  previous.hidden = next.hidden = links.length < 2;
  previous.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') show(index + 1);
    if (event.key === 'ArrowLeft') show(index - 1);
  });

  // Ignore vertical scrolls and pinch gestures.
  image.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  image.addEventListener('touchcancel', () => { start = null; });
  image.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > 2 * Math.abs(dy)) {
      show(index + (dx < 0 ? 1 : -1));
    }
  });

  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    image.removeAttribute('src');
    opener?.focus({preventScroll: true});
  });
})();
