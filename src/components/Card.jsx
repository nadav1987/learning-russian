import React from 'react';

export function Card({ word, onClick, isSelected, isCorrect, disabled }) {
  let stateClass = '';
  if (isSelected) {
    stateClass = isCorrect ? 'card-correct' : 'card-wrong';
  } else if (disabled) {
    stateClass = 'card-disabled';
  }

  // Use a generated image if available, else fallback to a colored box
  const getIconUrl = () => {
    return `/images/${word.id}.png`;
  };

  const [imgError, setImgError] = React.useState(false);

  return (
    <button
      onClick={() => onClick(word)}
      disabled={disabled}
      className={`card ${stateClass}`}
    >
      <div className="card-content">
        <div className="card-image-placeholder">
           {!imgError ? (
             <img src={`/images/${word.id}.png`} alt={word.en} onError={() => setImgError(true)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
           ) : (
             <span>{word.en}</span>
           )}
        </div>
        <span className="card-label">{word.en}</span>
      </div>
    </button>
  );
}
