import { useState } from 'react';
import { Star, ShoppingCart, Heart } from 'lucide-react';

const jeuxPopulaires = [
  { title: 'CyberNova', genre: 'Action · RPG', note: 4.9, prix: '299 DH', promo: '-40%', image: '🎮', color: 'from-cyan-500/20 to-blue-600/20', tag: 'Meilleure vente' },
  { title: 'Dark Realms', genre: 'Aventure · Horreur', note: 4.7, prix: '249 DH', promo: '-30%', image: '🗡️', color: 'from-purple-500/20 to-pink-600/20', tag: 'Nouveau' },
  { title: 'Skyward', genre: 'Aventure · Monde ouvert', note: 4.8, prix: '349 DH', promo: null, image: '🏔️', color: 'from-emerald-500/20 to-teal-600/20', tag: null },
  { title: 'Neon Streets', genre: 'Course · Arcade', note: 4.5, prix: '199 DH', promo: '-50%', image: '🏎️', color: 'from-orange-500/20 to-red-600/20', tag: 'Promo' },
  { title: 'Warfront', genre: 'FPS · Stratégie', note: 4.6, prix: '279 DH', promo: '-25%', image: '🔫', color: 'from-red-500/20 to-orange-600/20', tag: 'Populaire' },
  { title: 'Star Voyager', genre: 'Exploration · Sci-Fi', note: 4.4, prix: '329 DH', promo: null, image: '🚀', color: 'from-indigo-500/20 to-blue-700/20', tag: null },
  { title: 'Farming Valley', genre: 'Simulation · Détente', note: 4.3, prix: '149 DH', promo: '-60%', image: '🌾', color: 'from-green-500/20 to-lime-600/20', tag: '-60%' },
  { title: 'Echoes of Time', genre: 'RPG · Narratif', note: 4.8, prix: '269 DH', promo: null, image: '⏳', color: 'from-amber-500/20 to-yellow-600/20', tag: 'Note 4.8' },
];

const filtres = ['Tous', 'Action', 'Aventure', 'RPG', 'FPS', 'Simulation'];

export default function JeuxPopulaires() {
  const [filtre, setFiltre] = useState('Tous');

  const filtered = filtre === 'Tous' ? jeuxPopulaires : jeuxPopulaires.filter(j => j.genre.includes(filtre));

  return (
    <section className="py-12 bg-steam-900">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white font-gaming" style={{ fontFamily: "'Orbitron', sans-serif" }}>POPULAIRES</h2>
            <p className="text-xs text-gris-400 mt-1">Les jeux les plus joués en ce moment</p>
          </div>
          <a href="#" className="text-xs text-steam-300 hover:text-steam-200 transition-colors">Voir tout →</a>
        </div>

        {/* Filtres */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          {filtres.map((f) => (
            <button
              key={f}
              onClick={() => setFiltre(f)}
              className={`px-4 py-1.5 rounded text-xs font-medium transition-all whitespace-nowrap ${
                filtre === f
                  ? 'bg-steam-400 text-white shadow-sm shadow-steam-400/20'
                  : 'bg-steam-700/50 text-gris-300 hover:bg-steam-600/50 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grille */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((jeu) => (
            <div key={jeu.title} className="group bg-steam-800/50 rounded-lg overflow-hidden border border-white/5 hover:border-steam-400/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 cursor-pointer">
              {/* Image */}
              <div className={`aspect-video bg-gradient-to-br ${jeu.color} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px]" />
                <div className="text-5xl md:text-6xl transform group-hover:scale-110 transition-transform duration-300 relative z-10">{jeu.image}</div>
                {jeu.promo && (
                  <div className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded bg-gradient-to-r from-vert-500 to-vert-400 text-white text-[10px] font-bold">
                    {jeu.promo}
                  </div>
                )}
                {jeu.tag && !jeu.promo && (
                  <div className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded bg-steam-400/80 text-white text-[10px] font-semibold">
                    {jeu.tag}
                  </div>
                )}
                <button className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-steam-400/50">
                  <Heart className="w-3.5 h-3.5 text-white" />
                </button>
              </div>

              {/* Info */}
              <div className="p-3">
                <h3 className="text-sm font-semibold text-white group-hover:text-steam-300 transition-colors truncate">{jeu.title}</h3>
                <p className="text-[10px] text-gris-400 mt-0.5">{jeu.genre}</p>
                <div className="flex items-center gap-1 mt-1.5">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-[10px] text-gris-300">{jeu.note}</span>
                </div>
                <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/5">
                  <span className="text-sm font-bold text-white">{jeu.prix}</span>
                  <button className="w-7 h-7 rounded bg-steam-600/50 hover:bg-steam-500 flex items-center justify-center transition-colors">
                    <ShoppingCart className="w-3.5 h-3.5 text-gris-200" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
