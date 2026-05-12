
import React from 'react';
import CuraLogo from './CuraLogo';

interface PoweredByCuraProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
  className?: string;
}

const PoweredByCura: React.FC<PoweredByCuraProps> = ({
  variant = 'light',
  size = 'sm',
  className = ''
}) => {
  const textColor = variant === 'light' ? 'text-gray-600' : 'text-gray-400';

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className={`text-xs ${textColor}`}>Powered by</span>
      <CuraLogo size={size} showText={true} variant={variant} />
    </div>
  );
};

export default PoweredByCura;
