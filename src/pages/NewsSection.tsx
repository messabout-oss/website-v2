import { Newspaper, Clock } from 'lucide-react';

export function NewsSection() {
  const news = [
    {
      id: 1,
      title: 'Breaking: Championship Finals Set for This Weekend',
      excerpt: 'The top two teams will face off in what promises to be an epic showdown for the championship title.',
      category: 'Soccer',
      time: '2 hours ago',
      image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
    },
    {
      id: 2,
      title: 'Star Player Signs Record-Breaking Contract Extension',
      excerpt: 'League MVP agrees to 5-year deal worth over $200 million, setting new record for the franchise.',
      category: 'Basketball',
      time: '5 hours ago',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80',
    },
    {
      id: 3,
      title: 'Upset Alert: Underdog Team Advances to Playoffs',
      excerpt: 'Against all odds, the 8th seed pulls off stunning victory to secure playoff berth.',
      category: 'Football',
      time: '1 day ago',
      image: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800&q=80',
    },
    {
      id: 4,
      title: 'Fantasy League Updates: Week 12 Power Rankings',
      excerpt: 'Top performers shake up the standings as we head into the final stretch of the season.',
      category: 'Fantasy',
      time: '1 day ago',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80',
    },
  ];

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Soccer: 'bg-green-500',
      Basketball: 'bg-orange-500',
      Football: 'bg-purple-500',
      Fantasy: 'bg-blue-500',
    };
    return colors[category] || 'bg-gray-500';
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Newspaper className="w-6 h-6 text-blue-400" />
          Latest News
        </h2>
        <button className="text-sm text-blue-400 hover:text-blue-300 font-semibold">
          View All →
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {news.map((article) => (
          <div
            key={article.id}
            className="bg-slate-800 dark:bg-slate-900 rounded-xl overflow-hidden border border-slate-700 hover:border-blue-500 transition-all cursor-pointer shadow-lg hover:shadow-xl group"
          >
            <div className="relative h-48 overflow-hidden bg-slate-700">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-4 left-4">
                <span className={`${getCategoryColor(article.category)} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                  {article.category}
                </span>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                {article.title}
              </h3>
              <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                {article.excerpt}
              </p>
              <div className="flex items-center text-xs text-gray-500">
                <Clock className="w-4 h-4 mr-1" />
                {article.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}