export function Standings() {
  const standings = [
    { rank: 1, team: 'Boston Celtics', wins: 45, losses: 12, winPct: 0.789, pf: 6234, pa: 5876, streak: 'W5' },
    { rank: 2, team: 'Milwaukee Bucks', wins: 42, losses: 15, winPct: 0.737, pf: 6187, pa: 5923, streak: 'W3' },
    { rank: 3, team: 'Philadelphia 76ers', wins: 40, losses: 17, winPct: 0.702, pf: 6098, pa: 5945, streak: 'L1' },
    { rank: 4, team: 'Cleveland Cavaliers', wins: 38, losses: 19, winPct: 0.667, pf: 6023, pa: 5967, streak: 'W2' },
    { rank: 5, team: 'New York Knicks', wins: 36, losses: 21, winPct: 0.632, pf: 5987, pa: 5989, streak: 'W1' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">NBA Standings</h1>
        <div className="text-sm text-gray-400">Eastern Conference - 2023/24</div>
      </div>

      <div className="bg-slate-800 dark:bg-slate-900 rounded-xl border border-slate-700 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700 dark:bg-slate-950">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase">#</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase">Team</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">W</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">L</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">Win %</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">PF</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">PA</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">Streak</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {standings.map((team) => (
                <tr
                  key={team.rank}
                  className="hover:bg-slate-700/50 transition-colors cursor-pointer"
                >
                  <td className="px-4 py-4 text-sm font-bold text-white">{team.rank}</td>
                  <td className="px-4 py-4 text-sm font-semibold text-white">{team.team}</td>
                  <td className="px-4 py-4 text-sm text-center font-semibold text-green-400">{team.wins}</td>
                  <td className="px-4 py-4 text-sm text-center font-semibold text-red-400">{team.losses}</td>
                  <td className="px-4 py-4 text-sm text-center font-bold text-blue-400">{team.winPct.toFixed(3)}</td>
                  <td className="px-4 py-4 text-sm text-center text-gray-300">{team.pf}</td>
                  <td className="px-4 py-4 text-sm text-center text-gray-300">{team.pa}</td>
                  <td className="px-4 py-4 text-center">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      team.streak.startsWith('W')
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {team.streak}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
