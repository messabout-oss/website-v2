interface MiniNavbarProps {
  tabs: { name: string; value: string }[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function MiniNavbar({ tabs, activeTab, onTabChange }: MiniNavbarProps) {
  return (
    <div className="sticky top-16 z-40 bg-slate-800 dark:bg-slate-900 border-b border-slate-700 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide py-2">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => onTabChange(tab.value)}
              className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-all ${
                activeTab === tab.value
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
