// Without scripting the two screenshots stay side by side.
document.querySelectorAll('.battle').forEach(comparison => {
  const slider = comparison.querySelector('input');
  const [before, after] = comparison.querySelectorAll('figcaption span');
  function update() {
    const value = slider.valueAsNumber;
    comparison.style.setProperty('--split', value + '%');
    slider.setAttribute('aria-valuetext',
      value + '% ' + before.textContent + ', ' + (100 - value) + '% ' + after.textContent);
  }
  slider.addEventListener('input', update);
  update();
  slider.hidden = false;
  comparison.querySelector('.battle-hint').hidden = false;
  comparison.classList.add('interactive');
});
