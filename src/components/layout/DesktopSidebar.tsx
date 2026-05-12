import { useLocation } from 'react-router-dom';
import SidebarHeader from './SidebarHeader';
import NavigationMenu from './NavigationMenu';
import { getNavigationItems, getSettingsItem, shouldShowSettingsInNav } from './navigationConfig';
import { SignOutButton } from './SignOutButton';

const DesktopSidebar = () => {
  const location = useLocation();
  const navigationItems = getNavigationItems(location.pathname);
  const settingsItem = getSettingsItem(location.pathname);
  const showSettings = shouldShowSettingsInNav(location.pathname);

  return (
    <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-16 lg:flex-col">
      <div className="flex min-h-0 flex-1 flex-col bg-white border-r border-gray-200 shadow-sm">
        {/* TalentCure Logo */}
        <div className="flex h-16 shrink-0 items-center justify-center border-b border-gray-100">
          <SidebarHeader />
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto py-4">
          <NavigationMenu
            items={navigationItems}
            settingsItem={settingsItem}
            showSettings={showSettings}
          />
        </div>
        
        <div className="p-2 border-t border-gray-200">
          <SignOutButton size="icon" variant="ghost" className="w-full" />
        </div>
      </div>
    </div>
  );
};

export { DesktopSidebar };