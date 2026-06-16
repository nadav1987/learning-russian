import React from 'react';
import { CATEGORIES } from '../data/vocabulary';
import { Smile, Tent, Palette, Dog } from 'lucide-react';

const icons = {
  social: <Smile size={48} />,
  playground: <Tent size={48} />,
  colors: <Palette size={48} />,
  animals: <Dog size={48} />
};

export function CategorySelector({ onSelect }) {
  return (
    <div className="category-selector fade-in">
      <div className="text-center mb-8">
        <h1>Привет!</h1>
        <p className="text-muted">What would you like to play with?</p>
      </div>

      <div className="category-list">
        {CATEGORIES.map(category => (
          <button
            key={category.id}
            onClick={() => onSelect(category)}
            className="btn category-btn"
            style={{ backgroundColor: category.color }}
          >
            <div className="category-icon">
              {icons[category.id]}
            </div>
            {category.title}
          </button>
        ))}
      </div>
    </div>
  );
}
