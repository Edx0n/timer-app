import React from 'react';
import { usePomodoroStore } from '../store';
import './TimerDisplay.css';

function TimerDisplay() {
  const { timeRemaining, timerMode, pomodoroDuration, shortBreakDuration, longBreakDuration } = usePomodoroStore();

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  const formatTime = (num) => num.toString().padStart(2, '0');

  let totalDuration = 0;
  if (timerMode === 'pomodoro') totalDuration = pomodoroDuration;
  else if (timerMode === 'shortBreak') totalDuration = shortBreakDuration;
  else if (timerMode === 'longBreak') totalDuration = longBreakDuration;

  const progress = (timeRemaining / totalDuration) * 100;
  const circumference = 2 * Math.PI * 90; // 90 is the radius of the circle
  const offset = circumference - (progress / 100) * circumference;

  const modeText = {
    pomodoro: 'Pomodoro 🍅',
    shortBreak: 'Short Break ☕',
    longBreak: 'Long Break 🏖️',
  }[timerMode];

  return (
    <div className="timer-display">
      <div className="timer-circle">
        <svg className="progress-ring" width="200" height="200">
          <circle
            className="progress-ring-bg"
            strokeWidth="10"
            fill="transparent"
            r="90"
            cx="100"
            cy="100"
          />
          <circle
            className="progress-ring-fg"
            strokeWidth="10"
            fill="transparent"
            r="90"
            cx="100"
            cy="100"
            style={{
              strokeDasharray: circumference,
              strokeDashoffset: offset,
            }}
          />
        </svg>
        <div className="time-content">
          <div className="time-text">{`${formatTime(minutes)}:${formatTime(seconds)}`}</div>
          <div className="mode-text">{modeText}</div>
        </div>
      </div>
    </div>
  );
}

export default TimerDisplay;

