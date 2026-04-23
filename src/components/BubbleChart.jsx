import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ZAxis } from 'recharts';

export default function BubbleChart({ data = [], onItemClick }) {
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="glass-panel" style={{ padding: '1rem', background: 'rgba(0, 31, 77, 0.9)' }}>
          <h4 style={{ margin: '0 0 0.5rem 0', color: '#fff' }}>{item.title}</h4>
          <p style={{ margin: 0, color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem' }}>Sector: {item.sector}</p>
          <p style={{ margin: '0.5rem 0 0 0', color: '#00d4ff', fontWeight: 'bold' }}>Score: {item.total_score}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-panel animate-fade" style={{ padding: '2rem', marginTop: '2rem' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ color: '#fff', marginTop: 0 }}>Comparison Matrix: Value vs. Feasibility</h2>
        <p style={{ color: 'rgba(255,255,255,0.6)', margin: 0 }}>Bubble size represents the overall priority score.</p>
      </div>
      
      <div style={{ width: '100%', height: 400 }}>
        <ResponsiveContainer>
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              type="number" 
              dataKey="feasibility" 
              name="Feasibility" 
              domain={[0, 6]} 
              ticks={[1, 2, 3, 4, 5]} 
              stroke="rgba(255,255,255,0.5)" 
              label={{ value: 'Technical Feasibility (1-5)', position: 'insideBottom', offset: -10, fill: 'rgba(255,255,255,0.7)' }} 
            />
            <YAxis 
              type="number" 
              dataKey="value" 
              name="Value" 
              domain={[0, 6]} 
              ticks={[1, 2, 3, 4, 5]} 
              stroke="rgba(255,255,255,0.5)" 
              label={{ value: 'Business Value (1-5)', angle: -90, position: 'insideLeft', fill: 'rgba(255,255,255,0.7)' }} 
            />
            <ZAxis type="number" dataKey="total_score" range={[100, 1000]} name="Score" />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<CustomTooltip />} />
            <Scatter 
              name="Initiatives" 
              data={data} 
              onClick={(e) => onItemClick && onItemClick(e.payload || e)} 
              style={{ cursor: 'pointer' }}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill || '#00d4ff'} opacity={0.8} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
