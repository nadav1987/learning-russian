import React, { useEffect, useState, useRef } from 'react';
import { audio } from '../services/audio';
import unicornImg from '../assets/unicorn.png';

export function Encounter({ encounter, onCorrect }) {
  const [selected, setSelected] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const playSeqRef = useRef(null);

  useEffect(() => {
    audio.play(encounter.prompt);
  }, [encounter]);

  const handleReplay = async () => {
    await audio.play(encounter.prompt);
  };

  const handleItemClick = async (item) => {
    if (selected) return;

    setSelected(item.id);
    const correct = item.id === encounter.target;
    setIsCorrect(correct);

    if (correct) {
      audio.playSuccess();
      await audio.play(item.ru); // Play the target word in Russian!
      setTimeout(() => {
        onCorrect(item);
      }, 1000); // Wait a little bit after word finishes
    } else {
      setTimeout(() => {
        setSelected(null);
        setIsCorrect(null);
        handleReplay(); // repeat the prompt
      }, 1500);
    }
  };

  const targetItem = encounter.items.find(i => i.id === encounter.target);

  return (
    <div className="encounter-container fade-in">
      {encounter.enPrompt && (
        <div className="english-subtitle fade-in">
          <p>{encounter.enPrompt}</p>
        </div>
      )}

      <div className="interactive-items">
        {encounter.items.map(item => (
          <button
            key={item.id}
            className={`park-item-btn ${selected === item.id ? (isCorrect ? 'correct' : 'wrong') : ''}`}
            onClick={() => handleItemClick(item)}
            disabled={selected !== null}
          >
            {item.image ? (
              <img src={item.image} alt={item.en} className="item-img" />
            ) : (
              <span className="item-emoji">{item.emoji}</span>
            )}
          </button>
        ))}
      </div>

      <div className="characters-container">
        <div className="unicorn-character">
          <img src={unicornImg} alt="Unicorn Guide" className={`unicorn-img ${isCorrect ? 'bounce-happy' : ''}`} />
          <button className="replay-audio-btn" onClick={handleReplay}>
            🔊
          </button>
        </div>

        <div className="friend-character">
          <img src={encounter.friend} alt="Friend" className="friend-img" />
        </div>
      </div>
    </div>
  );
}
