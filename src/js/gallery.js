// https://unsplash.com/documentation
import { fetchPhotosByQuery } from './unsplash-api';
import { createGalleryCardTemplate } from './render-functions';
import iziToast from 'izitoast';

const refs = {
  searchForm: document.querySelector('.js-search-form'),
  gallery: document.querySelector('.js-gallery'),
  loader: document.querySelector('.js-loader'),
  loadMoreBtn: document.querySelector('.js-load-more-btn'),
};

let page = 1;
let searchedQuery;

const onLoadMoreBtnClick = async event => {
  try {
    page++;

    const response = await fetchPhotosByQuery(searchedQuery, page);

    const galleryCardsTemplate = response.data.results
      .map(pictureInfo => createGalleryCardTemplate(pictureInfo))
      .join('');

    refs.gallery.insertAdjacentHTML('beforeend', galleryCardsTemplate);

    if (page === response.data.total_pages) {
      refs.loadMoreBtn.classList.add('is-hidden');
      refs.loadMoreBtn.removeEventListener('click', onLoadMoreBtnClick);
    }
  } catch (err) {
    console.log(err);
  }
};

const onSearchFormSubmit = async event => {
  event.preventDefault();

  const { target: searchForm } = event;

  searchedQuery = searchForm.elements.user_query.value.trim();

  if (searchedQuery.length === 0) {
    iziToast.warning({
      message: 'Поле для введення не має бути порожнім!',
      position: 'topRight',
    });

    return;
  }

  refs.loader.classList.add('is-active');
  refs.loadMoreBtn.classList.add('is-hidden');
  refs.gallery.innerHTML = '';
  page = 1;

  try {
    const response = await fetchPhotosByQuery(searchedQuery, page);

    if (response.data.total === 0) {
      iziToast.warning({
        message: 'Зображень не знайдено!',
        position: 'topRight',
      });

      return;
    }

    if (response.data.total_pages > 1) {
      refs.loadMoreBtn.classList.remove('is-hidden');
      refs.loadMoreBtn.addEventListener('click', onLoadMoreBtnClick);
    }

    const galleryCardsTemplate = response.data.results
      .map(pictureInfo => createGalleryCardTemplate(pictureInfo))
      .join('');

    refs.gallery.innerHTML = galleryCardsTemplate;
  } catch (err) {
    console.log(err);
  }
};

refs.searchForm.addEventListener('submit', onSearchFormSubmit);
