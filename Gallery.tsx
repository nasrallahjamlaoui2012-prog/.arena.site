import { Brain, Code, Image, MessageSquare, BarChart3, Shield, Zap, Globe } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'Machine Learning Avancé',
    description: 'Algorithmes d\'apprentissage profond qui s\'adaptent et s\'améliorent continuellement avec vos données.',
    gradient: 'from-violet-600 to-purple-600',
  },
  {
    icon: Code,
    title: 'Génération de Code',
    description: 'Créez du code propre et efficace dans plus de 50 langages de programmation en quelques secondes.',
    gradient: 'from-blue-600 to-cyan-600',
  },
  {
    icon: Image,
    title: 'Création Visuelle',
    description: 'Générez des images, illustrations et designs époustouflants à partir de simples descriptions textuelles.',
    gradient: 'from-pink-600 to-rose-600',
  },
  {
    icon: MessageSquare,
    title: 'NLP & Conversation',
    description: 'Compréhension naturelle du langage pour des interactions fluides et des analyses sémantiques profondes.',
    gradient: 'from-amber-600 to-orange-600',
  },
  {
    icon: BarChart3,
    title: 'Analyse Prédictive',
    description: 'Prédisez les tendances futures avec une précision inégalée grâce à l\'analyse de données avancée.',
    gradient: 'from-emerald-600 to-green-600',
  },
  {
    icon: Shield,
    title: 'Sécurité & Confidentialité',
    description: 'Vos données sont protégées par un chiffrement de bout en bout et des protocoles de sécurité renforcés.',
    gradient: 'from-sky-600 to-indigo-600',
  },
  {
    icon: Zap,
    title: 'Ultra Rapide',
    description: 'Inférence en temps réel avec une latence inférieure à 100ms pour des réponses instantanées.',
    gradient: 'from-yellow-600 to-amber-600',
  },
  {
    icon: Globe,
    title: 'Multilingue',
    description: 'Support de plus de 100 langues avec une qualité de traduction et de génération native.',
    gradient: 'from-red-600 to-pink-600',
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-violet-500/10 border border-violet-500/30 text-violet-300 mb-4">
            Fonctionnalités
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Puissance</span>{' '}
            <span className="text-white">Sans Limites</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Découvrez une suite complète d'outils IA conçus pour révolutionner votre façon de travailler.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-white/10 transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Glow effect on hover */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:shadow-lg transition-shadow duration-300`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
