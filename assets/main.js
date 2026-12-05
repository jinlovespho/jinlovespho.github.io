// Year filter for publications
const filters = [...document.querySelectorAll('[data-filter]')];
const publications = [...document.querySelectorAll('.publication')];
const filterStatus = document.querySelector('#filter-status');

function filterPublications(year) {
  let count = 0;
  for (const paper of publications) {
    paper.hidden = year !== 'all' && paper.dataset.year !== year;
    if (!paper.hidden) count++;
  }
  for (const button of filters) button.setAttribute('aria-pressed', String(button.dataset.filter === year));
  filterStatus.textContent = `Showing ${count} publication${count === 1 ? '' : 's'}${year === 'all' ? '' : ` from ${year}`}.`;
}

document.querySelector('.publication-filters').hidden = filters.length <= 2;
for (const button of filters) button.addEventListener('click', () => filterPublications(button.dataset.filter));

// A news link must still reach its paper when a year filter hides it.
function revealLinkedPaper() {
  const paper = publications.find((p) => `#${p.id}` === window.location.hash);
  if (!paper?.hidden) return;
  filterPublications('all');
  requestAnimationFrame(() => paper.scrollIntoView({ block: 'start' }));
}
window.addEventListener('hashchange', revealLinkedPaper);
document.querySelectorAll('.news-list a').forEach((link) => link.addEventListener('click', () => {
  const paper = publications.find((p) => `#${p.id}` === link.hash);
  if (paper?.hidden) filterPublications('all');
}));
revealLinkedPaper();

// BibTeX dialog
const dialog = document.querySelector('#citation-dialog');
const citationContent = document.querySelector('#citation-content');
const copyStatus = document.querySelector('#copy-status');
const copyButton = document.querySelector('#copy-citation');

for (const button of document.querySelectorAll('[data-citation]')) {
  button.hidden = false;
  button.addEventListener('click', () => {
    const id = button.dataset.citation;
    citationContent.textContent = document.querySelector(`#citation-${id}`).content.textContent.trim();
    document.querySelector('#citation-paper-title').textContent = document.querySelector(`#title-${id}`).textContent;
    copyStatus.textContent = '';
    copyButton.textContent = 'Copy BibTeX';
    dialog.showModal();
  });
}
document.querySelector('#close-citation').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  const outside = event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
  if (outside) dialog.close();
});
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(citationContent.textContent);
    copyButton.textContent = 'Copied ✓';
    copyStatus.textContent = 'Citation copied to clipboard.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citationContent);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = 'Text selected. Press ⌘C or Ctrl+C to copy.';
  }
});

// Visitor counts from GoatCounter (shown only when goatcounter is set in _config.yml).
// Counts are unique visitors to the whole site; GoatCounter caches them for up to 4 hours.
const visitors = document.querySelector('#visitors');
if (visitors) {
  const base = visitors.dataset.goatcounter + '/counter/TOTAL.json';
  const cells = [...visitors.querySelectorAll('[data-start]')];
  Promise.all(cells.map((cell) =>
    fetch(cell.dataset.start ? `${base}?start=${cell.dataset.start}` : base)
      .then((r) => (r.ok ? r.json() : r.status === 404 ? { count: '0' } : Promise.reject(r.status)))
      .then((d) => { cell.textContent = d.count; })
  )).then(() => { visitors.hidden = false; }, () => {});
}
