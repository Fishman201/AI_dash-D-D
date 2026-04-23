import React from 'react';
import { motion as Motion } from 'framer-motion';
import {
    AlertTriangle,
    Rocket,
    Star,
    Scale,
    Briefcase,
    CheckCircle,
    Ban,
    PauseCircle,
    Bandage
} from 'lucide-react';
import './PrioritizationMatrix.css';

const ROW_LABELS = ['High Value (4-5)', 'Medium Value (3)', 'Low Value (1-2)'];
const COL_LABELS = ['Low Feasibility (1-2)', 'Medium Feasibility (3)', 'High Feasibility (4-5)'];

const MATRIX_CELLS = [
    [
        { id: 'major', title: 'Major Projects', desc: 'Plan carefully', Icon: AlertTriangle, tier: 'tier3' },
        { id: 'bets', title: 'Strategic Bets', desc: 'High impact', Icon: Rocket, tier: 'tier2' },
        { id: 'wins', title: 'Quick Wins', desc: 'Top priority', Icon: Star, tier: 'tier1' }
    ],
    [
        { id: 'eval', title: 'Evaluate', desc: 'Strong justification', Icon: Scale, tier: 'tier2' },
        { id: 'core', title: 'Core Portfolio', desc: 'Continuous improvement', Icon: Briefcase, tier: 'tier1' },
        { id: 'fruit', title: 'Low-Hanging Fruit', desc: 'If capacity allows', Icon: CheckCircle, tier: 'tier1' }
    ],
    [
        { id: 'sinks', title: 'Time Sinks', desc: 'Discard or reject', Icon: Ban, tier: 'danger' },
        { id: 'distract', title: 'Distractions', desc: 'Deprioritize', Icon: PauseCircle, tier: 'tier3' },
        { id: 'fill', title: 'Fill-ins', desc: 'Minor updates', Icon: Bandage, tier: 'tier2' }
    ]
];

function getCellIndex(item) {
    const val = item.value || item.value_score || 3;
    const feas = item.feasibility || item.feasibility_score || 3;

    let row = 1;
    if (val >= 4) row = 0;
    else if (val <= 2) row = 2;

    let col = 1;
    if (feas <= 2) col = 0;
    else if (feas >= 4) col = 2;

    return { row, col };
}

export default function PrioritizationMatrix({ data = [], onItemClick }) {
    return (
        <div className="matrix-wrapper animate-fade">
            <div className="matrix-header-text">
                <h2>Value vs. Feasibility Prioritization</h2>
                <p>Categorize initiatives into strategic workstreams based on their scores.</p>
            </div>

            <div className="matrix-grid">
                <div className="matrix-corner"></div>

                {COL_LABELS.map((colLabel, i) => (
                    <div key={`col-${i}`} className="matrix-col-header glass-panel">
                        {colLabel}
                    </div>
                ))}

                {MATRIX_CELLS.map((row, rowIndex) => (
                    <React.Fragment key={`row-${rowIndex}`}>
                        <div className="matrix-row-header glass-panel">
                            {ROW_LABELS[rowIndex]}
                        </div>

                        {row.map((cell, colIndex) => {
                            const { Icon } = cell;
                            const delay = (rowIndex * 0.1) + (colIndex * 0.1);
                            
                            // Find all initiatives belonging to this cell
                            const cellItems = data.filter(item => {
                                const idx = getCellIndex(item);
                                return idx.row === rowIndex && idx.col === colIndex;
                            });

                            return (
                                <Motion.div
                                    key={cell.id}
                                    className={`matrix-card glass-panel cell-${cell.tier}`}
                                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    <div className="matrix-icon">
                                        <Icon size={24} strokeWidth={1.5} />
                                    </div>
                                    <div className="matrix-content" style={{ paddingBottom: '0.5rem' }}>
                                        <h4 style={{ margin: '0 0 0.25rem 0' }}>{cell.title}</h4>
                                        <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.7 }}>{cell.desc}</p>
                                    </div>
                                    
                                    {/* Render initiatives as chips */}
                                    <div className="matrix-items" style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: 'auto' }}>
                                        {cellItems.map(item => (
                                            <div 
                                                key={item.id || item.title} 
                                                className="matrix-chip"
                                                onClick={() => onItemClick && onItemClick(item)}
                                                style={{ 
                                                    background: 'rgba(255,255,255,0.1)', 
                                                    padding: '4px 8px', 
                                                    borderRadius: '4px', 
                                                    fontSize: '0.75rem',
                                                    borderLeft: `3px solid ${item.fill || '#00d4ff'}`,
                                                    textOverflow: 'ellipsis',
                                                    overflow: 'hidden',
                                                    whiteSpace: 'nowrap',
                                                    cursor: 'pointer',
                                                    transition: 'all 0.2s ease'
                                                }}
                                                title={item.title}
                                            >
                                                {item.title}
                                            </div>
                                        ))}
                                    </div>
                                </Motion.div>
                            );
                        })}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
}