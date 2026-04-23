import React, { useState, Suspense } from 'react';
import PrioritizationMatrix from './components/PrioritizationMatrix';
import IntakeForm from './components/IntakeForm';
import ViewInitiative from './components/ViewInitiative';
import './App.css';

const BubbleChart = React.lazy(() => import('./components/BubbleChart'));

const initialData = [
  { id: 1, title: 'Predictive Ship Maintenance', sector: 'Marine', value: 5, feasibility: 4, total_score: 85, fill: '#00d4ff' },
  { id: 2, title: 'Nuclear Safety Log Analyzer', sector: 'Nuclear', value: 4, feasibility: 3, total_score: 75, fill: '#70f0ff' },
  { id: 3, title: 'Aviation Route Optimization', sector: 'Aviation', value: 5, feasibility: 5, total_score: 95, fill: '#ffd700' },
  { id: 4, title: 'HR Talent Matching', sector: 'Mission Systems', value: 2, feasibility: 5, total_score: 60, fill: '#aaa' },
  { id: 5, title: 'Supply Chain Risk Pulse', sector: 'Land', value: 4, feasibility: 4, total_score: 70, fill: '#00d4ff' }
];

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [initiatives, setInitiatives] = useState(initialData);
  const [selectedInitiative, setSelectedInitiative] = useState(null);

  const handleNewSubmission = (newInitiative) => {
    setInitiatives(prev => [...prev, { ...newInitiative, id: Date.now() }]);
    setActiveTab('dashboard'); // Navigate back to see the new item
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="branding">
          <span className="brand-logo">🛡️</span>
          <h1>Dashboard AI Strategic Roadmap</h1>
        </div>
        <nav className="app-nav">
          <button 
            className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={`nav-btn ${activeTab === 'framework' ? 'active' : ''}`}
            onClick={() => setActiveTab('framework')}
          >
            Submit New Use Case
          </button>
          <button className="nav-btn">Export</button>
        </nav>
      </header>

      <main className="app-main">
        {activeTab === 'dashboard' && (
          <>
            <PrioritizationMatrix data={initiatives} onItemClick={setSelectedInitiative} />
            <Suspense fallback={<div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', marginTop: '2rem' }}>Loading Chart...</div>}>
              <BubbleChart data={initiatives} onItemClick={setSelectedInitiative} />
            </Suspense>
          </>
        )}
        {activeTab === 'framework' && <IntakeForm onSubmit={handleNewSubmission} />}
      </main>

      {/* Render Read-Only Modal if an initiative is selected */}
      {selectedInitiative && (
        <ViewInitiative 
          data={selectedInitiative} 
          onClose={() => setSelectedInitiative(null)} 
        />
      )}

      <footer className="app-footer">
        <p>&copy; 2026 Dashboard Global AI Governance | AIDEX v2.5</p>
      </footer>
    </div>
  );
}

export default App;
