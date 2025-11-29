// ./src/client/app.jsx
import React, { useState, useMemo, useEffect } from 'react';
import { AttendanceService } from './services/AttendanceService.js';
import { UserService } from './services/UserService.js';
import AttendanceEntry from './components/AttendanceEntry.jsx';
import AttendanceReports from './components/AttendanceReports.jsx';
import './app.css';

export default function App() {
  const attendanceService = useMemo(() => new AttendanceService(), []);
  const userService = useMemo(() => new UserService(), []);
  const [activeTab, setActiveTab] = useState('entry');
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="attendance-app">
      <div className="app-container">
        <header className="app-header">
          <div className="header-content">
            <div className="logo-section">
              <a href="#" className="app-logo">
                <div className="logo-icon">
                  📊
                </div>
                <div className="logo-text">
                  <h1>AttendanceX</h1>
                  <p>Enterprise Analytics Platform</p>
                </div>
              </a>
            </div>
            
            <nav className="tab-navigation">
              <button 
                className={`nav-tab ${activeTab === 'entry' ? 'active' : ''}`}
                onClick={() => setActiveTab('entry')}
              >
                <span className="tab-icon">✏️</span>
                <span className="tab-text">Attendance Entry</span>
              </button>
              <button 
                className={`nav-tab ${activeTab === 'reports' ? 'active' : ''}`}
                onClick={() => setActiveTab('reports')}
              >
                <span className="tab-icon">📈</span>
                <span className="tab-text">Analytics Dashboard</span>
              </button>
            </nav>

            <div className="header-actions">
              <div className="current-time">
                <div style={{ fontSize: '12px', opacity: 0.8, marginBottom: '2px' }}>
                  {formatDate(currentTime)}
                </div>
                <div style={{ fontSize: '14px', fontWeight: '700' }}>
                  {formatTime(currentTime)}
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="app-content">
          <div className="content-wrapper">
            {activeTab === 'entry' && (
              <AttendanceEntry 
                attendanceService={attendanceService} 
                userService={userService}
              />
            )}
            {activeTab === 'reports' && (
              <AttendanceReports 
                attendanceService={attendanceService}
              />
            )}
          </div>
        </main>

        <footer className="app-footer">
          <div className="footer-content">
            <p>© 2024 AttendanceX Enterprise - Advanced Attendance Analytics Platform</p>
            <div className="footer-links">
              <span>Powered by ServiceNow® Platform</span>
              <span>•</span>
              <span>Enterprise Grade Security</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}