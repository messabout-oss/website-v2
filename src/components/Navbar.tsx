import { Search, Moon, Sun, Activity } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { name: 'Home', value: 'home' },
    { name: 'Scores', value: 'scores' },
    { name: 'Teams', value: 'teams' },
    { name: 'Stats', value: 'stats' },
    { name: 'Fantasy', value: 'fantasy' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 border-b border-slate-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 text-white font-bold text-xl hover:text-blue-400 transition-colors"
            >
              <Activity className="w-8 h-8" />
              <span className="hidden sm:inline">ROPREPS</span>
            </button>

            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <button
                  key={link.value}
                  onClick={() => onNavigate(link.value)}
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    currentPage === link.value
                      ? 'text-blue-400 border-b-2 border-blue-400'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center bg-slate-800 dark:bg-slate-900 rounded-lg px-3 py-2 border border-slate-700">
              <Search className="w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search teams, players..."
                className="ml-2 bg-transparent border-none outline-none text-sm text-white placeholder-gray-500 w-48"
              />
            </div>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-800 dark:bg-slate-900 border border-slate-700 text-gray-300 hover:text-white hover:bg-slate-700 transition-all"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <div className="md:hidden border-t border-slate-700 px-4 py-2 flex justify-around">
        {navLinks.map((link) => (
          <button
            key={link.value}
            onClick={() => onNavigate(link.value)}
            className={`px-3 py-2 text-xs font-medium transition-colors ${
              currentPage === link.value
                ? 'text-blue-400'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {link.name}
          </button>
        ))}
      </div>
    </nav>
  );
}
