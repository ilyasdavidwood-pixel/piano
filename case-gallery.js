/* Photo albums — genuine client-supplied photographs.
   All photos are kept in their supplied albums. No framework required. */
(() => {
  const dialog = document.querySelector('#case-gallery');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  // Descriptions follow the supplied archive orders; the selected covers
  // are promoted to the front, with every other photograph retained.
  const steck = [
    'Dark upright piano in a room', 'Exposed piano action at a workbench',
    'Upright piano with its front panel removed', 'Wooden soundboard and workshop tools',
    'A small piano action component held in hand', 'Piano components on a workshop bench',
    'Gold-coloured piano frame and strings', 'Piano frame and interior in the workshop',
    'Upright piano with its mechanism and keyboard exposed', 'Piano mechanism on a workbench',
    'Upright piano and stool in a red-walled music room', 'Wooden frame and piano parts',
    'Piano frame on a workshop support', 'Wooden piano case on workshop stands',
    'Piano action parts arranged on the floor', 'Piano component being worked on',
    'Dark piano case on a workshop support', 'Piano keys and action on a bench',
    'Individual black and white piano keys', 'Exposed piano action and interior',
    'Piano components laid out on a workbench', 'Keyboard and internal piano mechanism',
    'A panel resting over the piano frame', 'Exposed piano frame and workshop supports',
    'Piano keyboard and action on a bench', 'Wooden soundboard with tools',
    'Craftsman working on a wooden piano component', 'Hands working on piano woodwork',
    'Piano action and tools in the workshop', 'Wooden soundboard and curved components'
  ];
  const steinway = [
    'Close-up of a piano action component', 'Red felt on a wooden action component',
    'Exposed keyboard and piano action', 'Piano action components on a workshop bench',
    'A new wooden soundboard in the workshop', 'Grand piano frame, interior and tools',
    'Grand piano with exposed frame in a specialist workshop', 'Piano mechanism on a bench',
    'Close-up of piano action and frame components', 'Piano keys and tools',
    'Polished wooden grand piano lid', 'A wooden framework and green felt',
    'Grand piano interior with exposed wooden framework', 'Wooden soundboard and frame',
    'Grand piano components in the workshop', 'Wooden grand piano case',
    'Close-up of a row of piano hammers', 'Craftsman working on piano woodwork',
    'Soundboard material with measuring tape', 'Exposed grand piano case',
    'Close-up of felt and wooden piano action', 'Grand piano frame on workshop supports',
    'Close-up of the piano frame and model marking', 'Piano action on a specialist workshop bench',
    'Wooden keyboard framework', 'Piano keyboard and action laid out together',
    'Detail of the grand piano frame and mechanism'
  ];

  function promoteCover(descriptions, cover) {
    return [descriptions[cover - 1], ...descriptions.filter((_, i) => i !== cover - 1)];
  }

  const albums = {
    steck: {
      title: '1915 Steck upright piano',
      directory: 'assets/case-studies/steck-1915/',
      photos: promoteCover(steck, 11)
    },
    steinway: {
      title: '1920s Steinway Model B',
      directory: 'assets/case-studies/steinway-model-b/',
      photos: promoteCover(steinway, 7)
    }
  };

  const title = dialog.querySelector('#gallery-title');
  const photo = dialog.querySelector('#gallery-photo');
  const count = dialog.querySelector('#gallery-count');
  const stage = dialog.querySelector('.gallery-stage');
  const close = dialog.querySelector('.gallery-close');
  const previous = dialog.querySelector('.gallery-previous');
  const next = dialog.querySelector('.gallery-next');

  let album = null;
  let index = 0;
  let opener = null;
  let touchStart = null;

  function showPhoto(newIndex) {
    if (!album) return;
    const length = album.photos.length;
    index = (newIndex + length) % length;
    const filename = 'photo-' + String(index + 1).padStart(2, '0') + '.jpg';
    photo.alt = album.photos[index];
    photo.src = album.directory + filename;
    count.textContent = 'Photo ' + (index + 1) + ' of ' + length;
  }

  document.querySelectorAll('[data-album]').forEach(link => {
    link.addEventListener('click', event => {
      const chosen = albums[link.dataset.album];
      if (!chosen) return;
      event.preventDefault();
      album = chosen;
      opener = link;
      title.textContent = chosen.title;
      showPhoto(0);
      dialog.showModal();
      document.body.classList.add('gallery-open');
      close.focus();
    });
  });

  previous.addEventListener('click', () => showPhoto(index - 1));
  next.addEventListener('click', () => showPhoto(index + 1));
  close.addEventListener('click', () => dialog.close());

  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showPhoto(index - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(index + 1);
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('gallery-open');
    touchStart = null;
    if (opener) opener.focus();
  });

  stage.addEventListener('touchstart', event => {
    if (event.touches.length !== 1) {
      touchStart = null;
      return;
    }
    const touch = event.touches[0];
    touchStart = {x: touch.clientX, y: touch.clientY};
  }, {passive: true});
  stage.addEventListener('touchend', event => {
    if (!touchStart || event.changedTouches.length !== 1) {
      touchStart = null;
      return;
    }
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.x;
    const dy = touch.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      showPhoto(index + (dx < 0 ? 1 : -1));
    }
  }, {passive: true});
  stage.addEventListener('touchcancel', () => { touchStart = null; }, {passive: true});
})();
