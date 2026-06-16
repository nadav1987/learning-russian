import React, { useState, useEffect } from 'react';
import { Card } from './Card';
import { audio } from '../services/audio';
import { ProgressTracker } from '../services/progress';
import { VOCABULARY } from '../data/vocabulary';
import { ArrowLeft, PlayCircle } from 'lucide-react';

export function LearningSession({ category, onBack }) {
  const [sessionWords, setSessionWords] = useState([]);
  const [targetWord, setTargetWord] = useState(null);
  const [selectedWord, setSelectedWord] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [round, setRound] = useState(0);

  useEffect(() => {
    startNewRound();
  }, [category, round]);

  const startNewRound = () => {
    const wordsToLearn = ProgressTracker.getWordsForSession(category.id, 2);
    if (wordsToLearn.length === 0) return;
    const target = wordsToLearn[Math.floor(Math.random() * wordsToLearn.length)];
    
    const categoryWords = VOCABULARY.filter(v => v.category === category.id);
    let options = new Set([target]);
    
    while(options.size < 4 && options.size < categoryWords.length) {
      const randomWord = categoryWords[Math.floor(Math.random() * categoryWords.length)];
      options.add(randomWord);
    }
    
    const shuffledOptions = Array.from(options).sort(() => Math.random() - 0.5);
    
    setSessionWords(shuffledOptions);
    setTargetWord(target);
    setSelectedWord(null);
    setIsCorrect(null);

    setTimeout(() => {
      audio.play(target.ru);
    }, 500);
  };

  const handleCardClick = (word) => {
    if (selectedWord) return;
    
    setSelectedWord(word);
    const correct = word.id === targetWord.id;
    setIsCorrect(correct);
    
    ProgressTracker.updateWord(targetWord.id, correct);

    if (correct) {
      audio.playSuccess();
      setTimeout(() => {
        if (round >= 4) {
           onBack();
        } else {
           setRound(r => r + 1);
        }
      }, 2000);
    } else {
      setTimeout(() => {
        setSelectedWord(null);
        setIsCorrect(null);
        audio.play(targetWord.ru);
      }, 1500);
    }
  };

  return (
    <div className="learning-session fade-in">
      <div className="session-header">
        <button onClick={onBack} className="icon-btn">
          <ArrowLeft size={32} color="var(--text-color)" />
        </button>
        <h2 style={{ color: category.color }}>{category.title}</h2>
        <div className="spacer-8"></div>
      </div>

      <div className="session-content">
        <button 
          onClick={() => targetWord && audio.play(targetWord.ru)}
          className="play-audio-btn"
          style={{ borderColor: category.color }}
        >
          <PlayCircle size={64} style={{ color: category.color }} />
        </button>

        <div className="cards-grid">
          {sessionWords.map(word => (
            <Card
              key={word.id}
              word={word}
              onClick={handleCardClick}
              isSelected={selectedWord?.id === word.id}
              isCorrect={isCorrect}
              disabled={selectedWord !== null && selectedWord?.id !== word.id && isCorrect}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
