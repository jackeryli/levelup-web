
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`bg-gray-850 border border-gray-700 rounded-xl p-4 shadow-lg transition-all duration-200 ${onClick ? 'cursor-pointer hover:border-gray-500 hover:bg-gray-800' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
