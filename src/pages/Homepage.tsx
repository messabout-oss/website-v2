import { Trophy, Calendar, TrendingUp, Users } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { NewsSection } from './NewsSection';

export function Homepage() {
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isPaused || !scrollRef.current) return;

    const scrollContainer = scrollRef.current;
    const scrollWidth = scrollContainer.scrollWidth;
    const clientWidth = scrollContainer.clientWidth;
    
    const interval = setInterval(() => {
      if (scrollContainer.scrollLeft >= scrollWidth - clientWidth) {
        scrollContainer.scrollLeft = 0;
      } else {
        scrollContainer.scrollLeft += 1;
      }
    }, 30);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <section className="relative h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-900 via-slate-900 to-slate-950 shadow-2xl">
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <Trophy className="w-20 h-20 text-yellow-400 mb-4" />
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Spotlight Matchup
          </h1>
          <p className="text-xl text-gray-200 mb-6">
            Manchester United vs Liverpool
          </p>
          <div className="flex items-center gap-8 text-white">
            <div className="text-center">
              <div className="text-5xl font-bold">3</div>
              <div className="text-sm text-gray-300 mt-1">MAN UTD</div>
            </div>
            <div className="text-2xl text-gray-400">-</div>
            <div className="text-center">
              <div className="text-5xl font-bold">2</div>
              <div className="text-sm text-gray-300 mt-1">LIVERPOOL</div>
            </div>
          </div>
          <button className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl">
            View Match Stats
          </button>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Calendar className="w-6 h-6 text-blue-400" />
            Upcoming Matches
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { sport: 'Soccer', home: 'Chelsea', away: 'Arsenal', time: 'Today, 3:00 PM', homeScore: null, awayScore: null },
            { sport: 'Basketball', home: 'Lakers', away: 'Warriors', time: 'Tomorrow, 7:30 PM', homeScore: null, awayScore: null },
            { sport: 'Football', home: 'Patriots', away: 'Cowboys', time: 'Sunday, 1:00 PM', homeScore: null, awayScore: null },
          ].map((match, idx) => (
            <div
              key={idx}
              className="bg-slate-800 dark:bg-slate-900 rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition-all cursor-pointer shadow-lg hover:shadow-xl"
            >
              <div className="text-xs font-semibold text-blue-400 mb-3">{match.sport}</div>
              <div className="flex items-center justify-between mb-4">
                <div className="text-center">
                  <div className="text-lg font-bold text-white">{match.home}</div>
                </div>
                <div className="text-gray-400 text-sm">vs</div>
                <div className="text-center">
                  <div className="text-lg font-bold text-white">{match.away}</div>
                </div>
              </div>
              <div className="text-sm text-gray-400 text-center">{match.time}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-400" />
            Recent Results
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { sport: 'Soccer', home: 'Barcelona', homeScore: 4, away: 'Real Madrid', awayScore: 1, date: 'Yesterday' },
            { sport: 'Basketball', home: 'Celtics', homeScore: 112, away: 'Heat', awayScore: 105, date: '2 days ago' },
            { sport: 'Baseball', home: 'Yankees', homeScore: 7, away: 'Red Sox', awayScore: 3, date: '3 days ago' },
          ].map((match, idx) => (
            <div
              key={idx}
              className="bg-slate-800 dark:bg-slate-900 rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition-all cursor-pointer shadow-lg hover:shadow-xl"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-semibold text-blue-400">{match.sport}</div>
                <div className="text-xs text-gray-500">{match.date}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="text-white font-semibold">{match.home}</div>
                </div>
                <div className="flex items-center gap-4 px-6">
                  <div className="text-2xl font-bold text-white">{match.homeScore}</div>
                  <div className="text-gray-500">-</div>
                  <div className="text-2xl font-bold text-white">{match.awayScore}</div>
                </div>
                <div className="flex-1 text-right">
                  <div className="text-white font-semibold">{match.away}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <NewsSection />
      
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-green-400" />
            Top Fantasy Performers
          </h2>
          <div className="text-sm text-gray-400">Auto-scrolling • Hover to pause</div>
        </div>
        <div className="relative -mx-4">
          <div 
            ref={scrollRef}
            className="overflow-x-auto scrollbar-hide px-4 cursor-grab active:cursor-grabbing"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
          >
            <div className="flex gap-4 pb-4 min-w-max">
              {[
                { name: 'Erling Haaland', team: 'Man City', points: 24.5, position: 'FWD' },
                { name: 'LeBron James', team: 'Lakers', points: 52.3, position: 'F' },
                { name: 'Patrick Mahomes', team: 'Chiefs', points: 31.2, position: 'QB' },
                { name: 'Shohei Ohtani', team: 'Dodgers', points: 18.7, position: 'DH' },
                { name: 'Kevin De Bruyne', team: 'Man City', points: 22.1, position: 'MID' },
                { name: 'Luka Doncic', team: 'Mavericks', points: 48.9, position: 'G' },
                { name: 'Aaron Judge', team: 'Yankees', points: 16.3, position: 'OF' },
                { name: 'Christian McCaffrey', team: '49ers', points: 28.7, position: 'RB' },
              ].map((player, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-4 border border-slate-700 hover:border-green-500 transition-all cursor-pointer shadow-lg flex-shrink-0 w-64"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-xs font-semibold text-green-400">{player.position}</div>
                    <div className="text-xl font-bold text-white">{player.points}</div>
                  </div>
                  <div className="text-white font-semibold">{player.name}</div>
                  <div className="text-sm text-gray-400">{player.team}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute left-0 top-0 bottom-4 w-24 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent pointer-events-none z-10"></div>
          <div className="absolute right-0 top-0 bottom-4 w-24 bg-gradient-to-l from-slate-950 via-slate-950/80 to-transparent pointer-events-none z-10"></div>
        </div>
        <style>{`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-900 to-slate-900 rounded-xl p-6 border border-blue-700 shadow-lg">
          <Users className="w-10 h-10 text-blue-400 mb-4" />
          <div className="text-3xl font-bold text-white mb-2">1,247</div>
          <div className="text-gray-300">Active Players</div>
        </div>
        <div className="bg-gradient-to-br from-green-900 to-slate-900 rounded-xl p-6 border border-green-700 shadow-lg">
          <Trophy className="w-10 h-10 text-yellow-400 mb-4" />
          <div className="text-3xl font-bold text-white mb-2">342</div>
          <div className="text-gray-300">Matches This Week</div>
        </div>
        <div className="bg-gradient-to-br from-purple-900 to-slate-900 rounded-xl p-6 border border-purple-700 shadow-lg">
          <TrendingUp className="w-10 h-10 text-purple-400 mb-4" />
          <div className="text-3xl font-bold text-white mb-2">89</div>
          <div className="text-gray-300">Fantasy Leagues</div>
        </div>
      </section>
    </div>
  );
}