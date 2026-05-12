
import { useNavigate } from 'react-router-dom';
import TalentCureLogo from '@/components/branding/TalentCureLogo';

const SidebarHeader = () => {
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate('/dashboard');
  };

  return (
    <div className="flex items-center justify-center">
      <button
        onClick={handleLogoClick}
        className="flex items-center justify-center p-2 rounded-lg hover:bg-gray-50 transition-all duration-200 cursor-pointer"
      >
        <TalentCureLogo size="sm" variant="light" showText={false} />
      </button>
    </div>
  );
};

export default SidebarHeader;
