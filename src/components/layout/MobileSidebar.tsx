import SidebarHeader from './SidebarHeader';
import NavigationMenu from './NavigationMenu';
import { NavigationItem } from './navigationConfig';

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  navigationItems: NavigationItem[];
  settingsItem: NavigationItem;
  showSettings: boolean;
}

const MobileSidebar = ({
  isOpen,
  onClose,
  navigationItems,
  settingsItem,
  showSettings
}: MobileSidebarProps) => {
  return (
    <>
      {/* Mobile sidebar backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 lg:hidden" 
          onClick={onClose}
        />
      )}
      
      {/* Mobile sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white transform transition-transform duration-200 ease-in-out lg:hidden ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex h-full flex-col">
          <div className="flex h-16 shrink-0 items-center">
            <div className="px-4 sm:px-6">
              <SidebarHeader />
            </div>
          </div>
          <NavigationMenu
            items={navigationItems}
            settingsItem={settingsItem}
            showSettings={showSettings}
            onItemClick={onClose}
          />
        </div>
      </div>
    </>
  );
};

export default MobileSidebar;