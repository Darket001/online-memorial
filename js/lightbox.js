// Общий просмотр фотографий в увеличенном размере.
const lightbox = document.querySelector('#lightbox');
if (lightbox) {
  const lightboxImage = lightbox.querySelector('img');
  const lightboxCaption = lightbox.querySelector('figcaption');
  const closeButton = lightbox.querySelector('.lightbox-close');

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImage.src = '';
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (event) => {
    const image = event.target.closest('img[data-zoom]');
    if (image && !image.closest('.gallery-empty:not(.has-photo)')) {
      event.preventDefault();
      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt || 'Увеличенная фотография';
      lightboxCaption.textContent = image.dataset.caption || image.alt || '';
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  });

  closeButton.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
  });
}

// Пустые слоты не показывают значок битого изображения. Как только файл появится,
// изображение автоматически отобразится и станет доступно для увеличения.
document.querySelectorAll('.gallery-empty').forEach((card) => {
  const image = card.querySelector('img');
  image.addEventListener('load', () => card.classList.add('has-photo'));
  image.addEventListener('error', () => card.classList.remove('has-photo'));
  if (image.complete && image.naturalWidth > 0) card.classList.add('has-photo');
});

document.querySelectorAll('[data-photo-slot]').forEach((slot) => {
  const image = slot.querySelector('img');
  image.addEventListener('load', () => slot.classList.remove('is-empty'));
  image.addEventListener('error', () => slot.classList.add('is-empty'));
  if (!image.complete || image.naturalWidth === 0) slot.classList.add('is-empty');
});
