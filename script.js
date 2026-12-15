// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Build the 0-5 rating columns from each row's data-level
const rows = document.querySelectorAll('.rating li');
rows.forEach((row) => {
  if (row.classList.contains('scale')) {
    for (let i = 0; i <= 5; i++) {
      const n = document.createElement('span');
      n.textContent = i;
      row.appendChild(n);
    }
    row.insertBefore(document.createElement('span'), row.firstChild);
    return;
  }
  const level = Number(row.dataset.level);
  row.setAttribute('aria-label', row.querySelector('.lang').textContent + ': ' + level + ' out of 5');
  for (let i = 0; i <= 5; i++) {
    const cell = document.createElement('span');
    cell.className = 'cell' + (i <= level ? ' on' : '');
    row.appendChild(cell);
  }
});

// Highlight the nav link of the section in view
const links = document.querySelectorAll('.side nav a');
const sections = document.querySelectorAll('main section');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach((s) => observer.observe(s));
