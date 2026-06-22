import { Camera } from 'lucide-react';

const galleryItems = [
  { emoji: '🏛️', title: 'Façade de l\'Hôtel', desc: 'Entrée majestueuse illuminée' },
  { emoji: '🛋️', title: 'Hall d\'Accueil', desc: 'Lobby luxueux' },
  { emoji: '🛏️', title: 'Suite Présidentielle', desc: 'Confort absolu' },
  { emoji: '🍽️', title: 'Salle du Restaurant', desc: 'Ambiance raffinée' },
  { emoji: '🏊', title: 'Piscine Chauffée', desc: 'Détente et bien-être' },
  { emoji: '💆', title: 'Spa & Hammam', desc: 'Relaxation totale' },
  { emoji: '🏋️', title: 'Salle de Fitness', desc: 'Équipement moderne' },
  { emoji: '🌙', title: 'Terrasse de Nuit', desc: 'Vue panoramique' },
  { emoji: '🕌', title: 'Oujda de Nuit', desc: 'Vue depuis l\'hôtel' },
];

export default function Gallery() {
  return (
    <section id="galerie" className="relative py-24 md:py-32 bg-bleu-nuit-800">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-or-400/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-or-400/10 border border-or-400/30 text-or-400 mb-4">
            <Camera className="w-4 h-4" />
            Galerie Photos
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span className="text-blanc">Découvrez </span>
            <span className="text-or">Notre Hôtel</span>
          </h2>
          <p className="text-beige-200/50 max-w-2xl mx-auto text-lg">
            Un aperçu en images de l'élégance et du confort de l'Hôtel Afriquia.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {galleryItems.map((item, i) => (
            <div key={item.title} className="group relative rounded-2xl overflow-hidden border border-white/5 hover:border-or-400/30 transition-all duration-500 cursor-pointer">
              <div className={`aspect-square bg-gradient-to-br flex items-center justify-center transition-all duration-500 group-hover:scale-105 ${
                i % 3 === 0 ? 'from-bleu-nuit-700/40 to-bleu-nuit-900' : i % 3 === 1 ? 'from-or-400/8 to-bleu-nuit-900' : 'from-bleu-nuit-600/30 to-bleu-nuit-900'
              }`}>
                <div className="text-center">
                  <div className="text-6xl md:text-7xl mb-3 transform group-hover:scale-110 transition-transform duration-300">{item.emoji}</div>
                  <div className="text-sm font-semibold text-blanc/80 group-hover:text-or-400 transition-colors">{item.title}</div>
                  <div className="text-xs text-beige-200/40 mt-1">{item.desc}</div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-bleu-nuit-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-4">
                  <p className="text-white font-bold">{item.title}</p>
                  <p className="text-beige-200/60 text-sm">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
