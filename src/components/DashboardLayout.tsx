import React from 'react';
import { Outlet } from 'react-router-dom';
import { DesktopSidebar } from './layout/DesktopSidebar';
import { MobileHeader } from './layout/MobileHeader';

const DashboardLayout = ({ children }: { children?: React.ReactNode }) => {
  return (
    <div className="h-screen flex overflow-hidden bg-background">
      {/* Desktop Sidebar */}
      <DesktopSidebar />
      
      {/* Mobile Header */}
      <MobileHeader />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-auto bg-gray-50 pt-16 lg:pt-0">
          <div className="h-full">
            {children || <Outlet />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;