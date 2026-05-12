
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  Calendar, 
  GitBranch, 
  BarChart3, 
  Zap,
  Settings
} from 'lucide-react';

export interface NavigationItem {
  name: string;
  href: string;
  icon: typeof LayoutDashboard;
  current: boolean;
}

export const getNavigationItems = (currentPath: string): NavigationItem[] => [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    current: currentPath === '/dashboard',
  },
  {
    name: 'Candidates',
    href: '/candidates',
    icon: Users,
    current: currentPath === '/candidates',
  },
  {
    name: 'Jobs',
    href: '/jobs',
    icon: Briefcase,
    current: currentPath === '/jobs',
  },
  {
    name: 'Interviews',
    href: '/interviews',
    icon: Calendar,
    current: currentPath === '/interviews',
  },
  {
    name: 'Pipeline',
    href: '/pipeline',
    icon: GitBranch,
    current: currentPath === '/pipeline',
  },
  {
    name: 'AI Match',
    href: '/ai-match',
    icon: Zap,
    current: currentPath === '/ai-match',
  },
  {
    name: 'Integrations',
    href: '/integrations',
    icon: BarChart3,
    current: currentPath === '/integrations',
  },
];

export const getSettingsItem = (currentPath: string): NavigationItem => ({
  name: 'Settings',
  href: '/settings',
  icon: Settings,
  current: currentPath === '/settings',
});

// Helper function to determine if settings should be shown in navigation
export const shouldShowSettingsInNav = (currentPath: string): boolean => {
  return currentPath !== '/settings';
};
