const toggle = document.querySelector('.mobile-toggle');
const links = document.getElementById('navigation');
const compact = matchMedia('(max-width: 60rem)');

function setMenu(open) {
  links.hidden = compact.matches && !open;
  toggle.setAttribute('aria-expanded', String(open));
}

function syncMenu() {
  toggle.hidden = !compact.matches;
  setMenu(false);
}

toggle.parentElement.classList.add('enhanced');
syncMenu();
compact.addEventListener('change', syncMenu);
toggle.addEventListener('click', () => setMenu(links.hidden));
links.closest('header').addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});

const videoDialog = document.querySelector('.video-dialog');

if (videoDialog) {
  const heading = videoDialog.querySelector('h2');
  const player = videoDialog.querySelector('.video-player');
  let playButton;

  document.querySelectorAll('[data-video]').forEach(button => {
    button.addEventListener('click', () => {
      playButton = button;
      const title = button.querySelector('.film-title').textContent;
      heading.textContent = title;
      videoDialog.classList.toggle('is-short', button.dataset.format === 'shorts');

      const frame = document.createElement('iframe');
      frame.title = title + ' video player';
      frame.src = 'https://www.youtube-nocookie.com/embed/' + button.dataset.video +
        '?autoplay=1&playsinline=1&rel=0';
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      player.replaceChildren(frame);
      videoDialog.showModal();
    });
  });

  videoDialog.addEventListener('close', () => {
    player.replaceChildren();
    playButton.focus();
  });
}
