// Light/Dark toggle. The initial theme is set by the inline script in <head>; this wires the header button and saves the choice.
(() => {
  const root = document.documentElement;
  const btn = document.querySelector('.theme-toggle');
  if (!btn) return;
  const meta = document.querySelector('meta[name="theme-color"]');
  const sync = () => {
    const dark = root.dataset.theme === 'dark';
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    if (meta) meta.content = dark ? '#0d1017' : '#f8f8f5';
  };
  btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('tt-theme', next); } catch (e) {}
    sync();
  });
  // follow system changes until the visitor picks a theme
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ev => {
    let saved = null; try { saved = localStorage.getItem('tt-theme'); } catch (e) {}
    if (saved !== 'light' && saved !== 'dark') { root.dataset.theme = ev.matches ? 'dark' : 'light'; sync(); }
  });
  sync();
})();
