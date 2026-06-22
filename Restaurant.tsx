import { Check, Sparkles } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '0',
    period: '/mois',
    description: 'Parfait pour découvrir l\'IA',
    features: [
      '1 000 requêtes/mois',
      'Accès API de base',
      'Support communautaire',
      '3 modèles disponibles',
      'Documentation complète',
    ],
    cta: 'Commencer Gratuitement',
    popular: false,
  },
  {
    name: 'Pro',
    price: '49',
    period: '/mois',
    description: 'Pour les professionnels exigeants',
    features: [
      '50 000 requêtes/mois',
      'Accès API complet',
      'Support prioritaire 24/7',
      'Tous les modèles IA',
      'Fine-tuning personnalisé',
      'Analytics avancés',
      'Intégrations premium',
    ],
    cta: 'Essai Gratuit 14 Jours',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: '199',
    period: '/mois',
    description: 'Solutions sur mesure',
    features: [
      'Requêtes illimitées',
      'Infrastructure dédiée',
      'Manager de compte dédié',
      'SLA garanti 99.99%',
      'Modèles personnalisés',
      'On-premise disponible',
      'Formation équipe incluse',
      'Audit de sécurité',
    ],
    cta: 'Contacter les Ventes',
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-blue-950/10 to-gray-950" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 mb-4">
            Tarifs
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Des Plans pour</span>{' '}
            <span className="text-gradient">Chaque Besoin</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Commencez gratuitement et évoluez selon vos besoins. Sans engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative group rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 ${
                plan.popular
                  ? 'bg-gradient-to-b from-violet-600/20 to-blue-600/10 border-2 border-violet-500/40 shadow-2xl shadow-violet-500/10'
                  : 'bg-white/[0.03] border border-white/[0.06] hover:border-white/10'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 text-sm font-semibold text-white flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Le plus populaire
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-sm text-gray-400">{plan.description}</p>
              </div>

              <div className="mb-8">
                <span className="text-5xl font-black text-white">{plan.price}€</span>
                <span className="text-gray-400">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white hover:shadow-lg hover:shadow-violet-500/30'
                    : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
