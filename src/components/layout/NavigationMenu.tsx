
import { Link } from 'react-router-dom';
import { NavigationItem } from './navigationConfig';

interface NavigationMenuProps {
  items: NavigationItem[];
  settingsItem: NavigationItem;
  showSettings: boolean;
  onSettingsClick?: () => void;
  onItemClick?: () => void;
}

const NavigationMenu = ({ items, settingsItem, showSettings, onSettingsClick, onItemClick }: NavigationMenuProps) => {
  const handleSettingsClick = () => {
    if (onSettingsClick) {
      onSettingsClick();
    }
    if (onItemClick) {
      onItemClick();
    }
  };

  const handleItemClick = () => {
    if (onItemClick) {
      onItemClick();
    }
  };

  return (
    <nav className="flex-1 space-y-2 px-3">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.name}
            to={item.href}
            onClick={handleItemClick}
            className={`group flex w-full items-center justify-center rounded-lg px-2 py-3 transition-colors ${
              item.current
                ? 'bg-[#E6F0FF] text-[#3C88F6]'
                : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <Icon
              className={`h-6 w-6 ${
                item.current ? 'text-[#3C88F6]' : 'text-gray-700 group-hover:text-gray-900'
              }`}
              aria-hidden="true"
            />
          </Link>
        );
      })}

      {showSettings && (
        <button
          onClick={handleSettingsClick}
          className={`group flex w-full items-center justify-center rounded-lg px-2 py-3 transition-colors ${
            settingsItem.current
              ? 'bg-[#E6F0FF] text-[#3C88F6]'
              : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
          }`}
        >
          <settingsItem.icon
            className={`h-6 w-6 ${
              settingsItem.current ? 'text-[#3C88F6]' : 'text-gray-700 group-hover:text-gray-900'
            }`}
            aria-hidden="true"
          />
        </button>
      )}
    </nav>
  );
};

export default NavigationMenu;
