import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTA() {
  return (
    <section id="cta" className="relative py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        <div className="relative rounded-3xl overflow-hidden p-10 md:p-16 text-center">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-blue-600/10 to-indigo-600/20" />
          <div className="absolute inset-0 bg-gray-950/60" />
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/30 mb-6">
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span className="text-sm text-violet-300">Prêt à commencer ?</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              <span className="text-white">Rejoignez la</span>
              <br />
              <span className="text-gradient">Révolution IA</span>
            </h2>

            <p className="text-gray-400 text-lg max-w-xl mx-auto mb-8">
              Plus de 50 000 professionnels utilisent déjà NovaMind pour transformer leur travail. Commencez gratuitement aujourd'hui.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="group flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold text-lg hover:shadow-2xl hover:shadow-violet-500/30 transition-all duration-300 hover:-translate-y-1">
                Créer un Compte Gratuit
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="flex items-center gap-2 px-8 py-4 rounded-2xl border border-white/10 bg-white/5 text-white font-semibold hover:bg-white/10 transition-all duration-300 hover:-translate-y-1">
                Voir la Démo
              </button>
            </div>

            <p className="text-sm text-gray-500 mt-6">
              Gratuit pour toujours • Pas de carte bancaire requise
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
