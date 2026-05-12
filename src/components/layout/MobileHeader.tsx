import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SidebarHeader from './SidebarHeader';
import MobileSidebar from './MobileSidebar';
import { getNavigationItems, getSettingsItem, shouldShowSettingsInNav } from './navigationConfig';

const MobileHeader = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigationItems = getNavigationItems(location.pathname);
  const settingsItem = getSettingsItem(location.pathname);
  const showSettings = shouldShowSettingsInNav(location.pathname);

  return (
    <>
      <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:hidden">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSidebarOpen(true)}
          className="-m-2.5 p-2.5 text-gray-400 lg:hidden"
        >
          <span className="sr-only">Open sidebar</span>
          <Menu className="h-6 w-6" aria-hidden="true" />
        </Button>

        <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
          <div className="flex items-center">
            <SidebarHeader />
          </div>
        </div>
      </div>

      <MobileSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        navigationItems={navigationItems}
        settingsItem={settingsItem}
        showSettings={showSettings}
      />
    </>
  );
};

export { MobileHeader };