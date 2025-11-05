export function Fixtures() {
  const fixtures = [
    { date: 'Today, 3:00 PM', home: 'Manchester City', away: 'Arsenal', homeScore: null, awayScore: null, status: 'Upcoming' },
    { date: 'Today, 5:30 PM', home: 'Liverpool', away: 'Chelsea', homeScore: null, awayScore: null, status: 'Upcoming' },
    { date: 'Yesterday', home: 'Tottenham', away: 'Aston Villa', homeScore: 2, awayScore: 1, status: 'Completed' },
    { date: 'Yesterday', home: 'Newcastle', away: 'Brighton', homeScore: 3, awayScore: 3, status: 'Completed' },
    { date: '2 days ago', home: 'Manchester United', away: 'Liverpool', homeScore: 3, awayScore: 2, status: 'Completed' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Fixtures & Results</h1>
        <select className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm">
          <option>All Matches</option>
          <option>Upcoming</option>
          <option>Completed</option>
        </select>
      </div>

      <div className="space-y-4">
        {fixtures.map((match, idx) => (
          <div
            key={idx}
            className="bg-slate-800 dark:bg-slate-900 rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition-all cursor-pointer shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm text-gray-400">{match.date}</div>
              <div className={`text-xs font-semibold px-3 py-1 rounded-full ${
                match.status === 'Upcoming'
                  ? 'bg-blue-500/20 text-blue-400'
                  : 'bg-green-500/20 text-green-400'
              }`}>
                {match.status}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="text-lg font-semibold text-white">{match.home}</div>
              </div>
              <div className="flex items-center gap-6 px-8">
                {match.homeScore !== null ? (
                  <>
                    <div className="text-3xl font-bold text-white">{match.homeScore}</div>
                    <div className="text-gray-500">-</div>
                    <div className="text-3xl font-bold text-white">{match.awayScore}</div>
                  </>
                ) : (
                  <div className="text-gray-500 text-sm">vs</div>
                )}
              </div>
              <div className="flex-1 text-right">
                <div className="text-lg font-semibold text-white">{match.away}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
