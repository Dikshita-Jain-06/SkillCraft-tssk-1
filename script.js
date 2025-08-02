document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('header');
  const links = document.querySelectorAll('.navbar a');
  const sections = document.querySelectorAll('section[id]');

  if (!header) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    // header scroll effect
    header.classList.toggle('scrolled', y > 60);

    // active link
    let current = '';
    sections.forEach(s => {
      if (y >= s.offsetTop - 70) current = s.id;
    });
    links.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  });
});
