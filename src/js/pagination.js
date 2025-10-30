// https://jsonplaceholder.typicode.com/
import { fetchPosts } from './jsonplaceholder-api';
import { createPostCardTemplate } from './render-functions';

const refs = {
  postsList: document.querySelector('.js-posts'),
  loadMoreBtn: document.querySelector('.js-load-more'),
};

let page = 1;

const onLoadMoreBtnClick = async event => {
  try {
    page++;

    const { data: posts } = await fetchPosts(page);

    if (posts.length === 0) {
      refs.loadMoreBtn.classList.add('is-hidden');
      refs.loadMoreBtn.removeEventListener('click', onLoadMoreBtnClick);

      return;
    }

    const postsTemplate = posts.map(post => createPostCardTemplate(post)).join('');

    refs.postsList.insertAdjacentHTML('beforeend', postsTemplate);
  } catch (err) {
    console.log(err);
  }
};

const renderPosts = async () => {
  try {
    const { data: posts } = await fetchPosts(page);

    const postsTemplate = posts.map(post => createPostCardTemplate(post)).join('');

    refs.postsList.innerHTML = postsTemplate;

    refs.loadMoreBtn.classList.remove('is-hidden');

    refs.loadMoreBtn.addEventListener('click', onLoadMoreBtnClick);
  } catch (err) {
    console.log(err);
  }
};

renderPosts();
