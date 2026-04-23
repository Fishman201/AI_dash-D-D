import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import UploadZone from './UploadZone';
import { CheckCircle, AlertTriangle } from 'lucide-react';
import './IntakeForm.css';

const REQUIRED_FIELDS = ['title', 'sector', 'bu', 'description'];



export default function IntakeForm({ onSubmit }) {
  const VALUE_DESCRIPTORS = {
    1: '< £100k (Marginal)', 2: '£100k - £250k', 3: '£250k - £500k', 4: '£500k - £1M', 5: '> £1M (Very High)'
  };
  const FEAS_DESCRIPTORS = {
    1: 'Not Feasible', 2: 'Very Difficult', 3: 'Moderate Effort', 4: 'High Feasibility', 5: 'Straightforward'
  };
  const DATA_DESCRIPTORS = {
    1: 'Data Unavailable', 2: 'Exists (Poor Quality)', 3: 'Needs Cleansing', 4: 'Data Available', 5: 'Fully Ready & Approved'
  };
  const RISK_DESCRIPTORS = {
    1: 'High Risk', 2: 'Significant Risk', 3: 'Moderate Risk', 4: 'Low Risk', 5: 'Minimal Risk'
  };
  const TTV_DESCRIPTORS = {
    1: '> 18 months', 2: '12 - 18 months', 3: '6 - 12 months', 4: '3 - 6 months', 5: '< 3 months'
  };
  const STRAT_DESCRIPTORS = {
    1: 'Low Alignment', 2: 'Partial BU Alignment', 3: 'Sector Priority', 4: 'Strong Fit', 5: 'Core Global Objective'
  };
  const [formData, setFormData] = useState({
    title: '', sector: '', bu: '', functionArea: '', contact: '', description: '', justification: '',
    b_owner: '', t_owner: '', r_owner: '', d_owner: '',
    d_reqs: '', sensitive_data: false, dpia: false, export_control: false, cleansing: false,
    autonomy_level: 'Recommendation Only', perm_read: false, perm_write: false, perm_trigger: false, persistent: false, hitl: false,
    internal_deps: '', third_party: '', jurisdiction: '', vendor_access: false,
    safety_crit: false, workforce: false, stop_rule: false, risks: '',
    value_score: 3, feasibility_score: 3, data_readiness: 3, risk_score: 3, ttv_score: 3, strategic_score: 3, quarter: '', cost: ''
  });

  const [isExtracting, setIsExtracting] = useState(false);
  const [flashingFields, setFlashingFields] = useState([]);
  const [statusMsg, setStatusMsg] = useState(null);

  const handleTextUploaded = async (text) => {
    setIsExtracting(true);
    setStatusMsg({ type: 'info', text: 'Extracting data from brief...' });
    
    try {
      let data;
      const res = await fetch('/api/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      
      if (!res.ok) {
        console.warn('API extraction failed, falling back to client-side heuristics for local testing.');
        data = fallbackExtraction(text);
      } else {
        data = await res.json();
      }
      
      setFormData(prev => ({ ...prev, ...data }));
      
      const missingRequired = REQUIRED_FIELDS.filter(field => !data[field] || String(data[field]).trim() === '');
      if (missingRequired.length > 0) {
        setStatusMsg({ type: 'warning', text: 'Data extracted, but some required fields are missing. Please complete them.' });
        setFlashingFields(missingRequired);
        setTimeout(() => setFlashingFields([]), 4000);
      } else {
        setStatusMsg({ type: 'success', text: 'All required data extracted successfully!' });
      }
    } catch (err) {
      console.error(err);
      setStatusMsg({ type: 'error', text: 'Failed to extract data. Please fill out manually.' });
    } finally {
      setIsExtracting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (flashingFields.includes(name)) {
      setFlashingFields(prev => prev.filter(f => f !== name));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const missing = REQUIRED_FIELDS.filter(field => !formData[field]);
    if (missing.length > 0) {
      setFlashingFields(missing);
      setTimeout(() => setFlashingFields([]), 4000);
      setStatusMsg({ type: 'error', text: 'Please complete all highlighted required fields.' });
      return;
    }
    
    // Calculate total score using framework logic
    const total_score = Math.round(
      (parseInt(formData.value_score) * 20 * 0.3) +
      (parseInt(formData.feasibility_score) * 20 * 0.2) +
      (parseInt(formData.data_readiness) * 20 * 0.15) +
      (parseInt(formData.risk_score) * 20 * 0.15) +
      (parseInt(formData.ttv_score) * 20 * 0.1) +
      (parseInt(formData.strategic_score) * 20 * 0.1)
    );

    // Call upstream handler
    if (onSubmit) {
      onSubmit({
        ...formData,
        value: parseInt(formData.value_score),
        feasibility: parseInt(formData.feasibility_score),
        total_score,
        fill: '#ffd700' // Using yellow to highlight new user submissions
      });
    }

    setStatusMsg({ type: 'success', text: 'Initiative Submitted to Dashboard!' });
  };

  const getFieldClass = (name) => {
    let classes = 'form-input';
    if (flashingFields.includes(name)) classes += ' flash-highlight';
    return classes;
  };

  return (
    <div className="intake-wrapper animate-fade">
      <div className="intake-header">
        <h2>Submit New AI Use Case</h2>
        <p>Drop a project brief to auto-populate the framework, or fill it out manually.</p>
      </div>

      <UploadZone onTextUploaded={handleTextUploaded} />

      {statusMsg && (
        <div className={`status-banner status-${statusMsg.type}`}>
          {statusMsg.type === 'success' && <CheckCircle size={20} />}
          {statusMsg.type === 'warning' && <AlertTriangle size={20} />}
          {statusMsg.type === 'error' && <AlertTriangle size={20} />}
          {statusMsg.type === 'info' && <span className="spinner"></span>}
          <span>{statusMsg.text}</span>
        </div>
      )}

      <form className="intake-form" onSubmit={handleSubmit}>
        <div className="form-section glass-panel">
          <h3>Section 1 & 2: Identification & Basic Info</h3>
          <div className="form-grid">
            <div className="input-group">
              <label>AI Use Case Title*</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} className={getFieldClass('title')} disabled={isExtracting} />
            </div>
            <div className="input-group">
              <label>Sector*</label>
              <select name="sector" value={formData.sector} onChange={handleChange} className={getFieldClass('sector')} disabled={isExtracting}>
                <option value="">Select Sector</option>
                <option value="Aviation">Aviation</option>
                <option value="Land">Land</option>
                <option value="Marine">Marine</option>
                <option value="Mission Systems">Mission Systems</option>
                <option value="Nuclear">Nuclear</option>
                <option value="Shared Services">Shared Services</option>
              </select>
            </div>
            <div className="input-group">
              <label>Business Unit*</label>
              <input type="text" name="bu" value={formData.bu} onChange={handleChange} className={getFieldClass('bu')} disabled={isExtracting} />
            </div>
            <div className="input-group">
              <label>Function (e.g. IT, Engineering)</label>
              <input type="text" name="functionArea" value={formData.functionArea} onChange={handleChange} className={getFieldClass('functionArea')} disabled={isExtracting} />
            </div>
            <div className="input-group full-width">
              <label>Brief description (Problem + Solution + Outcome)*</label>
              <textarea name="description" value={formData.description} onChange={handleChange} className={getFieldClass('description')} rows="3" disabled={isExtracting}></textarea>
            </div>
            <div className="input-group full-width">
              <label>Justification for Using AI (Value over Non-AI)</label>
              <textarea name="justification" value={formData.justification} onChange={handleChange} className={getFieldClass('justification')} rows="2" disabled={isExtracting}></textarea>
            </div>
          </div>
        </div>

        <div className="form-section glass-panel">
          <h3>Section 3: Governance & Mandatory Roles</h3>
          <div className="form-grid">
            <div className="input-group"><label>Business Owner</label><input type="text" name="b_owner" value={formData.b_owner} onChange={handleChange} className={getFieldClass('b_owner')} disabled={isExtracting} /></div>
            <div className="input-group"><label>Technical Owner</label><input type="text" name="t_owner" value={formData.t_owner} onChange={handleChange} className={getFieldClass('t_owner')} disabled={isExtracting} /></div>
            <div className="input-group"><label>Risk Owner</label><input type="text" name="r_owner" value={formData.r_owner} onChange={handleChange} className={getFieldClass('r_owner')} disabled={isExtracting} /></div>
            <div className="input-group"><label>Data Owner</label><input type="text" name="d_owner" value={formData.d_owner} onChange={handleChange} className={getFieldClass('d_owner')} disabled={isExtracting} /></div>
          </div>
        </div>

        <div className="form-section glass-panel">
          <h3>Section 4: Data Sources, Privacy & Security</h3>
          <div className="form-grid">
            <div className="input-group full-width"><label>Data Requirements (Source, Availability)</label><textarea name="d_reqs" value={formData.d_reqs} onChange={handleChange} className={getFieldClass('d_reqs')} rows="2" disabled={isExtracting}></textarea></div>
            <div className="input-group checkbox-group"><input type="checkbox" name="sensitive_data" checked={formData.sensitive_data} onChange={handleChange} /> <label>Personal or Sensitive Data involved?</label></div>
            <div className="input-group checkbox-group"><input type="checkbox" name="dpia" checked={formData.dpia} onChange={handleChange} /> <label>DPIA completed or requested?</label></div>
            <div className="input-group checkbox-group"><input type="checkbox" name="export_control" checked={formData.export_control} onChange={handleChange} /> <label>Export Controls Gate (Defence/Dual-use)?</label></div>
            <div className="input-group checkbox-group"><input type="checkbox" name="cleansing" checked={formData.cleansing} onChange={handleChange} /> <label>Data cleansing required?</label></div>
          </div>
        </div>

        <div className="form-section glass-panel">
          <h3>Section 5: Autonomy & Agentic Assessment</h3>
          <div className="form-grid">
            <div className="input-group">
              <label>Level of Autonomy</label>
              <select name="autonomy_level" value={formData.autonomy_level} onChange={handleChange} className={getFieldClass('autonomy_level')} disabled={isExtracting}>
                <option value="Recommendation Only">Recommendation Only</option>
                <option value="Human-in-the-loop">Human-in-the-loop</option>
                <option value="Decision Support">Decision Support</option>
                <option value="Full Autonomy">Full Autonomy</option>
              </select>
            </div>
            <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label>System Permissions</label>
              <div className="checkbox-group"><input type="checkbox" name="perm_read" checked={formData.perm_read} onChange={handleChange} /> <label>Read Records</label></div>
              <div className="checkbox-group"><input type="checkbox" name="perm_write" checked={formData.perm_write} onChange={handleChange} /> <label>Write/Modify</label></div>
              <div className="checkbox-group"><input type="checkbox" name="perm_trigger" checked={formData.perm_trigger} onChange={handleChange} /> <label>Trigger Workflows</label></div>
            </div>
            <div className="input-group checkbox-group"><input type="checkbox" name="persistent" checked={formData.persistent} onChange={handleChange} /> <label>Persistent State (Memory)?</label></div>
            <div className="input-group checkbox-group"><input type="checkbox" name="hitl" checked={formData.hitl} onChange={handleChange} /> <label>Human-in-the-Loop required?</label></div>
          </div>
        </div>

        <div className="form-section glass-panel">
          <h3>Section 6: Collaboration & Jurisdiction</h3>
          <div className="form-grid">
            <div className="input-group full-width"><label>Internal Dependencies (Teams required to deliver)</label><textarea name="internal_deps" value={formData.internal_deps} onChange={handleChange} className={getFieldClass('internal_deps')} rows="2" disabled={isExtracting}></textarea></div>
            <div className="input-group full-width"><label>Third-Party Involvement (Vendors and tools)</label><textarea name="third_party" value={formData.third_party} onChange={handleChange} className={getFieldClass('third_party')} rows="2" disabled={isExtracting}></textarea></div>
            <div className="input-group">
              <label>Jurisdiction & Hosting</label>
              <select name="jurisdiction" value={formData.jurisdiction} onChange={handleChange} className={getFieldClass('jurisdiction')} disabled={isExtracting}>
                <option value="">Select Region</option>
                <option value="UK Only">UK Only</option>
                <option value="EU Hosted">EU Hosted</option>
                <option value="US Hosted">US Hosted</option>
                <option value="Global">Global / Distributed</option>
              </select>
            </div>
            <div className="input-group checkbox-group"><input type="checkbox" name="vendor_access" checked={formData.vendor_access} onChange={handleChange} /> <label>Cross-border Vendor Access Required?</label></div>
          </div>
        </div>

        <div className="form-section glass-panel">
          <h3>Section 7: Compliance, Risk & Prohibited Use</h3>
          <div className="form-grid">
            <div className="input-group checkbox-group"><input type="checkbox" name="safety_crit" checked={formData.safety_crit} onChange={handleChange} /> <label>Domain/Safety Criticality?</label></div>
            <div className="input-group checkbox-group"><input type="checkbox" name="workforce" checked={formData.workforce} onChange={handleChange} /> <label>Workforce Impact (Recruitment/Profiling)?</label></div>
            <div className="input-group checkbox-group" style={{ color: '#ff4b4b' }}><input type="checkbox" name="stop_rule" checked={formData.stop_rule} onChange={handleChange} /> <label>Stop Rule Check (Flag Prohibited Use)?</label></div>
            <div className="input-group full-width"><label>Foreseeable Risks (Technical, Ethical, Legal)</label><textarea name="risks" value={formData.risks} onChange={handleChange} className={getFieldClass('risks')} rows="2" disabled={isExtracting}></textarea></div>
          </div>
        </div>

        <div className="form-section glass-panel">
          <h3>Section 9: Committee Steering (Scoring)</h3>
          <div className="form-grid">
            <div className="input-group">
              <label>Value Score (1-5) [30%]</label>
              <input type="range" name="value_score" min="1" max="5" value={formData.value_score} onChange={handleChange} className={getFieldClass('value_score')} disabled={isExtracting} />
              <div style={{ textAlign: 'center', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                <span style={{ fontWeight: 'bold', marginRight: '0.5rem' }}>{formData.value_score}</span>
                <span style={{ color: 'rgba(255,255,255,0.7)' }}>- {VALUE_DESCRIPTORS[formData.value_score]}</span>
              </div>
            </div>
            <div className="input-group">
              <label>Feasibility Score (1-5) [20%]</label>
              <input type="range" name="feasibility_score" min="1" max="5" value={formData.feasibility_score} onChange={handleChange} className={getFieldClass('feasibility_score')} disabled={isExtracting} />
              <div style={{ textAlign: 'center', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                <span style={{ fontWeight: 'bold', marginRight: '0.5rem' }}>{formData.feasibility_score}</span>
                <span style={{ color: 'rgba(255,255,255,0.7)' }}>- {FEAS_DESCRIPTORS[formData.feasibility_score]}</span>
              </div>
            </div>
            <div className="input-group">
              <label>Data Readiness (1-5) [15%]</label>
              <input type="range" name="data_readiness" min="1" max="5" value={formData.data_readiness} onChange={handleChange} className={getFieldClass('data_readiness')} disabled={isExtracting} />
              <div style={{ textAlign: 'center', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                <span style={{ fontWeight: 'bold', marginRight: '0.5rem' }}>{formData.data_readiness}</span>
                <span style={{ color: 'rgba(255,255,255,0.7)' }}>- {DATA_DESCRIPTORS[formData.data_readiness]}</span>
              </div>
            </div>
            <div className="input-group">
              <label>Risk Score (1-5) [15%]</label>
              <input type="range" name="risk_score" min="1" max="5" value={formData.risk_score} onChange={handleChange} className={getFieldClass('risk_score')} disabled={isExtracting} />
              <div style={{ textAlign: 'center', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                <span style={{ fontWeight: 'bold', marginRight: '0.5rem' }}>{formData.risk_score}</span>
                <span style={{ color: 'rgba(255,255,255,0.7)' }}>- {RISK_DESCRIPTORS[formData.risk_score]}</span>
              </div>
            </div>
            <div className="input-group">
              <label>Time-to-Value (1-5) [10%]</label>
              <input type="range" name="ttv_score" min="1" max="5" value={formData.ttv_score} onChange={handleChange} className={getFieldClass('ttv_score')} disabled={isExtracting} />
              <div style={{ textAlign: 'center', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                <span style={{ fontWeight: 'bold', marginRight: '0.5rem' }}>{formData.ttv_score}</span>
                <span style={{ color: 'rgba(255,255,255,0.7)' }}>- {TTV_DESCRIPTORS[formData.ttv_score]}</span>
              </div>
            </div>
            <div className="input-group">
              <label>Strategic Alignment (1-5) [10%]</label>
              <input type="range" name="strategic_score" min="1" max="5" value={formData.strategic_score} onChange={handleChange} className={getFieldClass('strategic_score')} disabled={isExtracting} />
              <div style={{ textAlign: 'center', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                <span style={{ fontWeight: 'bold', marginRight: '0.5rem' }}>{formData.strategic_score}</span>
                <span style={{ color: 'rgba(255,255,255,0.7)' }}>- {STRAT_DESCRIPTORS[formData.strategic_score]}</span>
              </div>
            </div>
            <div className="input-group">
              <label>Recommended Quarter</label>
              <select name="quarter" value={formData.quarter} onChange={handleChange} className={getFieldClass('quarter')} disabled={isExtracting}>
                <option value="">Select Quarter</option>
                <option value="Q2 2026">Q2 2026</option>
                <option value="Q3 2026">Q3 2026</option>
                <option value="Q4 2026">Q4 2026</option>
                <option value="Q1 2027">Q1 2027</option>
              </select>
            </div>
            <div className="input-group">
              <label>Cost ROM</label>
              <select name="cost" value={formData.cost} onChange={handleChange} className={getFieldClass('cost')} disabled={isExtracting}>
                <option value="">Select Cost</option>
                <option value="< £100k">&lt; £100k</option>
                <option value="£100k-500k">£100k-500k</option>
                <option value="> £500k">&gt; £500k</option>
              </select>
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn" disabled={isExtracting}>
            Submit Framework Assessment
          </button>
        </div>
      </form>
    </div>
  );
}

function fallbackExtraction(text) {
  const extractField = (t, regex) => {
    const match = t.match(regex);
    return match && match[1] ? match[1].trim() : '';
  };
  const extractCheck = (t, regex) => regex.test(t);
  
  return {
    title: extractField(text, /(?:Title|Project Name|Initiative):\s*([^\n]+)/i),
    sector: extractField(text, /(?:Sector|Industry):\s*([^\n]+)/i),
    bu: extractField(text, /(?:Business Unit|BU|Department):\s*([^\n]+)/i),
    functionArea: extractField(text, /(?:Function):\s*([^\n]+)/i),
    contact: extractField(text, /(?:Primary Contact|Contact|Owner Name):\s*([^\n]+)/i),
    description: extractField(text, /(?:Description|Overview|Brief description):\s*([\s\S]*?)(?:\n\n|\n[A-Z][a-z]+:|$)/i),
    justification: extractField(text, /(?:Justification|Why AI\?|Rationale):\s*([\s\S]*?)(?:\n\n|\n[A-Z][a-z]+:|$)/i),
    b_owner: extractField(text, /(?:Business Owner):\s*([^\n]+)/i),
    t_owner: extractField(text, /(?:Technical Owner):\s*([^\n]+)/i),
    r_owner: extractField(text, /(?:Risk Owner):\s*([^\n]+)/i),
    d_owner: extractField(text, /(?:Data Owner):\s*([^\n]+)/i),
    d_reqs: extractField(text, /(?:Data Requirements|Data Needed):\s*([^\n]+)/i),
    risks: extractField(text, /(?:Risks|Foreseeable Risks):\s*([^\n]+)/i),
    internal_deps: extractField(text, /(?:Internal Dependencies):\s*([^\n]+)/i),
    third_party: extractField(text, /(?:Third-Party|Vendors):\s*([^\n]+)/i),
    sensitive_data: extractCheck(text, /sensitive data/i),
    dpia: extractCheck(text, /dpia/i),
    export_control: extractCheck(text, /export control/i),
    cleansing: extractCheck(text, /cleansing/i),
    persistent: extractCheck(text, /persistent|memory/i),
    hitl: extractCheck(text, /human in the loop|hitl/i),
    safety_crit: extractCheck(text, /safety critical/i),
    workforce: extractCheck(text, /workforce impact/i),
    stop_rule: extractCheck(text, /stop rule/i),
    vendor_access: extractCheck(text, /cross-border|vendor access/i),
  };
}
