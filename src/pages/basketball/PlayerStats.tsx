export function PlayerStats() {
  const players = [
    { name: 'Luka Doncic', team: 'Mavericks', gp: 52, pts: 34.2, reb: 8.9, ast: 9.5, stl: 1.6, blk: 0.5, fgPct: 49.8, threeP: 37.4, ftPct: 78.2 },
    { name: 'Giannis Antetokounmpo', team: 'Bucks', gp: 55, pts: 30.8, reb: 11.2, ast: 6.2, stl: 1.2, blk: 1.4, fgPct: 61.2, threeP: 28.5, ftPct: 64.3 },
    { name: 'Shai Gilgeous-Alexander', team: 'Thunder', gp: 54, pts: 30.5, reb: 5.5, ast: 6.4, stl: 2.1, blk: 1.0, fgPct: 53.8, threeP: 35.2, ftPct: 87.5 },
    { name: 'Joel Embiid', team: '76ers', gp: 44, pts: 35.3, reb: 11.3, ast: 5.7, stl: 1.2, blk: 1.7, fgPct: 52.9, threeP: 38.1, ftPct: 88.2 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Player Statistics</h1>
        <select className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm">
          <option>Sort by Points</option>
          <option>Sort by Rebounds</option>
          <option>Sort by Assists</option>
        </select>
      </div>

      <div className="bg-slate-800 dark:bg-slate-900 rounded-xl border border-slate-700 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700 dark:bg-slate-950">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase">Player</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase">Team</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">GP</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">PTS</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">REB</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">AST</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">STL</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">BLK</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">FG%</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">3P%</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {players.map((player, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-slate-700/50 transition-colors cursor-pointer"
                >
                  <td className="px-4 py-4 text-sm font-semibold text-white">{player.name}</td>
                  <td className="px-4 py-4 text-sm text-gray-300">{player.team}</td>
                  <td className="px-4 py-4 text-sm text-center text-gray-300">{player.gp}</td>
                  <td className="px-4 py-4 text-sm text-center font-bold text-blue-400">{player.pts}</td>
                  <td className="px-4 py-4 text-sm text-center text-gray-300">{player.reb}</td>
                  <td className="px-4 py-4 text-sm text-center text-gray-300">{player.ast}</td>
                  <td className="px-4 py-4 text-sm text-center text-gray-300">{player.stl}</td>
                  <td className="px-4 py-4 text-sm text-center text-gray-300">{player.blk}</td>
                  <td className="px-4 py-4 text-sm text-center text-green-400">{player.fgPct}</td>
                  <td className="px-4 py-4 text-sm text-center text-green-400">{player.threeP}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
