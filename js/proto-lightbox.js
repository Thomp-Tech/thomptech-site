// Prototype page lightbox: native <dialog>, Esc closes (built in), arrows step, focus returns to the thumbnail.
(() => {
  const dlg = document.querySelector('dialog.lightbox');
  if (!dlg || !dlg.showModal) return;
  const im = dlg.querySelector('img'), cap = dlg.querySelector('figcaption'), cnt = dlg.querySelector('.lb-count');
  const links = [...document.querySelectorAll('a.lb')];
  let i = 0, opener = null;
  const show = n => {
    i = (n + links.length) % links.length;
    const a = links[i];
    im.src = a.href; im.alt = a.dataset.caption || '';
    cap.textContent = a.dataset.caption || '';
    cnt.textContent = `${i + 1} / ${links.length}`;
  };
  links.forEach((a, n) => a.addEventListener('click', ev => {
    ev.preventDefault(); opener = a; show(n); dlg.showModal(); dlg.querySelector('.lb-close').focus();
  }));
  dlg.querySelector('.lb-close').addEventListener('click', () => dlg.close());
  dlg.querySelector('.lb-prev').addEventListener('click', () => show(i - 1));
  dlg.querySelector('.lb-next').addEventListener('click', () => show(i + 1));
  dlg.addEventListener('keydown', ev => {
    if (ev.key === 'ArrowRight') show(i + 1);
    if (ev.key === 'ArrowLeft') show(i - 1);
  });
  dlg.addEventListener('click', ev => { if (ev.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { im.removeAttribute('src'); opener && opener.focus(); });
  if (links.length < 2) dlg.querySelectorAll('.lb-prev,.lb-next').forEach(b => b.hidden = true);
})();
