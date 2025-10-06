import React from 'react';
import { usePomodoroStore } from '../store';
import './Controls.css';

function Controls() {
  const { isRunning, startTimer, pauseTimer, resetTimer, setTimerMode, timerMode } = usePomodoroStore();

  return (
    <div className="controls">
      <div className="mode-buttons">
        <button 
          className={`secondary-button ${timerMode === 'pomodoro' ? 'active' : ''}`}
          onClick={() => setTimerMode('pomodoro')}
          aria-label="Set mode to Pomodoro"
        >
          Pomodoro
        </button>
        <button 
          className={`secondary-button ${timerMode === 'shortBreak' ? 'active' : ''}`}
          onClick={() => setTimerMode('shortBreak')}
          aria-label="Set mode to Short Break"
        >
          Short Break
        </button>
        <button 
          className={`secondary-button ${timerMode === 'longBreak' ? 'active' : ''}`}
          onClick={() => setTimerMode('longBreak')}
          aria-label="Set mode to Long Break"
        >
          Long Break
        </button>
      </div>
      <div className="action-buttons">
        <button 
          className="primary-button control-button"
          onClick={isRunning ? pauseTimer : startTimer}
          aria-label={isRunning ? 'Pause timer' : 'Start timer'}
        >
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button 
          className="secondary-button control-button"
          onClick={resetTimer}
          aria-label="Reset timer"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Controls;

