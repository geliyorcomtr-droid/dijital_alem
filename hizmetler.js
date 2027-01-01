const input = document.getElementById('hizmetSearch');
const tiles = [...document.querySelectorAll('.hz-cat')];
const empty = document.getElementById('hzEmpty');

function fold(value) {
  return value
    .toLocaleLowerCase('tr')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function applyFilter() {
  const query = fold(input.value.trim());
  let shown = 0;
  for (const tile of tiles) {
    const label = fold(tile.dataset.label || tile.textContent);
    const match = !query || label.includes(query);
    tile.hidden = !match;
    if (match) shown += 1;
  }
  empty.classList.toggle('is-on', shown === 0);
}

input?.addEventListener('input', applyFilter);
