import { Sparkles } from 'lucide-react';

const recommandations = [
  { title: 'Pixel Quest', genre: 'Indépendant · Platformer', prix: '79 DH', note: 4.6, image: '🕹️', color: 'from-pink-500/20 to-purple-600/20' },
  { title: 'Ocean Depths', genre: 'Aventure · Exploration', prix: '169 DH', note: 4.7, image: '🐠', color: 'from-blue-500/20 to-cyan-600/20' },
  { title: 'Kingdom Forge', genre: 'Stratégie · City-Builder', prix: '189 DH', note: 4.5, image: '🏰', color: 'from-amber-500/20 to-yellow-600/20' },
  { title: 'Shadow Protocol', genre: 'Action · Stealth', prix: '219 DH', note: 4.8, image: '🥷', color: 'from-gray-500/20 to-slate-600/20' },
  { title: 'Rhythm Gods', genre: 'Musique · Rythme', prix: '129 DH', note: 4.4, image: '🎵', color: 'from-violet-500/20 to-fuchsia-600/20' },
  { title: 'Desert Storm', genre: 'Simulation · Survie', prix: '159 DH', note: 4.3, image: '🌵', color: 'from-orange-500/20 to-red-600/20' },
];

export default function Recommendations() {
  return (
    <section className="py-12 bg-steam-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-steam-300" />
            <div>
              <h2 className="text-xl font-bold text-white font-gaming" style={{ fontFamily: "'Orbitron', sans-serif" }}>RECOMMANDÉS</h2>
              <p className="text-xs text-gris-400 mt-1">Basé sur vos jeux récents</p>
            </div>
          </div>
          <a href="#" className="text-xs text-steam-300 hover:text-steam-200 transition-colors">Voir tout →</a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {recommandations.map((jeu) => (
            <div key={jeu.title} className="group bg-steam-900/50 rounded-lg overflow-hidden border border-white/5 hover:border-steam-400/20 transition-all duration-300 hover:-translate-y-1 cursor-pointer">
              <div className={`aspect-square bg-gradient-to-br ${jeu.color} flex items-center justify-center relative overflow-hidden`}>
                <div className="text-4xl md:text-5xl transform group-hover:scale-110 transition-transform duration-300">{jeu.image}</div>
              </div>
              <div className="p-2.5">
                <h3 className="text-xs font-semibold text-white group-hover:text-steam-300 transition-colors truncate">{jeu.title}</h3>
                <p className="text-[9px] text-gris-400 mt-0.5">{jeu.genre}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs font-bold text-white">{jeu.prix}</span>
                  <span className="text-[9px] text-gris-400">★ {jeu.note}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
