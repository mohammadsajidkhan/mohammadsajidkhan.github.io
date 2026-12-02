const cards = Array.from(document.querySelectorAll('[data-category]'));
const filters = document.querySelector('.filters');
for (const category of ['All', ...new Set(cards.map(card => card.dataset.category))]) {
  const button = document.createElement('button');
  button.textContent = category;
  button.setAttribute('aria-pressed', String(category === 'All'));
  button.addEventListener('click', () => {
    for (const other of filters.children) other.setAttribute('aria-pressed', String(other === button));
    for (const card of cards) card.hidden = category !== 'All' && card.dataset.category !== category;
  });
  filters.append(button);
}
filters.hidden = false;
const build = document.querySelector('#build');
const pieces = Array.from(document.querySelectorAll('.hero .piece'));
const controls = build.parentElement;
const output = controls.querySelector('output');
let count = pieces.length;
controls.hidden = false;
build.addEventListener('click', () => {
  count = count === pieces.length ? 0 : count + 1;
  pieces.forEach((piece, index) => piece.classList.toggle('unbuilt', index >= count));
  output.textContent = count + ' / ' + pieces.length + ' modules';
  build.textContent = count === pieces.length ? 'Disassemble ↗' : 'Add ' + ['baseplate', 'processor', 'display', 'keyboard'][count] + ' ↓';
});
