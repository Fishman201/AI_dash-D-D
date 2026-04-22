import React from 'react';
import PrioritizationMatrix from './components/PrioritizationMatrix';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <div className="branding">
          <span className="brand-logo">🛡️</span>
          <h1>Babcock AI Strategic Roadmap</h1>
        </div>
        <nav className="app-nav">
          <button className="nav-btn active">Dashboard</button>
          <button className="nav-btn">Framework</button>
          <button className="nav-btn">Export</button>
        </nav>
      </header>

      <main className="app-main">
        <PrioritizationMatrix />
      </main>

      <footer className="app-footer">
        <p>&copy; 2026 Babcock Global AI Governance | AIDEX v2.5</p>
      </footer>
    </div>
  );
}

export default App;
