export function Leaderboard() {
  const standings = [
    { rank: 1, team: 'Goal Diggers', owner: 'Sarah M.', wins: 10, losses: 2, pointsFor: 1456.3, pointsAgainst: 1289.7, streak: 'W3' },
    { rank: 2, team: 'FC Awesome', owner: 'John D.', wins: 9, losses: 3, pointsFor: 1432.8, pointsAgainst: 1312.4, streak: 'W2' },
    { rank: 3, team: 'Thunder United', owner: 'You', wins: 8, losses: 4, pointsFor: 1398.5, pointsAgainst: 1345.2, streak: 'W2' },
    { rank: 4, team: 'Dream Team', owner: 'Mike R.', wins: 8, losses: 4, pointsFor: 1387.2, pointsAgainst: 1356.8, streak: 'L1' },
    { rank: 5, team: 'Thunder FC', owner: 'Emma W.', wins: 7, losses: 5, pointsFor: 1365.4, pointsAgainst: 1378.9, streak: 'W1' },
    { rank: 6, team: 'Victory Squad', owner: 'Alex K.', wins: 6, losses: 6, pointsFor: 1334.7, pointsAgainst: 1389.3, streak: 'L2' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Fantasy Leaderboard</h1>
          <p className="text-gray-400 mt-1">Premier League Fantasy - Week 12</p>
        </div>
        <select className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm">
          <option>All Time</option>
          <option>Last 4 Weeks</option>
          <option>This Season</option>
        </select>
      </div>

      <div className="bg-slate-800 dark:bg-slate-900 rounded-xl border border-slate-700 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700 dark:bg-slate-950">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase">Rank</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase">Team Name</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase">Owner</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">Wins</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">Losses</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">PF</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">PA</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">Streak</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {standings.map((team) => (
                <tr
                  key={team.rank}
                  className={`hover:bg-slate-700/50 transition-colors ${
                    team.owner === 'You' ? 'bg-blue-500/10 border-l-4 border-l-blue-500' : ''
                  }`}
                >
                  <td className="px-4 py-4 text-sm font-bold text-white">
                    {team.rank === 1 && <span className="text-yellow-400">🏆 </span>}
                    {team.rank}
                  </td>
                  <td className="px-4 py-4 text-sm font-semibold text-white">{team.team}</td>
                  <td className="px-4 py-4 text-sm text-gray-300">
                    {team.owner === 'You' ? (
                      <span className="text-blue-400 font-semibold">{team.owner}</span>
                    ) : (
                      team.owner
                    )}
                  </td>
                  <td className="px-4 py-4 text-sm text-center font-semibold text-green-400">{team.wins}</td>
                  <td className="px-4 py-4 text-sm text-center font-semibold text-red-400">{team.losses}</td>
                  <td className="px-4 py-4 text-sm text-center text-gray-300">{team.pointsFor.toFixed(1)}</td>
                  <td className="px-4 py-4 text-sm text-center text-gray-300">{team.pointsAgainst.toFixed(1)}</td>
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-yellow-900 to-slate-900 rounded-xl border border-yellow-700 p-6 shadow-xl">
          <div className="text-sm text-gray-300 mb-2">Highest Scorer</div>
          <div className="text-2xl font-bold text-white mb-1">Goal Diggers</div>
          <div className="text-3xl font-bold text-yellow-400">1,456.3 pts</div>
        </div>
        <div className="bg-gradient-to-br from-green-900 to-slate-900 rounded-xl border border-green-700 p-6 shadow-xl">
          <div className="text-sm text-gray-300 mb-2">Best Record</div>
          <div className="text-2xl font-bold text-white mb-1">Goal Diggers</div>
          <div className="text-3xl font-bold text-green-400">10-2</div>
        </div>
        <div className="bg-gradient-to-br from-blue-900 to-slate-900 rounded-xl border border-blue-700 p-6 shadow-xl">
          <div className="text-sm text-gray-300 mb-2">Your Rank</div>
          <div className="text-2xl font-bold text-white mb-1">Thunder United</div>
          <div className="text-3xl font-bold text-blue-400">#3</div>
        </div>
      </div>
    </div>
  );
}
