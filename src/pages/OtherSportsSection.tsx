export function OtherSportsSection({ sport }: { sport: string }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-slate-800 dark:bg-slate-900 rounded-xl border border-slate-700 p-12 text-center shadow-xl">
        <h1 className="text-4xl font-bold text-white mb-4">{sport}</h1>
        <p className="text-gray-400 text-lg mb-6">
          Full statistics and detailed information coming soon!
        </p>
        <div className="text-sm text-gray-500">
          Check back later for standings, player stats, fixtures, and more.
        </div>
      </div>
    </div>
  );
}
