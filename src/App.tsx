import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Homepage } from './pages/Homepage';
import { SoccerSection } from './pages/soccer/SoccerSection';
import { BasketballSection } from './pages/basketball/BasketballSection';
import { FantasySection } from './pages/fantasy/FantasySection';
import { OtherSportsSection } from './pages/OtherSportsSection';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentSport, setCurrentSport] = useState('');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    setCurrentSport('');
  };

  const handleSportSelect = (sport: string) => {
    setCurrentSport(sport);
  };

  const renderContent = () => {
    if (currentPage === 'home') {
      return <Homepage />;
    }

    if (currentPage === 'fantasy') {
      return <FantasySection />;
    }

    if (currentPage === 'scores' || currentPage === 'teams' || currentPage === 'stats') {
      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-white mb-6">Select a Sport</h1>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {['Soccer', 'Basketball', 'Football', 'Baseball', 'Track & Field'].map((sport) => (
              <button
                key={sport}
                onClick={() => handleSportSelect(sport)}
                className="bg-slate-800 dark:bg-slate-900 rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition-all text-white font-semibold text-lg shadow-lg hover:shadow-xl"
              >
                {sport}
              </button>
            ))}
          </div>
        </div>
      );
    }

    return null;
  };

  const renderSportContent = () => {
    switch (currentSport) {
      case 'Soccer':
        return <SoccerSection />;
      case 'Basketball':
        return <BasketballSection />;
      case 'Football':
        return <OtherSportsSection sport="Football" />;
      case 'Baseball':
        return <OtherSportsSection sport="Baseball" />;
      case 'Track & Field':
        return <OtherSportsSection sport="Track & Field" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 dark:bg-black">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <main>
        {currentSport ? (
          <div>
            <div className="bg-slate-900 border-b border-slate-700 py-3">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <button
                  onClick={() => setCurrentSport('')}
                  className="text-blue-400 hover:text-blue-300 text-sm font-medium"
                >
                  ← Back to Sports
                </button>
              </div>
            </div>
            {renderSportContent()}
          </div>
        ) : (
          <div className="py-8">
            {renderContent()}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
