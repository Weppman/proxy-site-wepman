// cardFetcher.js

// Fetch a random card image from Scryfall with retry logic
export const fetchRandomCardImage = async (retries = 5) => {
  if (retries === 0) return null; // Stop retrying after attempts

  try {
    const res = await fetch('https://api.scryfall.com/cards/random');
    const data = await res.json();

    // Try image_uris or card_faces image
    const imageUrl =
      data.image_uris?.normal ||
      data.card_faces?.[0]?.image_uris?.normal ||
      null;

    if (imageUrl) {
      return imageUrl;
    } else {
      // Retry if no image found
      return await fetchRandomCardImage(retries - 1);
    }
  } catch (error) {
    // Retry on fetch error
    return await fetchRandomCardImage(retries - 1);
  }
};

// Populate an array with random card images (or fallbacks)
export const populateRandomCards = async (count = 20) => {
  const baseItems = Array(count).fill('RANDOM_CARD');

  const updated = await Promise.all(
    baseItems.map(async (item, index) => {
      if (item === 'RANDOM_CARD') {
        const imgUrl = await fetchRandomCardImage();
        if (imgUrl) {
          return (
            <img
              key={`img-${index}`}
              src={imgUrl}
              alt="Random MTG Card"
              style={{ maxWidth: '100%', borderRadius: '8px' }}
            />
          );
        } else {
          // Fallback if no image after retries
          return (
            <div
              key={`img-fallback-${index}`}
              style={{
                width: '150px',
                height: '210px',
                backgroundColor: '#444',
                borderRadius: '8px',
              }}
            />
          );
        }
      }
      return item;
    })
  );

  return updated;
};
