import { Flame, Pizza, UtensilsCrossed } from 'lucide-react';

const specialities = [
  {
    icon: Pizza,
    title: 'Pizza au Four à Bois',
    desc: 'Notre pizza est cuite dans un véritable four à bois importé de Naples. Pâte levée 72 heures, tomate San Marzano DOP et mozzarella fior di latte. Le résultat est une pizza légère, croustillante au goût inoubliable.',
    features: ['Levée 72 heures', 'Four à bois napolitain', 'Tomate San Marzano DOP', 'Mozzarella fraîche du jour'],
    emoji: '🍕',
    accent: 'from-rosso-500 to-rosso-700',
  },
  {
    icon: UtensilsCrossed,
    title: 'Pâte Fraîche Faite Maison',
    desc: 'Chaque jour, notre chef prépare la pâte fraîche à la main : gnocchi, fettuccine, ravioli et bien plus. Nous utilisons uniquement de la semoule de blé dur italienne et des œufs frais de notre fournisseur local.',
    features: ['Pâte préparée chaque jour', 'Semoule italienne importée', 'Farces de saison', 'Formats classiques et créatifs'],
    emoji: '🍝',
    accent: 'from-oro-400 to-amber-600',
  },
  {
    icon: Flame,
    title: 'Spécialités de la Mer',
    desc: 'Fruits de mer frais sélectionnés chaque matin au marché de Casablanca. Spaghetti aux palourdes, risotto aux fruits de mer, bar au four — la mer italienne dans chaque bouchée.',
    features: ['Poisson frais du jour', 'Recettes de la côte', 'Palourdes et fruits de mer', 'Préparation minute'],
    emoji: '🦐',
    accent: 'from-verde-500 to-verde-700',
  },
];

export default function Specialita() {
  return (
    <section id="specialita" className="relative py-24 md:py-32 bg-marrone-800">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-oro-400/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-oro-400/10 border border-oro-400/30 text-oro-400 mb-4">
            Nos Spécialités
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span className="text-crema-100">Nos </span>
            <span className="text-rosso-500">Spécialités</span>
          </h2>
          <p className="text-crema-200/50 max-w-2xl mx-auto text-lg">
            Les trois piliers de notre cuisine, préparés avec passion et des ingrédients authentiques.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specialities.map((spec) => (
            <div key={spec.title} className="group relative rounded-3xl overflow-hidden bg-white/[0.03] border border-white/[0.06] hover:border-oro-400/20 transition-all duration-500 hover:-translate-y-2">
              {/* Top emoji area */}
              <div className={`bg-gradient-to-br ${spec.accent} p-8 text-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:30px_30px]" />
                <div className="text-7xl relative z-10 group-hover:scale-110 transition-transform duration-300">{spec.emoji}</div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <spec.icon className="w-5 h-5 text-oro-400" />
                  <h3 className="text-xl font-bold text-crema-100">{spec.title}</h3>
                </div>
                <p className="text-sm text-crema-200/50 leading-relaxed mb-4">{spec.desc}</p>
                <ul className="space-y-2">
                  {spec.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-oro-400" />
                      <span className="text-sm text-crema-200/60">{f}</span>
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
