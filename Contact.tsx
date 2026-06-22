import { useState } from 'react';
import { Bed, Users, Check, ArrowRight } from 'lucide-react';

const rooms = [
  {
    id: 1,
    name: 'Chambre Standard',
    price: '450',
    promoPrice: '380',
    desc: 'Chambre confortable et fonctionnelle, idéale pour les voyageurs d\'affaires ou les courts séjours.',
    capacity: '1-2 personnes',
    size: '22 m²',
    bed: 'Lit double',
    features: ['Salle de bain privative', 'Climatisation réversible', 'TV écran plat satellite', 'Wi-Fi haut débit', 'Minibar', 'Coffre-fort'],
    emoji: '🛏️',
    badge: null,
  },
  {
    id: 2,
    name: 'Chambre Supérieure',
    price: '650',
    promoPrice: '550',
    desc: 'Chambre spacieuse avec vue sur la ville, pour un confort optimal et une ambiance relaxante.',
    capacity: '2 personnes',
    size: '30 m²',
    bed: 'Lit king-size',
    features: ['Salle de bain avec baignoire', 'Balcon privé', 'Machine à café Nespresso', 'Peignoir & chaussons', 'Petit-déjeuner buffet inclus', 'Accès piscine'],
    emoji: '🛋️',
    badge: 'Meilleur rapport qualité-prix',
  },
  {
    id: 3,
    name: 'Suite Junior',
    price: '950',
    promoPrice: '800',
    desc: 'Suite élégante avec coin salon séparé, parfaite pour les couples ou un séjour premium.',
    capacity: '2 personnes',
    size: '45 m²',
    bed: 'Lit king-size + canapé-lit',
    features: ['Salon séparé', 'Grande salle de bain luxueuse', 'Terrasse privée', 'Petit-déjeuner buffet inclus', 'Accès prioritaire spa & piscine', 'Service en chambre 24h/24'],
    emoji: '💎',
    badge: 'Coup de cœur',
  },
  {
    id: 4,
    name: 'Suite Familiale',
    price: '1 200',
    promoPrice: null,
    desc: 'Suite spacieuse pour toute la famille, avec deux chambres séparées et un salon commun.',
    capacity: '4-5 personnes',
    size: '65 m²',
    bed: '2 chambres + salon',
    features: ['2 chambres séparées', 'Grand salon', 'Cuisine équipée', '2 salles de bain', 'Terrasse & jardin privés', 'Petit-déjeuner familial inclus'],
    emoji: '👨‍👩‍👧‍👦',
    badge: null,
  },
  {
    id: 5,
    name: 'Suite Présidentielle',
    price: '2 500',
    promoPrice: null,
    desc: 'Notre suite la plus prestigieuse, avec vue panoramique sur Oujda et prestations VIP exclusives.',
    capacity: '2 personnes',
    size: '90 m²',
    bed: 'Lit king-size extra-large',
    features: ['Salon & salle à manger', 'Salle de bain avec jacuzzi', 'Terrasse panoramique', 'Conciergerie privée', 'Transfert aéroport inclus', 'Champagne & fruits de bienvenue'],
    emoji: '👑',
    badge: 'Prestige',
  },
];

export default function Chambres() {
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null);

  return (
    <section id="chambres" className="relative py-24 md:py-32 bg-bleu-nuit-900">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-or-400/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* En-tête */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-or-400/10 border border-or-400/30 text-or-400 mb-4">
            <Bed className="w-4 h-4" />
            Nos Chambres & Suites
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span className="text-blanc">Un Confort </span>
            <span className="text-or">Exceptionnel</span>
          </h2>
          <p className="text-beige-200/50 max-w-2xl mx-auto text-lg">
            Des chambres élégantes et des suites prestigieuses conçues pour répondre à toutes vos attentes.
          </p>
          {/* Barre de recherche rapide */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8 p-4 rounded-2xl bg-white/5 border border-white/10 max-w-2xl mx-auto">
            <div className="flex items-center gap-2 text-beige-200/40 text-sm">
              <Users className="w-4 h-4" />
              <select className="bg-transparent text-blanc border-none outline-none text-sm">
                <option>1 personne</option>
                <option>2 personnes</option>
                <option>3 personnes</option>
                <option>4 personnes</option>
                <option>5+ personnes</option>
              </select>
            </div>
            <div className="w-px h-6 bg-white/10 hidden sm:block" />
            <div className="text-beige-200/40 text-sm">Du</div>
            <input type="date" className="bg-bleu-nuit-800 text-blanc px-3 py-1.5 rounded-lg border border-white/10 text-sm" />
            <div className="text-beige-200/40 text-sm">Au</div>
            <input type="date" className="bg-bleu-nuit-800 text-blanc px-3 py-1.5 rounded-lg border border-white/10 text-sm" />
            <button className="px-5 py-2 rounded-xl bg-gradient-to-r from-or-400 to-or-500 text-bleu-nuit-900 font-bold text-sm hover:shadow-lg hover:shadow-or-400/20 transition-all">
              Voir disponibilités
            </button>
          </div>
        </div>

        {/* Grille des chambres */}
        <div className="space-y-8">
          {rooms.map((room) => (
            <div
              key={room.id}
              className={`group relative rounded-3xl overflow-hidden transition-all duration-500 ${
                room.badge === 'Coup de cœur' || room.badge === 'Prestige'
                  ? 'bg-gradient-to-br from-or-400/8 to-bleu-nuit-900 border-2 border-or-400/25 shadow-xl shadow-or-400/10'
                  : 'bg-white/[0.03] border border-white/[0.06] hover:border-or-400/20'
              } ${selectedRoom === room.id ? 'ring-2 ring-or-400/50' : ''}`}
              onClick={() => setSelectedRoom(selectedRoom === room.id ? null : room.id)}
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                {/* Image / Visuel */}
                <div className="lg:col-span-1 h-64 lg:h-auto bg-gradient-to-br from-bleu-nuit-700 to-bleu-nuit-900 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(200,168,78,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(200,168,78,0.04)_1px,transparent_1px)] bg-[size:30px_30px]" />
                  <span className="text-7xl relative z-10 group-hover:scale-110 transition-transform duration-500">{room.emoji}</span>
                  {room.badge && (
                    <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-gradient-to-r from-or-400 to-or-500 text-bleu-nuit-900 text-xs font-bold shadow-lg">
                      {room.badge}
                    </div>
                  )}
                </div>

                {/* Contenu */}
                <div className="lg:col-span-2 p-6 lg:p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl lg:text-2xl font-bold text-blanc group-hover:text-or-400 transition-colors">{room.name}</h3>
                      <div className="flex items-center gap-4 mt-1 text-xs text-beige-200/40">
                        <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {room.capacity}</span>
                        <span className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" /> {room.size}</span>
                        <span>{room.bed}</span>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      {room.promoPrice ? (
                        <div>
                          <span className="text-sm text-beige-200/30 line-through">{room.price} DH</span>
                          <br />
                          <span className="text-3xl font-black text-or">{room.promoPrice} DH</span>
                          <span className="text-xs text-beige-200/40 block">/ nuit • Promo</span>
                        </div>
                      ) : (
                        <div>
                          <span className="text-3xl font-black text-or">{room.price} DH</span>
                          <span className="text-xs text-beige-200/40 block">/ nuit</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-beige-200/50 mb-4">{room.desc}</p>

                  {/* Équipements */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-6">
                    {room.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-or-400 flex-shrink-0" />
                        <span className="text-xs text-beige-200/60">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-or-400 to-or-500 text-bleu-nuit-900 font-bold text-sm hover:shadow-lg hover:shadow-or-400/20 transition-all duration-300 hover:-translate-y-0.5">
                      Réserver Cette Chambre
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button className="text-sm text-beige-200/40 hover:text-or-400 transition-colors">
                      + Détails et photos
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
