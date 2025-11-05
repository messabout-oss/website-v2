import { ReactNode } from 'react';
import { MiniNavbar } from './MiniNavbar';

interface SportSectionProps {
  tabs: { name: string; value: string }[];
  activeTab: string;
  onTabChange: (tab: string) => void;
  children: ReactNode;
}

export function SportSection({ tabs, activeTab, onTabChange, children }: SportSectionProps) {
  return (
    <div>
      <MiniNavbar tabs={tabs} activeTab={activeTab} onTabChange={onTabChange} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </div>
    </div>
  );
}
