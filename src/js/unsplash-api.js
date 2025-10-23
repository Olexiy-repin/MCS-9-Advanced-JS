export const fetchPhotosByQuery = q => {
  const fetchParams = new URLSearchParams({
    query: q,
    color: 'black_and_white',
    orientation: 'portrait',
    per_page: 20,
    client_id: 'N2hFKxqELoV2Hd6dcIRJn1oRrjfp310WTtPLEXfMXjg',
  });

  return fetch(`https://api.unsplash.com/search/photos?${fetchParams}`).then(response => {
    if (!response.ok) {
      throw new Error(response.status);
    }

    return response.json();
  });
};
