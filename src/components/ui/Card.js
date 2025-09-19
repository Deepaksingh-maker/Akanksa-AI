import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  hover = true,
  padding = 'default',
  shadow = 'default',
  onClick 
}) => {
  const baseClasses = 'bg-white rounded-3xl border-0 transition-all duration-300';
  
  const paddingClasses = {
    none: '',
    small: 'p-4',
    default: 'p-6',
    large: 'p-8'
  };
  
  const shadowClasses = {
    none: '',
    small: 'shadow-sm',
    default: 'shadow-card',
    large: 'shadow-card-hover'
  };
  
  const hoverClasses = hover 
    ? 'hover:shadow-card-hover hover:-translate-y-2 hover:scale-105 cursor-pointer' 
    : '';

  return (
    <div
      className={`
        ${baseClasses}
        ${paddingClasses[padding]}
        ${shadowClasses[shadow]}
        ${hoverClasses}
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Card;