
import React from 'react';
import CuraIcon from '../icons/CuraIcon';

interface CuraLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  variant?: 'light' | 'dark';
  className?: string;
}

const CuraLogo: React.FC<CuraLogoProps> = ({
  size = 'md',
  showText = true,
  variant = 'light',
  className = ''
}) => {
  const sizeMap = {
    sm: { icon: 20, text: 'text-sm' },
    md: { icon: 28, text: 'text-lg' },
    lg: { icon: 36, text: 'text-2xl' }
  };

  const textColor = variant === 'light' ? 'text-gray-800' : 'text-gray-200';

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <CuraIcon size={sizeMap[size].icon} variant={variant} />
      {showText && (
        <div className="flex flex-col">
          <span className={`font-bold ${sizeMap[size].text} ${textColor} leading-none`}>
            Cura
          </span>
          <span className={`text-xs ${variant === 'light' ? 'text-gray-500' : 'text-gray-400'} leading-none`}>
            AI Engine
          </span>
        </div>
      )}
    </div>
  );
};

export default CuraLogo;
