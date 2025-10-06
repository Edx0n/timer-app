import React, { useState } from 'react';
import { usePomodoroStore } from '../store';
import './SettingsModal.css';

function SettingsModal({ onClose }) {
  const { pomodoroDuration, shortBreakDuration, longBreakDuration, setDurations } = usePomodoroStore();

  const [pomodoroInput, setPomodoroInput] = useState(pomodoroDuration / 60);
  const [shortBreakInput, setShortBreakInput] = useState(shortBreakDuration / 60);
  const [longBreakInput, setLongBreakInput] = useState(longBreakDuration / 60);

  const handleSubmit = (e) => {
    e.preventDefault();
    setDurations({
      pomodoro: parseInt(pomodoroInput, 10),
      shortBreak: parseInt(shortBreakInput, 10),
      longBreak: parseInt(longBreakInput, 10),
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>Settings ⚙️</h2>
        <form onSubmit={handleSubmit}>
          <div className="setting-item">
            <label htmlFor="pomodoro-time">Pomodoro Duration (minutes)</label>
            <input
              id="pomodoro-time"
              type="number"
              min="1"
              value={pomodoroInput}
              onChange={(e) => setPomodoroInput(e.target.value)}
            />
          </div>
          <div className="setting-item">
            <label htmlFor="short-break-time">Short Break Duration (minutes)</label>
            <input
              id="short-break-time"
              type="number"
              min="1"
              value={shortBreakInput}
              onChange={(e) => setShortBreakInput(e.target.value)}
            />
          </div>
          <div className="setting-item">
            <label htmlFor="long-break-time">Long Break Duration (minutes)</label>
            <input
              id="long-break-time"
              type="number"
              min="1"
              value={longBreakInput}
              onChange={(e) => setLongBreakInput(e.target.value)}
            />
          </div>
          <div className="modal-actions">
            <button type="button" className="secondary-button" onClick={onClose}>Cancel</button>
            <button type="submit" className="primary-button">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SettingsModal;

