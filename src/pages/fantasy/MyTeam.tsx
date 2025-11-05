export function MyTeam() {
  const roster = [
    { name: 'Erling Haaland', position: 'FWD', team: 'Man City', points: 24.5, projected: 22.0, status: 'Starter' },
    { name: 'Mohamed Salah', position: 'FWD', team: 'Liverpool', points: 21.3, projected: 20.5, status: 'Starter' },
    { name: 'Kevin De Bruyne', position: 'MID', team: 'Man City', points: 18.7, projected: 19.0, status: 'Starter' },
    { name: 'Bukayo Saka', position: 'MID', team: 'Arsenal', points: 16.2, projected: 17.5, status: 'Starter' },
    { name: 'Virgil van Dijk', position: 'DEF', team: 'Liverpool', points: 12.5, projected: 11.0, status: 'Starter' },
    { name: 'Kyle Walker', position: 'DEF', team: 'Man City', points: 10.8, projected: 10.5, status: 'Starter' },
    { name: 'Alisson Becker', position: 'GK', team: 'Liverpool', points: 14.0, projected: 13.5, status: 'Starter' },
    { name: 'Cole Palmer', position: 'MID', team: 'Chelsea', points: 15.2, projected: 16.0, status: 'Bench' },
  ];

  const starters = roster.filter((p) => p.status === 'Starter');
  const bench = roster.filter((p) => p.status === 'Bench');
  const totalPoints = roster.reduce((sum, p) => sum + (p.status === 'Starter' ? p.points : 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">My Fantasy Team</h1>
          <p className="text-gray-400 mt-1">Week 12 - Premier League</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-400">Total Points</div>
          <div className="text-4xl font-bold text-blue-400">{totalPoints.toFixed(1)}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-slate-800 dark:bg-slate-900 rounded-xl border border-slate-700 overflow-hidden shadow-xl">
            <div className="bg-slate-700 dark:bg-slate-950 px-6 py-3 flex items-center justify-between">
              <h2 className="font-semibold text-white">Starting XI</h2>
              <div className="text-sm text-gray-400">Formation: 4-3-3</div>
            </div>
            <div className="p-6">
              <div className="space-y-2">
                {starters.map((player, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-sm ${
                        player.position === 'GK' ? 'bg-yellow-500/20 text-yellow-400' :
                        player.position === 'DEF' ? 'bg-blue-500/20 text-blue-400' :
                        player.position === 'MID' ? 'bg-green-500/20 text-green-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {player.position}
                      </div>
                      <div>
                        <div className="font-semibold text-white">{player.name}</div>
                        <div className="text-sm text-gray-400">{player.team}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white">{player.points}</div>
                      <div className="text-xs text-gray-400">proj: {player.projected}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 bg-slate-800 dark:bg-slate-900 rounded-xl border border-slate-700 overflow-hidden shadow-xl">
            <div className="bg-slate-700 dark:bg-slate-950 px-6 py-3">
              <h2 className="font-semibold text-white">Bench</h2>
            </div>
            <div className="p-6">
              <div className="space-y-2">
                {bench.map((player, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-sm bg-gray-500/20 text-gray-400">
                        {player.position}
                      </div>
                      <div>
                        <div className="font-semibold text-white">{player.name}</div>
                        <div className="text-sm text-gray-400">{player.team}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-gray-400">{player.points}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-900 to-slate-900 rounded-xl border border-blue-700 p-6 shadow-xl">
            <h3 className="text-sm font-semibold text-gray-300 mb-4">League Standing</h3>
            <div className="text-4xl font-bold text-white mb-2">3rd</div>
            <div className="text-gray-300">out of 12 teams</div>
          </div>

          <div className="bg-slate-800 dark:bg-slate-900 rounded-xl border border-slate-700 p-6 shadow-xl">
            <h3 className="text-sm font-semibold text-white mb-4">Next Opponent</h3>
            <div className="text-xl font-bold text-white mb-2">Thunder FC</div>
            <div className="text-gray-400 text-sm">Rank #5 - 8-4 Record</div>
            <div className="mt-4 pt-4 border-t border-slate-700">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Projected Score</span>
                <span className="font-bold text-blue-400">118.5</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-800 dark:bg-slate-900 rounded-xl border border-slate-700 p-6 shadow-xl">
            <h3 className="text-sm font-semibold text-white mb-4">Recent Performance</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Week 11</span>
                <span className="font-bold text-green-400">W 132.5 - 115.2</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Week 10</span>
                <span className="font-bold text-green-400">W 128.3 - 119.7</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Week 9</span>
                <span className="font-bold text-red-400">L 108.2 - 125.6</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
