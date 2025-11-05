import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export function LeagueTable() {
  const standings = [
    { rank: 1, club: 'Manchester City', played: 28, wins: 21, draws: 4, losses: 3, gf: 68, ga: 25, gd: 43, points: 67, form: 'WWWDW', previousRank: 1 },
    { rank: 2, club: 'Arsenal', played: 28, wins: 20, draws: 5, losses: 3, gf: 65, ga: 24, gd: 41, points: 65, form: 'WWWWL', previousRank: 3 },
    { rank: 3, club: 'Liverpool', played: 28, wins: 19, draws: 6, losses: 3, gf: 62, ga: 28, gd: 34, points: 63, form: 'DWWWD', previousRank: 2 },
    { rank: 4, club: 'Aston Villa', played: 28, wins: 17, draws: 6, losses: 5, gf: 56, ga: 35, gd: 21, points: 57, form: 'WWLWW', previousRank: 5 },
    { rank: 5, club: 'Tottenham', played: 28, wins: 16, draws: 4, losses: 8, gf: 55, ga: 42, gd: 13, points: 52, form: 'LWWLW', previousRank: 4 },
    { rank: 6, club: 'Newcastle', played: 28, wins: 14, draws: 7, losses: 7, gf: 48, ga: 38, gd: 10, points: 49, form: 'WDWLW', previousRank: 6 },
    { rank: 7, club: 'West Ham', played: 28, wins: 13, draws: 8, losses: 7, gf: 45, ga: 40, gd: 5, points: 47, form: 'DWDWL', previousRank: 8 },
    { rank: 8, club: 'Brighton', played: 28, wins: 12, draws: 9, losses: 7, gf: 44, ga: 39, gd: 5, points: 45, form: 'DDWWL', previousRank: 7 },
    { rank: 9, club: 'Chelsea', played: 28, wins: 11, draws: 9, losses: 8, gf: 42, ga: 38, gd: 4, points: 42, form: 'LWDDW', previousRank: 9 },
    { rank: 10, club: 'Wolves', played: 28, wins: 11, draws: 8, losses: 9, gf: 39, ga: 40, gd: -1, points: 41, form: 'WLDWL', previousRank: 11 },
    { rank: 11, club: 'Manchester United', played: 28, wins: 11, draws: 7, losses: 10, gf: 38, ga: 41, gd: -3, points: 40, form: 'WLDLL', previousRank: 10 },
    { rank: 12, club: 'Fulham', played: 28, wins: 10, draws: 8, losses: 10, gf: 37, ga: 40, gd: -3, points: 38, form: 'LDWDL', previousRank: 12 },
    { rank: 13, club: 'Bournemouth', played: 28, wins: 10, draws: 7, losses: 11, gf: 39, ga: 48, gd: -9, points: 37, form: 'WLLWD', previousRank: 13 },
    { rank: 14, club: 'Crystal Palace', played: 28, wins: 9, draws: 8, losses: 11, gf: 33, ga: 43, gd: -10, points: 35, form: 'DLWDL', previousRank: 14 },
    { rank: 15, club: 'Brentford', played: 28, wins: 8, draws: 10, losses: 10, gf: 35, ga: 42, gd: -7, points: 34, form: 'DLDWD', previousRank: 16 },
    { rank: 16, club: 'Everton', played: 28, wins: 10, draws: 7, losses: 11, gf: 32, ga: 40, gd: -8, points: 27, form: 'LLWDL', previousRank: 15 },
    { rank: 17, club: 'Nottingham Forest', played: 28, wins: 7, draws: 8, losses: 13, gf: 31, ga: 48, gd: -17, points: 25, form: 'DLLDL', previousRank: 17 },
    { rank: 18, club: 'Luton Town', played: 28, wins: 5, draws: 6, losses: 17, gf: 34, ga: 58, gd: -24, points: 21, form: 'LLLDL', previousRank: 18 },
    { rank: 19, club: 'Burnley', played: 28, wins: 4, draws: 5, losses: 19, gf: 28, ga: 62, gd: -34, points: 17, form: 'LLLLL', previousRank: 19 },
    { rank: 20, club: 'Sheffield United', played: 28, wins: 3, draws: 6, losses: 19, gf: 25, ga: 68, gd: -43, points: 15, form: 'DLLLL', previousRank: 20 },
  ];

  const getFormColor = (result: string) => {
    if (result === 'W') return 'bg-emerald-600';
    if (result === 'D') return 'bg-slate-500';
    return 'bg-rose-600';
  };

  const getZoneStyle = (rank: number) => {
    if (rank <= 4) return 'border-l-4 border-l-blue-500';
    if (rank === 5) return 'border-l-4 border-l-orange-500';
    if (rank >= 18) return 'border-l-4 border-l-rose-500';
    return '';
  };

  const getPositionChange = (currentRank: number, previousRank: number) => {
    if (currentRank < previousRank) {
      return <TrendingUp className="w-4 h-4 text-emerald-500" />;
    } else if (currentRank > previousRank) {
      return <TrendingDown className="w-4 h-4 text-rose-500" />;
    } else {
      return <Minus className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">League Standings</h1>
        <div className="text-sm text-gray-400">2023/24 Season</div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-lg overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800 border-b-2 border-slate-300 dark:border-slate-700">
                <th className="px-4 py-4 text-left text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider w-12">Pos</th>
                <th className="px-2 py-4 text-center text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider w-8"></th>
                <th className="px-4 py-4 text-left text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Club</th>
                <th className="px-3 py-4 text-center text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Pl</th>
                <th className="px-3 py-4 text-center text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">W</th>
                <th className="px-3 py-4 text-center text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">D</th>
                <th className="px-3 py-4 text-center text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">L</th>
                <th className="px-3 py-4 text-center text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">GF</th>
                <th className="px-3 py-4 text-center text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">GA</th>
                <th className="px-3 py-4 text-center text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">GD</th>
                <th className="px-4 py-4 text-center text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Pts</th>
                <th className="px-4 py-4 text-center text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Form</th>
              </tr>
            </thead>
            <tbody>
              {standings.map((team, index) => (
                <tr
                  key={team.rank}
                  className={`${getZoneStyle(team.rank)} ${
                    index % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50 dark:bg-slate-900/50'
                  } hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors border-b border-slate-200 dark:border-slate-800`}
                >
                  <td className="px-4 py-5 text-sm font-bold text-slate-900 dark:text-white">
                    {team.rank}
                  </td>
                  <td className="px-2 py-5 text-center">
                    {getPositionChange(team.rank, team.previousRank)}
                  </td>
                  <td className="px-4 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300">
                        {team.club.substring(0, 3).toUpperCase()}
                      </div>
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">
                        {team.club}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-5 text-sm text-center text-slate-700 dark:text-slate-300 font-medium">
                    {team.played}
                  </td>
                  <td className="px-3 py-5 text-sm text-center text-slate-700 dark:text-slate-300">
                    {team.wins}
                  </td>
                  <td className="px-3 py-5 text-sm text-center text-slate-700 dark:text-slate-300">
                    {team.draws}
                  </td>
                  <td className="px-3 py-5 text-sm text-center text-slate-700 dark:text-slate-300">
                    {team.losses}
                  </td>
                  <td className="px-3 py-5 text-sm text-center text-slate-700 dark:text-slate-300">
                    {team.gf}
                  </td>
                  <td className="px-3 py-5 text-sm text-center text-slate-700 dark:text-slate-300">
                    {team.ga}
                  </td>
                  <td className="px-3 py-5 text-sm text-center font-semibold text-slate-900 dark:text-white">
                    {team.gd > 0 ? '+' : ''}{team.gd}
                  </td>
                  <td className="px-4 py-5 text-center">
                    <span className="text-base font-bold text-slate-900 dark:text-white">
                      {team.points}
                    </span>
                  </td>
                  <td className="px-4 py-5">
                    <div className="flex items-center justify-center gap-1">
                      {team.form.split('').map((result, idx) => (
                        <div
                          key={idx}
                          className={`w-7 h-7 rounded-sm flex items-center justify-center text-[10px] font-bold text-white ${getFormColor(result)} shadow-sm`}
                          title={result === 'W' ? 'Win' : result === 'D' ? 'Draw' : 'Loss'}
                        >
                          {result}
                        </div>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6 text-sm px-2">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-blue-500"></div>
          <span className="text-slate-700 dark:text-gray-300 font-medium">Champions League</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-orange-500"></div>
          <span className="text-slate-700 dark:text-gray-300 font-medium">Europa League</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-rose-500"></div>
          <span className="text-slate-700 dark:text-gray-300 font-medium">Relegation</span>
        </div>
      </div>
    </div>
  );
}