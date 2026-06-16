import { VOCABULARY } from '../data/vocabulary';

const STORAGE_KEY = 'nili_russian_progress';

export class ProgressTracker {
  static getProgress() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : {};
    } catch (e) {
      return {};
    }
  }

  static saveProgress(progress) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }

  // correct: boolean
  static updateWord(wordId, isCorrect) {
    const progress = this.getProgress();
    if (!progress[wordId]) {
      progress[wordId] = { masteryLevel: 0, timesSeen: 0, timesCorrect: 0 };
    }

    const wordStats = progress[wordId];
    wordStats.timesSeen += 1;
    
    if (isCorrect) {
      wordStats.timesCorrect += 1;
      wordStats.masteryLevel = Math.min(5, wordStats.masteryLevel + 1);
    } else {
      // Decrease mastery slightly if she gets it wrong, but don't drop below 0
      wordStats.masteryLevel = Math.max(0, wordStats.masteryLevel - 1);
    }

    this.saveProgress(progress);
  }

  // Select 3 words for a quick learning session.
  // Prioritize lower mastery words within the selected category.
  static getWordsForSession(categoryId, count = 3) {
    const progress = this.getProgress();
    const categoryWords = VOCABULARY.filter(v => v.category === categoryId);
    
    // Sort words: lower mastery comes first
    categoryWords.sort((a, b) => {
      const masteryA = progress[a.id]?.masteryLevel || 0;
      const masteryB = progress[b.id]?.masteryLevel || 0;
      return masteryA - masteryB;
    });

    // Take the top needed words (which are the ones with lowest mastery)
    return categoryWords.slice(0, count);
  }
}
