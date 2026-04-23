import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { UploadCloud } from 'lucide-react';
import * as mammoth from 'mammoth';

export default function UploadZone({ onTextUploaded }) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragOver(false);

    const file = e.dataTransfer.files[0];
    if (!file) return;

    if (file.name.endsWith('.txt') || file.name.endsWith('.md')) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        onTextUploaded(evt.target.result);
      };
      reader.readAsText(file);
    } else if (file.name.endsWith('.docx')) {
      const reader = new FileReader();
      reader.onload = async (evt) => {
        try {
          const result = await mammoth.extractRawText({ arrayBuffer: evt.target.result });
          onTextUploaded(result.value);
        } catch (error) {
          console.error("Error reading docx:", error);
          alert('Could not read the .docx file.');
        }
      };
      reader.readAsArrayBuffer(file);
    } else {
      alert('Please drop a valid .txt, .md, or .docx file.');
    }
  };

  return (
    <Motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="glass-panel upload-zone"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3rem',
        border: `3px dashed ${isDragOver ? '#00d4ff' : 'rgba(255, 255, 255, 0.2)'}`,
        transition: 'border-color 0.3s ease',
        textAlign: 'center',
        cursor: 'pointer',
        width: '100%',
        marginBottom: '2rem',
        borderRadius: '16px',
        background: isDragOver ? 'rgba(0, 212, 255, 0.05)' : 'rgba(255, 255, 255, 0.02)'
      }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <UploadCloud size={48} style={{ color: 'rgba(255, 255, 255, 0.6)', marginBottom: '1rem' }} />
      <h3 style={{ margin: 0, color: '#fff' }}>Drag & Drop Project Brief</h3>
      <p style={{ marginTop: '0.5rem', opacity: 0.7, fontSize: '0.9rem' }}>Accepts .txt, .md, and .docx files to auto-populate the form</p>
    </Motion.div>
  );
}
