(() => {
  const dialog = document.querySelector('#image-viewer');
  const image = document.querySelector('#viewer-image');
  const title = document.querySelector('#viewer-title');
  const closeButton = document.querySelector('#close-viewer');
  let trigger = null;
  if (dialog && image && title && closeButton && typeof dialog.showModal === 'function') {
    document.querySelectorAll('[data-image]').forEach(button => {
      button.addEventListener('click', () => {
        const thumbnail = button.querySelector('img');
        if (!thumbnail) return;
        trigger = button;
        image.src = button.dataset.image;
        image.alt = thumbnail.alt;
        title.textContent = thumbnail.alt;
        document.body.classList.add('viewer-open');
        dialog.showModal();
        closeButton.focus();
      });
    });
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('viewer-open');
      image.removeAttribute('src');
      trigger?.focus();
    });
  } else {
    document.querySelectorAll('[data-image]').forEach(button => {
      button.addEventListener('click', () => window.open(button.dataset.image, '_blank', 'noopener'));
    });
  }
  if ('IntersectionObserver' in window) {
    const links = [...document.querySelectorAll('.chapter-nav a')];
    const sections = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, {rootMargin: '-15% 0px -55% 0px', threshold: 0});
    sections.forEach(section => observer.observe(section));
  }
})();

// A shared case study can be entered from either discipline.
if (new URLSearchParams(location.search).get('from') === 'ux-ui') {
  document.querySelectorAll('a[href="index.html#dat-project"]').forEach(link => {
    link.href = 'ux-ui.html#dat-app-project';
    link.textContent = 'Back to UX/UI Design';
  });
}
