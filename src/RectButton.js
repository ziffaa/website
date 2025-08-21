import React, { useState } from 'react';

function RectButton({
  text,
  size = 15,
  bgColor = '#8D2210',
  textColor = '#ffffff',

  hoverBgColor = '#8D2210',
  hoverTextColor = '#ffffff', 
}) {
  const [isHovered, setIsHovered] = useState(false);

  const baseStyle = {
    padding: `${Math.round(12 * size / 15)}px ${size}px`,
    marginRight: '15px',
    borderRadius: '5px',
    border: 'none',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    transition: 'background-color 0.1s ease-in-out, color 0.1s ease-in-out',
  };

  const normalStyle = {
    backgroundColor: bgColor,
    color: textColor,
  };

  const hoveredStyle = {
    backgroundColor: hoverBgColor,
    color: hoverTextColor || textColor, 
  };

  const combinedStyle = {
    ...baseStyle,
    ...(isHovered ? hoveredStyle : normalStyle),
  };
  
  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <button
      style={combinedStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {text}
    </button>
  );
}

export default RectButton;