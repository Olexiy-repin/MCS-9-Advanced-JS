// https://unsplash.com/documentation
import { fetchPhotosByQuery } from './unsplash-api';
import { createGalleryCardTemplate } from './render-functions';
import iziToast from 'izitoast';

const refs = {
  searchForm: document.querySelector('.js-search-form'),
  gallery: document.querySelector('.js-gallery'),
  loader: document.querySelector('.js-loader'),
};

const onSearchFormSubmit = event => {
  event.preventDefault();

  const { target: searchForm } = event;

  const searchedQuery = searchForm.elements.user_query.value.trim();

  if (searchedQuery.length === 0) {
    iziToast.warning({
      message: 'Поле для введення не має бути порожнім!',
      position: 'topRight',
    });

    return;
  }

  refs.loader.classList.add('is-active');

  fetchPhotosByQuery(searchedQuery)
    .finally(() => {
      refs.loader.classList.remove('is-active');
    })
    .then(data => {
      const galleryCardsTemplate = data.results.map(pictureInfo => createGalleryCardTemplate(pictureInfo)).join('');

      refs.gallery.innerHTML = galleryCardsTemplate;
    })
    .catch(err => {
      console.log(err);
    });
};

refs.searchForm.addEventListener('submit', onSearchFormSubmit);
