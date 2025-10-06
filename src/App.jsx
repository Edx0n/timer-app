import React, { useEffect, useRef, useCallback, useState } from 'react';
import { usePomodoroStore } from './store';
import TimerDisplay from './components/TimerDisplay.jsx';
import Controls from './components/Controls.jsx';
import Statistics from './components/Statistics.jsx';
import SettingsModal from './components/SettingsModal.jsx';
import './App.css';

function App() {
  const { 
    timerMode, 
    isRunning, 
    timeRemaining, 
    
    setTimeRemaining, 
    startTimer, 
    pauseTimer, 
    resetTimer, 
    completeSession,
    setTimerMode
  } = usePomodoroStore();

  const timerIntervalRef = useRef(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const playSound = useCallback(() => {
    const audio = new Audio('/notification.mp3'); // Place notification.mp3 in your public/ folder
    audio.play().catch(e => console.error("Error playing sound:", e));
  }, []);

  useEffect(() => {
    if (isRunning && timeRemaining > 0) {
      timerIntervalRef.current = setInterval(() => {
        setTimeRemaining(timeRemaining - 1);
      }, 1000);
    } else if (timeRemaining === 0 && isRunning) {
      pauseTimer();
      playSound();
      completeSession();
    } else if (!isRunning && timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, [isRunning, timeRemaining, setTimeRemaining, pauseTimer, completeSession, playSound]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (isSettingsOpen) return; // Disable shortcuts when settings modal is open

      switch (event.code) {
        case 'Space':
          event.preventDefault(); // Prevent scrolling
          isRunning ? pauseTimer() : startTimer();
          break;
        case 'KeyR':
          event.preventDefault();
          resetTimer();
          break;
        case 'KeyP':
          event.preventDefault();
          setTimerMode('pomodoro');
          break;
        case 'KeyS':
          event.preventDefault();
          setTimerMode('shortBreak');
          break;
        case 'KeyL':
          event.preventDefault();
          setTimerMode('longBreak');
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isRunning, startTimer, pauseTimer, resetTimer, setTimerMode, isSettingsOpen]);

  // Update document title with current time
  useEffect(() => {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    document.title = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} - Pomodoro`;
  }, [timeRemaining]);

  return (
    <div className={`app ${timerMode}`}>
      <div className="container">
        <h1>Pomodoro Timer 🍅</h1>
        <div className="timer-section">
          <TimerDisplay />
          <Controls />
        </div>
        <Statistics />
        <button className="settings-button" onClick={() => setIsSettingsOpen(true)} aria-label="Open settings">
          ⚙️
        </button>
      </div>
      {isSettingsOpen && <SettingsModal onClose={() => setIsSettingsOpen(false)} />}
    </div>
  );
}

export default App;

