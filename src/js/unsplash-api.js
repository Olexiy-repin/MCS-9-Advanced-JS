import axios from 'axios';

axios.defaults.baseURL = 'https://api.unsplash.com';

const refs = {
  loader: document.querySelector('.js-loader'),
};

export const fetchPhotosByQuery = (q, currentPage) => {
  const axiosParams = {
    query: q,
    color: 'black_and_white',
    orientation: 'portrait',
    page: currentPage,
    per_page: 20,
    client_id: 'N2hFKxqELoV2Hd6dcIRJn1oRrjfp310WTtPLEXfMXjg',
  };

  return axios.get('/search/photos', { params: axiosParams }).finally(() => {
    refs.loader.classList.remove('is-active');
  });
};
