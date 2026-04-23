import React from 'react';
import { motion as Motion } from 'framer-motion';
import { X, FileText, CheckCircle, AlertTriangle, Shield, User, MapPin } from 'lucide-react';
import './ViewInitiative.css';

export default function ViewInitiative({ data, onClose }) {
  if (!data) return null;

  const getStatusColor = (val) => {
    if (val >= 4) return '#00d4ff'; // High/Good
    if (val === 3) return '#ffd700'; // Med/Warning
    return '#ff4b4b'; // Low/Danger
  };

  return (
    <div className="modal-overlay">
      <Motion.div 
        className="modal-content glass-panel"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <button className="modal-close" onClick={onClose}><X size={24} /></button>
        
        <div className="modal-header">
          <div className="modal-title-area">
            <h2>{data.title || 'Untitled Initiative'}</h2>
            <div className="modal-badges">
              <span className="badge sector-badge">{data.sector || 'Unknown Sector'}</span>
              <span className="badge score-badge" style={{ borderColor: data.fill || '#00d4ff', color: data.fill || '#00d4ff' }}>
                Score: {data.total_score || 0} / 100
              </span>
            </div>
          </div>
        </div>

        <div className="modal-body">
          {/* Top Level Summary Cards */}
          <div className="summary-cards">
            <div className="summary-card">
              <FileText size={20} className="card-icon" />
              <div>
                <strong>Business Unit</strong>
                <p>{data.bu || 'N/A'} - {data.functionArea || 'N/A'}</p>
              </div>
            </div>
            <div className="summary-card">
              <User size={20} className="card-icon" />
              <div>
                <strong>Primary Contact</strong>
                <p>{data.contact || 'N/A'}</p>
              </div>
            </div>
            <div className="summary-card">
              <MapPin size={20} className="card-icon" />
              <div>
                <strong>Jurisdiction</strong>
                <p>{data.jurisdiction || 'N/A'}</p>
              </div>
            </div>
          </div>

          <div className="details-grid">
            {/* Left Column: Descriptive */}
            <div className="details-col">
              <div className="detail-section glass-panel">
                <h3><FileText size={18} /> Description & Value</h3>
                <div className="detail-block">
                  <strong>Overview</strong>
                  <p>{data.description || 'No description provided.'}</p>
                </div>
                <div className="detail-block">
                  <strong>Why AI?</strong>
                  <p>{data.justification || 'No justification provided.'}</p>
                </div>
                <div className="detail-block">
                  <strong>Cost ROM</strong>
                  <p>{data.cost || 'Unknown'}</p>
                </div>
                <div className="detail-block">
                  <strong>Recommended Quarter</strong>
                  <p>{data.quarter || 'Unknown'}</p>
                </div>
              </div>

              <div className="detail-section glass-panel">
                <h3><Shield size={18} /> Data & Security</h3>
                <div className="detail-block">
                  <strong>Data Requirements</strong>
                  <p>{data.d_reqs || 'N/A'}</p>
                </div>
                <ul className="check-list">
                  <li>{data.sensitive_data ? <AlertTriangle size={16} color="#ff4b4b" /> : <CheckCircle size={16} color="#00d4ff" />} Sensitive Data Involved</li>
                  <li>{data.dpia ? <CheckCircle size={16} color="#00d4ff" /> : <X size={16} color="#ff4b4b" />} DPIA Completed</li>
                  <li>{data.export_control ? <AlertTriangle size={16} color="#ffd700" /> : <CheckCircle size={16} color="#00d4ff" />} Export Control Gate</li>
                  <li>{data.cleansing ? <AlertTriangle size={16} color="#ffd700" /> : <CheckCircle size={16} color="#00d4ff" />} Cleansing Required</li>
                </ul>
              </div>

              <div className="detail-section glass-panel">
                <h3><User size={18} /> Governance & Roles</h3>
                <div className="detail-block grid-2">
                  <div><strong>Business Owner:</strong> {data.b_owner || 'N/A'}</div>
                  <div><strong>Technical Owner:</strong> {data.t_owner || 'N/A'}</div>
                  <div><strong>Risk Owner:</strong> {data.r_owner || 'N/A'}</div>
                  <div><strong>Data Owner:</strong> {data.d_owner || 'N/A'}</div>
                </div>
              </div>
            </div>

            {/* Right Column: Scoring & Technical */}
            <div className="details-col">
              <div className="detail-section glass-panel">
                <h3><CheckCircle size={18} /> Framework Scoring</h3>
                <div className="score-bars">
                  <div className="score-item">
                    <span>Value</span>
                    <div className="bar-bg"><div className="bar-fill" style={{ width: `${(data.value_score || data.value || 3)*20}%`, background: getStatusColor(data.value_score || data.value || 3) }}></div></div>
                    <span>{data.value_score || data.value || 3}/5</span>
                  </div>
                  <div className="score-item">
                    <span>Feasibility</span>
                    <div className="bar-bg"><div className="bar-fill" style={{ width: `${(data.feasibility_score || data.feasibility || 3)*20}%`, background: getStatusColor(data.feasibility_score || data.feasibility || 3) }}></div></div>
                    <span>{data.feasibility_score || data.feasibility || 3}/5</span>
                  </div>
                  <div className="score-item">
                    <span>Data Readiness</span>
                    <div className="bar-bg"><div className="bar-fill" style={{ width: `${(data.data_readiness || 3)*20}%`, background: getStatusColor(data.data_readiness || 3) }}></div></div>
                    <span>{data.data_readiness || 3}/5</span>
                  </div>
                  <div className="score-item">
                    <span>Risk (Inverted)</span>
                    <div className="bar-bg"><div className="bar-fill" style={{ width: `${(data.risk_score || 3)*20}%`, background: getStatusColor(data.risk_score || 3) }}></div></div>
                    <span>{data.risk_score || 3}/5</span>
                  </div>
                  <div className="score-item">
                    <span>Time to Value</span>
                    <div className="bar-bg"><div className="bar-fill" style={{ width: `${(data.ttv_score || 3)*20}%`, background: getStatusColor(data.ttv_score || 3) }}></div></div>
                    <span>{data.ttv_score || 3}/5</span>
                  </div>
                  <div className="score-item">
                    <span>Strategic Fit</span>
                    <div className="bar-bg"><div className="bar-fill" style={{ width: `${(data.strategic_score || 3)*20}%`, background: getStatusColor(data.strategic_score || 3) }}></div></div>
                    <span>{data.strategic_score || 3}/5</span>
                  </div>
                </div>
              </div>

              <div className="detail-section glass-panel">
                <h3><AlertTriangle size={18} /> Autonomy & Compliance</h3>
                <ul className="check-list">
                  <li><strong>Autonomy Level:</strong> {data.autonomy_level || 'N/A'}</li>
                  <li>{data.persistent ? <AlertTriangle size={16} color="#ffd700" /> : <CheckCircle size={16} color="#00d4ff" />} Persistent State</li>
                  <li>{data.hitl ? <CheckCircle size={16} color="#00d4ff" /> : <AlertTriangle size={16} color="#ff4b4b" />} Human-in-the-Loop</li>
                  <li>{data.safety_crit ? <AlertTriangle size={16} color="#ff4b4b" /> : <CheckCircle size={16} color="#00d4ff" />} Safety Critical</li>
                  <li>{data.stop_rule ? <AlertTriangle size={16} color="#ff4b4b" /> : <CheckCircle size={16} color="#00d4ff" />} Stop Rule Triggered</li>
                </ul>
                <div className="detail-block mt-2">
                  <strong>Foreseeable Risks</strong>
                  <p>{data.risks || 'None specified.'}</p>
                </div>
              </div>

              <div className="detail-section glass-panel">
                <h3><MapPin size={18} /> Collaboration</h3>
                <div className="detail-block">
                  <strong>Internal Dependencies</strong>
                  <p>{data.internal_deps || 'None'}</p>
                </div>
                <div className="detail-block">
                  <strong>Third Party Tools</strong>
                  <p>{data.third_party || 'None'}</p>
                </div>
                <ul className="check-list mt-2">
                  <li>{data.vendor_access ? <AlertTriangle size={16} color="#ffd700" /> : <CheckCircle size={16} color="#00d4ff" />} Cross-border Vendor Access</li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      </Motion.div>
    </div>
  );
}
