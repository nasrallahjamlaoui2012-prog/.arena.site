import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Marie Dupont',
    role: 'CTO, TechVision',
    avatar: 'MD',
    content: 'NovaMind a transformé notre façon de développer. Nos délais de livraison ont été réduits de 60% grâce à l\'assistance IA. Un outil indispensable pour toute équipe tech.',
    rating: 5,
  },
  {
    name: 'Jean-Pierre Martin',
    role: 'Directeur Marketing, GrowthLab',
    avatar: 'JM',
    content: 'La génération de contenu est bluffante. Nous produisons 10x plus de contenu marketing avec une qualité constante. Le ROI est impressionnant.',
    rating: 5,
  },
  {
    name: 'Sophie Laurent',
    role: 'Data Scientist, DataFlow',
    avatar: 'SL',
    content: 'L\'analyse prédictive de NovaMind nous a permis d\'anticiper les tendances du marché avec une précision de 94%. Nos décisions sont maintenant basées sur des insights concrets.',
    rating: 5,
  },
  {
    name: 'Thomas Bernard',
    role: 'CEO, StartupForge',
    avatar: 'TB',
    content: 'L\'API est incroyablement bien documentée et performante. L\'intégration dans notre produit a pris seulement 2 jours. Le support technique est exceptionnel.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-amber-500/10 border border-amber-500/30 text-amber-300 mb-4">
            Témoignages
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Ils Nous Font</span>{' '}
            <span className="text-gradient">Confiance</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Découvrez ce que nos clients pensent de NovaMind AI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="group relative p-8 rounded-3xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-violet-500/20 transition-all duration-500"
            >
              <Quote className="w-8 h-8 text-violet-500/20 mb-4" />

              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{testimonial.name}</div>
                  <div className="text-xs text-gray-400">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
