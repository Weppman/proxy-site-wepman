import React, { useState } from "react";
import './DecklistPage.css';
import { Card, CardContent } from './Card';
import { Select, SelectItem } from './Select';

export default function DecklistPage() {
  const [decklist, setDecklist] = useState("");
  const [cards, setCards] = useState([]);

  const handleParse = async () => {
    const lines = decklist
      .split("\n")
      .map(l => l.trim())
      .filter(l => l);

    const fetchedCards = [];

    for (const line of lines) {
      try {
        const rawName = line.replace(/^\d+x?\s*/, "").replace(/:\d+$/, "").trim();

        const fuzzyRes = await fetch(
          `https://api.scryfall.com/cards/named?fuzzy=${encodeURIComponent(rawName)}`
        );
        const fuzzyData = await fuzzyRes.json();
        if (!fuzzyData.name || !fuzzyData.prints_search_uri) continue;

        const allRes = await fetch(fuzzyData.prints_search_uri);
        const allData = await allRes.json();
        if (!allData.data || allData.data.length === 0) continue;

        const printings = allData.data.map(c => ({
          id: c.id,
          name: c.name,
          set: c.set_name,
          imageUris: c.image_uris || c.card_faces?.[0]?.image_uris || null,
        }));

        const sorted = printings.sort((a, b) => {
          const qualityRank = uri => {
            if (!uri) return 99;
            if (uri.png) return 1;
            if (uri.large) return 2;
            if (uri.normal) return 3;
            if (uri.small) return 4;
            return 99;
          };
          return qualityRank(a.imageUris) - qualityRank(b.imageUris);
        });

        fetchedCards.push({
          name: fuzzyData.name,
          selected: sorted[0],
          options: sorted,
        });
      } catch (err) {
        console.error("Error fetching card:", line, err);
      }
    }

    setCards(fetchedCards);
  };

  const handleSelectChange = (cardIndex, cardId) => {
    setCards(prev =>
      prev.map((c, i) => {
        if (i === cardIndex) {
          const selected = c.options.find(o => o.id === cardId);
          return { ...c, selected };
        }
        return c;
      })
    );
  };

  return (
    <div className="decklist-page-wrapper">
      <div className="decklist-background-box">
        <div className="decklist-container">
          <textarea
            className="decklist-textarea"
            rows={4}
            placeholder="Paste your decklist here..."
            value={decklist}
            onChange={(e) => setDecklist(e.target.value)}
          />
          <button className="decklist-button" onClick={handleParse}>
            Parse Decklist
          </button>

          <div className="decklist-grid">
            {cards.map((card, i) => (
              <Card key={i} className="decklist-card">
                <CardContent>
                  {card.selected?.imageUris ? (
                    <img
                      className="decklist-card-img"
                      src={card.selected.imageUris.png || card.selected.imageUris.large || card.selected.imageUris.normal}
                      alt={card.selected.name}
                    />
                  ) : (
                    <div className="decklist-card-placeholder">No image</div>
                  )}

                  <Select
                    value={card.selected?.id}
                    onValueChange={(value) => handleSelectChange(i, value)}
                    className="decklist-select"
                  >
                    {card.options.map(opt => (
                      <SelectItem key={opt.id} value={opt.id}>
                        {opt.set} ({opt.imageUris?.png ? "PNG" : opt.imageUris?.large ? "Large" : "Normal"})
                      </SelectItem>
                    ))}
                  </Select>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
