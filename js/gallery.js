import galleryItems from './gallery-items.js';
import { galleryItemTemplate } from '../templates/gallery-item.js';

const galleryEl = document.querySelector('.gallery');
const galleryItemTpl = Handlebars.compile(galleryItemTemplate);
const galleryMarkup = createGalleryMarkup(galleryItems);

galleryEl.insertAdjacentHTML('beforeend', galleryMarkup);

galleryEl.addEventListener('click', onGalleryClick);

function onGalleryClick(e) {
  if (e.target.nodeName !== 'IMG') {
    return;
  }

  e.preventDefault();

  const largeImageURL = e.target.dataset.source;

  const instance = basicLightbox.create(
    `
    <img src="${largeImageURL}" width="800" height="600">
`,
    {
      onShow: () => {
        document.addEventListener('keydown', onEscKeyPress);
        console.log('instance will be shown');
      },
      onClose: () => {
        document.removeEventListener('keydown', onEscKeyPress);
        console.log('instance has been closed');
      },
    }
  );

  instance.show();
}

function createGalleryMarkup(items) {
  return items
    .map(item => {
      return galleryItemTpl(item);
    })
    .join('');
}

function onEscKeyPress(e) {
  if (e.code === 'Escape') {
    console.log('Escape key pressed');
  }
}
