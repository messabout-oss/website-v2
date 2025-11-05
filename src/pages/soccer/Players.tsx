export function Players() {
  const players = [
    { name: 'Erling Haaland', club: 'Man City', position: 'FWD', apps: 26, goals: 28, assists: 5, mins: 2340 },
    { name: 'Harry Kane', club: 'Bayern Munich', position: 'FWD', apps: 25, goals: 26, assists: 7, mins: 2250 },
    { name: 'Mohamed Salah', club: 'Liverpool', position: 'FWD', apps: 27, goals: 21, assists: 12, mins: 2430 },
    { name: 'Cole Palmer', club: 'Chelsea', position: 'MID', apps: 28, goals: 18, assists: 10, mins: 2520 },
    { name: 'Bukayo Saka', club: 'Arsenal', position: 'FWD', apps: 26, goals: 14, assists: 9, mins: 2340 },
    { name: 'Kevin De Bruyne', club: 'Man City', position: 'MID', apps: 18, goals: 4, assists: 11, mins: 1620 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Player Statistics</h1>
        <div className="flex items-center gap-3">
          <select className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm">
            <option>All Positions</option>
            <option>Forwards</option>
            <option>Midfielders</option>
            <option>Defenders</option>
            <option>Goalkeepers</option>
          </select>
          <select className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm">
            <option>Sort by Goals</option>
            <option>Sort by Assists</option>
            <option>Sort by Appearances</option>
          </select>
        </div>
      </div>

      <div className="bg-slate-800 dark:bg-slate-900 rounded-xl border border-slate-700 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700 dark:bg-slate-950">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase">Player</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase">Club</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">Pos</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">Apps</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">Goals</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">Assists</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-300 uppercase">Minutes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {players.map((player, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-slate-700/50 transition-colors cursor-pointer"
                >
                  <td className="px-4 py-4 text-sm font-semibold text-white">{player.name}</td>
                  <td className="px-4 py-4 text-sm text-gray-300">{player.club}</td>
                  <td className="px-4 py-4 text-sm text-center">
                    <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs font-semibold">
                      {player.position}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-center text-gray-300">{player.apps}</td>
                  <td className="px-4 py-4 text-sm text-center font-bold text-green-400">{player.goals}</td>
                  <td className="px-4 py-4 text-sm text-center font-bold text-blue-400">{player.assists}</td>
                  <td className="px-4 py-4 text-sm text-center text-gray-300">{player.mins}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
