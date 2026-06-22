import { Tag } from 'lucide-react';

const categories = [
  { name: 'Action', count: '1 240 jeux', image: '💥', color: 'from-red-500/20 to-orange-600/20' },
  { name: 'Aventure', count: '980 jeux', image: '🗺️', color: 'from-amber-500/20 to-yellow-600/20' },
  { name: 'RPG', count: '720 jeux', image: '⚔️', color: 'from-purple-500/20 to-violet-600/20' },
  { name: 'Stratégie', count: '560 jeux', image: '♟️', color: 'from-blue-500/20 to-indigo-600/20' },
  { name: 'Simulation', count: '430 jeux', image: '🏗️', color: 'from-emerald-500/20 to-teal-600/20' },
  { name: 'Horreur', count: '320 jeux', image: '👻', color: 'from-slate-500/20 to-gray-600/20' },
];

export default function Decouvrir() {
  return (
    <section className="py-12 bg-steam-900">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white font-gaming" style={{ fontFamily: "'Orbitron', sans-serif" }}>DÉCOUVRIR</h2>
            <p className="text-xs text-gris-400 mt-1">Explorez par catégorie</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {categories.map((cat) => (
            <div key={cat.name} className="group relative rounded-lg overflow-hidden border border-white/5 hover:border-steam-400/30 transition-all duration-300 cursor-pointer">
              <div className={`aspect-[3/2] bg-gradient-to-br ${cat.color} flex flex-col items-center justify-center relative`}>
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px]" />
                <div className="text-4xl mb-2 transform group-hover:scale-110 transition-transform duration-300">{cat.image}</div>
                <h3 className="text-sm font-bold text-white">{cat.name}</h3>
                <p className="text-[10px] text-gris-400">{cat.count}</p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>

        {/* Tags communautaires */}
        <div className="mt-8 p-5 rounded-lg bg-steam-800/50 border border-white/5">
          <div className="flex items-center gap-2 mb-4">
            <Tag className="w-4 h-4 text-steam-300" />
            <h3 className="text-sm font-semibold text-white">Tags populaires</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Monde ouvert', 'Multijoueur', 'Co-op', 'Solo', 'FPS', 'PvP', 'Difficile', 'Détente', 'Narratif', 'Bande-son', 'Graphismes', 'Early Access', 'VR', 'Mods'].map((tag) => (
              <span key={tag} className="px-3 py-1.5 rounded bg-steam-700/50 text-gris-300 text-[11px] hover:bg-steam-600/50 hover:text-white transition-colors cursor-pointer">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
