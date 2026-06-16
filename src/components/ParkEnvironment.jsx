import React, { useState, useEffect } from 'react';
import { Encounter } from './Encounter';
import { PARK_SCENES, ENCOUNTERS, PARK_BG } from '../data/vocabulary';
import { ProgressTracker } from '../services/progress';
import { ambientAudio } from '../services/ambient';

import unicornImg from '../assets/unicorn.png';

export function ParkEnvironment({ onEndSession }) {
  const [isWalking, setIsWalking] = useState(true);
  const [currentEncounterIndex, setCurrentEncounterIndex] = useState(0);
  const [encountersCount, setEncountersCount] = useState(0);

  const MAX_ENCOUNTERS = 15; // ~15 minutes
  const scene = PARK_SCENES[0];

  useEffect(() => {
    // Start ambient audio if not already playing
    ambientAudio.start();
    return () => ambientAudio.stop();
  }, []);

  useEffect(() => {
    
    // Set ducking based on walking state (duck when not walking = encounter)
    ambientAudio.setDucking(!isWalking);

    if (isWalking) {
      const walkTimer = setTimeout(() => {
        setIsWalking(false);
      }, 6000); // Walk for 6 seconds before next encounter
      return () => clearTimeout(walkTimer);
    }
  }, [isWalking]);

  const handleCorrect = (item) => {
    ProgressTracker.updateWord(item.id, true);
    
    if (encountersCount + 1 >= MAX_ENCOUNTERS) {
      onEndSession();
    } else {
      setEncountersCount(c => c + 1);
      // Pick next encounter randomly or sequentially
      setCurrentEncounterIndex((currentEncounterIndex + 1) % ENCOUNTERS.length);
      setIsWalking(true); // Start walking again
    }
  };

  const currentEncounter = ENCOUNTERS[currentEncounterIndex];

  return (
    <div className="park-environment" style={{ backgroundImage: `url(${PARK_BG})` }}>
      <div className="park-overlay">
        {!isWalking ? (
          <Encounter 
            encounter={currentEncounter} 
            onCorrect={handleCorrect} 
          />
        ) : (
          <div className="walking-indicator">
            <img src={unicornImg} alt="Walking" className="walking-unicorn bounce-walk" />
          </div>
        )}
      </div>
    </div>
  );
}
