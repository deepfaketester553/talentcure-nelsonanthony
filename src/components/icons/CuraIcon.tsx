
import React from 'react';

interface CuraIconProps {
  size?: number;
  className?: string;
  variant?: 'light' | 'dark';
}

const CuraIcon: React.FC<CuraIconProps> = ({ 
  size = 24, 
  className = '',
  variant = 'light'
}) => {
  const colors = variant === 'light' 
    ? {
        primary: '#0ea5e9', // primary blue matching website
        secondary: '#06b6d4', // secondary teal matching website
        accent: '#10b981', // healthcare green
        neutral: '#64748b' // slate gray
      }
    : {
        primary: '#38bdf8', // lighter blue for dark mode
        secondary: '#22d3ee', // lighter teal for dark mode
        accent: '#34d399', // lighter green for dark mode
        neutral: '#94a3b8' // lighter slate for dark mode
      };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Main C shape with gradient */}
      <defs>
        <linearGradient id={`cura-gradient-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={colors.primary} />
          <stop offset="100%" stopColor={colors.secondary} />
        </linearGradient>
      </defs>
      
      {/* Outer C shape */}
      <path
        d="M24 4C35.046 4 44 12.954 44 24C44 35.046 35.046 44 24 44C12.954 44 4 35.046 4 24C4 12.954 12.954 4 24 4Z"
        fill="none"
        stroke={`url(#cura-gradient-${variant})`}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="0 0 35 15"
        strokeDashoffset="8"
      />
      
      {/* Inner neural network nodes */}
      <circle cx="18" cy="18" r="2" fill={colors.primary} opacity="0.8" />
      <circle cx="30" cy="18" r="2" fill={colors.secondary} opacity="0.8" />
      <circle cx="18" cy="30" r="2" fill={colors.accent} opacity="0.8" />
      <circle cx="30" cy="30" r="2" fill={colors.primary} opacity="0.8" />
      <circle cx="24" cy="24" r="3" fill={colors.secondary} />
      
      {/* Connecting lines (neural network) */}
      <line x1="18" y1="18" x2="24" y2="24" stroke={colors.neutral} strokeWidth="1" opacity="0.6" />
      <line x1="30" y1="18" x2="24" y2="24" stroke={colors.neutral} strokeWidth="1" opacity="0.6" />
      <line x1="18" y1="30" x2="24" y2="24" stroke={colors.neutral} strokeWidth="1" opacity="0.6" />
      <line x1="30" y1="30" x2="24" y2="24" stroke={colors.neutral} strokeWidth="1" opacity="0.6" />
      
      {/* Subtle medical cross in center */}
      <path
        d="M24 20V28M20 24H28"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.9"
      />
      
      {/* Pulse/radar effect */}
      <circle
        cx="24"
        cy="24"
        r="16"
        fill="none"
        stroke={colors.accent}
        strokeWidth="0.5"
        opacity="0.3"
        strokeDasharray="2 4"
      />
    </svg>
  );
};

export default CuraIcon;
