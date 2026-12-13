const paths = {
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z',
  down: 'm6 9 6 6 6-6',
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Zm-5-5-7 3-3 7 7-3Z',
  map: 'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2ZM9 3v15m6-12v15',
  heart: 'M12 21C-7 9 6-2 12 7c6-9 19 2 0 14Z',
  history: 'M3 5v5h5M3 10a9 9 0 1 1 1 7M12 7v6l4 2',
  plane:
    'M21 3c-1-1-3 0-4 1l-4 4-9-2-2 2 8 4-4 5-3-.5-1 1.5 4 1 1 4 1.5-1-.5-3 5-4 4 8 2-2-2-9 4-4c1-1 2-3 1-4Z',
  filters:
    'M3 7h4m5 0h9M3 17h9m5 0h4M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  touch: 'M9 13V5a2 2 0 1 1 4 0v5l6 2q2 1 2 3l-1 6H9l-6-7q0-3 3-2l3 3M5 8A7 7 0 0 1 6 3M16 3q2 2 1 5',
  close: 'M6 6l12 12M6 18 18 6',
  check: 'm4 12 5 5L20 6',
  pin: 'M12 22S4 15 4 10a8 8 0 0 1 16 0q0 5-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  copy: 'M8 8h13v13H8ZM4 16H3V3h13v1',
  share: 'M12 15V2m-4 4 4-4 4 4M5 10H3v11h18V10h-2',
  bed: 'M3 5v15m0-4h18v4M3 13h18q0-5-4-5h-5v5M9 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  food: 'M4 3v6q3 5 6 0V3M7 3v18m12 0V3q-6 3-5 11h5',
  again: 'M4 4v6h6M4 10a8 8 0 1 1 1 6',
  trash: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
  medal: 'M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM7 14l-1 8 6-3 6 3-1-8',
  picture: 'M2 4h20v16H2ZM2 17l6-6 5 5 3-3 6 6M17 9h.01',
};
function icon(id) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24" class="icon ' +
    id +
    '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[id] +
    '"/></svg>'
  );
}
