import React, { useState } from 'react';

const Accordion = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  const containerStyle = {
    border: '1px solid #ccc',
    borderRadius: '4px',
    marginBottom: '8px',
    maxWidth: '600px',
    fontFamily: 'sans-serif',
  };

  const titleStyle = {
    padding: '10px 15px',
    backgroundColor: '#f5f5f5',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const contentStyle = {
    padding: '15px',
    borderTop: '1px solid #ccc',
    display: isOpen ? 'block' : 'none',
  };

  return (
    <div style={containerStyle}>
      <div style={titleStyle} onClick={() => setIsOpen(!isOpen)}>
        <span>{title}</span>
        <span>{isOpen ? '-' : '+'}</span>
      </div>
      <div style={contentStyle}>
        <p>{content}</p>
      </div>
    </div>
  );
};

export default Accordion;
