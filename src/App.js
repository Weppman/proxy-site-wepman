import './App.css';
import GridMotion from './react-bits/GridMotion';
import Toolbar from './ToolBar';
import { useEffect, useState } from 'react';

function App() {
  const [itemsWithImages, setItemsWithImages] = useState([]);

  // Improved fetch with retries to get a card image


  useEffect(() => {
    const baseItems = [
      <div key="jsx-item-1"></div>,
      'RANDOM_CARD',
      <div key="jsx-item-2"></div>,
      'RANDOM_CARD',
      <div key="jsx-item-3"></div>,
      'RANDOM_CARD',
      <div key="jsx-item-4"></div>,
      'RANDOM_CARD',
      <div key="jsx-item-5"></div>,
      'RANDOM_CARD',
      <div key="jsx-item-6"></div>,
      'RANDOM_CARD',
      <div key="jsx-item-7"></div>,
      'RANDOM_CARD',
      <div key="jsx-item-8"></div>,
      'RANDOM_CARD',
      <div key="jsx-item-9"></div>,
      'RANDOM_CARD',
      
    ];

      const fetchRandomCardImage = async (retries = 5) => {
      if (retries === 0) return null; // Stop retrying after 5 attempts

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

    const populateRandomCards = async () => {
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
      setItemsWithImages(updated);
    };

    populateRandomCards();
  }, []);

  return (
    <div className="App">
      {/* Background Grid */}
      <div className="background-grid">
        <GridMotion items={itemsWithImages} />
      </div>

      {/* Foreground Page Content */}
      <div className="page-content">
        <Toolbar/>
        <h1>Welcome to My MTG Proxy Site</h1>
        <p>This is some example foreground content layered on top of the animated grid.</p>
      </div>
    </div>
  );
}

export default App;
