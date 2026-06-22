import { Waves, UtensilsCrossed, Dumbbell, Car, Briefcase, Sparkles } from 'lucide-react';

const services = [
  {
    icon: Waves,
    title: 'Spa & Bien-être',
    desc: 'Détendez-vous dans notre spa de luxe avec hammam, sauna, jacuzzi et massages traditionnels et modernes.',
    features: ['Hammam traditionnel', 'Massages & soins', 'Sauna & jacuzzi', 'Espace détente'],
    emoji: '💆',
    color: 'from-teal-500 to-emerald-600',
  },
  {
    icon: Dumbbell,
    title: 'Piscine & Fitness',
    desc: 'Piscine chauffée extérieure et salle de sport entièrement équipée pour tous vos besoins fitness.',
    features: ['Piscine chauffée', 'Salle de fitness', 'Cours collectifs', 'Terrasse solarium'],
    emoji: '🏊',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    icon: UtensilsCrossed,
    title: 'Restaurant & Bar',
    desc: 'Cuisine gastronomique française et marocaine, avec une carte des vins sélectionnés par notre sommelier.',
    features: ['Cuisine gastronomique', 'Carte des vins', 'Terrasse panoramique', 'Room service 24h/24'],
    emoji: '🍽️',
    color: 'from-or-400 to-amber-600',
  },
  {
    icon: Briefcase,
    title: 'Affaires & Séminaires',
    desc: '4 salles de conférence modulables équipées de technologies dernier cri pour vos événements professionnels.',
    features: ['4 salles modulables', 'Équipement audiovisuel', 'Catering inclus', 'Jusqu\'à 200 personnes'],
    emoji: '💼',
    color: 'from-indigo-500 to-indigo-700',
  },
  {
    icon: Car,
    title: 'Services Pratiques',
    desc: 'Parking sécurisé gratuit, navette aéroport, conciergerie et service de blanchisserie.',
    features: ['Parking gratuit', 'Navette aéroport', 'Conciergerie 24h/24', 'Blanchisserie'],
    emoji: '🚗',
    color: 'from-slate-500 to-slate-700',
  },
  {
    icon: Sparkles,
    title: 'Forfaits & Offres Spéciales',
    desc: 'Découvrez nos forfaits exclusifs : week-end romantique, escapade familiale, séjour bien-être.',
    features: ['Week-end romantique', 'Séjour familial', 'Forfait bien-être', 'Tarifs entreprises'],
    emoji: '✨',
    color: 'from-pink-500 to-rose-600',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-24 md:py-32 bg-bleu-nuit-800">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-or-400/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* En-tête */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-or-400/10 border border-or-400/30 text-or-400 mb-4">
            <Sparkles className="w-4 h-4" />
            Services & Équipements
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span className="text-blanc">Des Services </span>
            <span className="text-or">d'Exception</span>
          </h2>
          <p className="text-beige-200/50 max-w-2xl mx-auto text-lg">
            Tout le confort et les prestations d'un grand hôtel pour rendre votre séjour inoubliable.
          </p>
        </div>

        {/* Grille */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.title} className="group relative rounded-3xl overflow-hidden bg-white/[0.03] border border-white/[0.06] hover:border-or-400/20 transition-all duration-500 hover:-translate-y-2">
              {/* Haut avec emoji */}
              <div className={`bg-gradient-to-br ${service.color} p-8 text-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:30px_30px]" />
                <div className="text-6xl relative z-10 group-hover:scale-110 transition-transform duration-300">{service.emoji}</div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <service.icon className="w-5 h-5 text-or-400" />
                  <h3 className="text-xl font-bold text-blanc">{service.title}</h3>
                </div>
                <p className="text-sm text-beige-200/50 leading-relaxed mb-4">{service.desc}</p>
                <ul className="space-y-2">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-or-400" />
                      <span className="text-sm text-beige-200/60">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
