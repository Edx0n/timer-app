import React from 'react';
import { usePomodoroStore } from '../store';
import './Statistics.css';

function Statistics() {
  const { totalPomodoros, totalTimeSpent, sessionsCompleted, history } = usePomodoroStore();

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${h}h ${m}m ${s}s`;
    if (m > 0) return `${m}m ${s}s`;
    return `${s}s`;
  };

  const getEmoji = (type) => {
    switch (type) {
      case 'pomodoro': return '🍅';
      case 'shortBreak': return '☕';
      case 'longBreak': return '🏖️';
      default: return '';
    }
  };

  return (
    <div className="statistics-card">
      <h2>Statistics 📊</h2>
      <div className="stats-grid">
        <div className="stat-item">
          <h3>Pomodoros Done</h3>
          <p>{totalPomodoros}</p>
        </div>
        <div className="stat-item">
          <h3>Current Cycle</h3>
          <p>{sessionsCompleted} / 4</p>
        </div>
        <div className="stat-item">
          <h3>Total Time Spent</h3>
          <p>{formatTime(totalTimeSpent)}</p>
        </div>
      </div>
      {history.length > 0 && (
        <div className="history-section">
          <h3>Recent Sessions</h3>
          <ul className="session-history-list">
            {history.slice(-3).reverse().map((session) => (
              <li key={session.id} className="history-item">
                <span className="history-type">{getEmoji(session.type)} {session.type}</span>
                <span className="history-duration">{formatTime(session.duration)}</span>
                <span className="history-timestamp">{new Date(session.timestamp).toLocaleTimeString()}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Statistics;

