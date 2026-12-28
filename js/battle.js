// Without scripting the two screenshots stay side by side.
const battle = document.querySelector('.battle');
if (battle) {
  const slider = battle.querySelector('input');
  const update = () => {
    const value = slider.valueAsNumber;
    battle.style.setProperty('--split', value + '%');
    slider.setAttribute('aria-valuetext', value + '% first wave, ' + (100 - value) + '% after six waves');
  };
  slider.addEventListener('input', update);
  update();
  slider.hidden = false;
  battle.querySelector('.battle-hint').hidden = false;
  battle.classList.add('interactive');
}
