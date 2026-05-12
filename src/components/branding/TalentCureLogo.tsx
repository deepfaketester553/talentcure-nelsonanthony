
import React from 'react';

interface TalentCureLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'light' | 'dark' | 'white';
  showText?: boolean;
  className?: string;
}

const TalentCureLogo: React.FC<TalentCureLogoProps> = ({
  size = 'md',
  variant = 'light',
  showText = true,
  className = ''
}) => {
  const sizeMap = {
    sm: { container: 'h-8', text: 'text-lg', chevron: 16 },
    md: { container: 'h-10', text: 'text-xl', chevron: 20 },
    lg: { container: 'h-12', text: 'text-2xl', chevron: 24 },
    xl: { container: 'h-16', text: 'text-3xl', chevron: 32 }
  };

  const getColors = () => {
    switch (variant) {
      case 'dark':
        return {
          chevron1: '#38bdf8', // Light blue
          chevron2: '#0ea5e9', // Medium blue  
          chevron3: '#0284c7', // Dark blue
          text: '#ffffff'
        };
      case 'white':
        return {
          chevron1: '#60a5fa', // Lighter blue for contrast
          chevron2: '#3b82f6', // Medium blue
          chevron3: '#1d4ed8', // Darker blue
          text: '#ffffff'
        };
      default: // light
        return {
          chevron1: '#22d3ee', // Light cyan
          chevron2: '#06b6d4', // Medium cyan
          chevron3: '#0891b2'  // Dark cyan
        };
    }
  };

  const colors = getColors();
  const textColor = variant === 'light' ? 'text-gray-800' : 'text-white';

  return (
    <div className={`flex items-center gap-3 ${sizeMap[size].container} ${className}`}>
      {/* Chevron Logo */}
      <div className="flex items-center">
        <svg
          width={sizeMap[size].chevron}
          height={sizeMap[size].chevron}
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* First chevron - lightest */}
          <path
            d="M4 8L12 16L4 24"
            stroke={colors.chevron1}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Second chevron - medium */}
          <path
            d="M12 8L20 16L12 24"
            stroke={colors.chevron2}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Third chevron - darkest */}
          <path
            d="M20 8L28 16L20 24"
            stroke={colors.chevron3}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </div>

      {/* Text */}
      {showText && (
        <div className={`font-bold ${sizeMap[size].text} ${textColor} tracking-wide`}>
          TALENTCURE
        </div>
      )}
    </div>
  );
};

export default TalentCureLogo;
