import React, { useState } from 'react';
import { ParkEnvironment } from './components/ParkEnvironment';
import { audio } from './services/audio';

function App() {
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionDone, setSessionDone] = useState(false);

  const startSession = () => {
    audio.unlock();
    setSessionActive(true);
    setSessionDone(false);
  };

  const endSession = () => {
    setSessionActive(false);
    setSessionDone(true);
  };

  return (
    <div className="app-container">
      {!sessionActive && !sessionDone && (
        <div className="start-screen">
          <h1>Ни́ли</h1>
          <button className="start-btn" onClick={startSession}>
            Start the Walk
          </button>
        </div>
      )}

      {sessionActive && (
        <ParkEnvironment onEndSession={endSession} />
      )}

      {sessionDone && (
        <div className="start-screen">
          <h1>All done for today!</h1>
          <p>Great job playing in the park.</p>
          <div className="spacer-8"></div>
          <button className="icon-btn" onClick={startSession}>Play Again</button>
        </div>
      )}
    </div>
  );
}

export default App;
