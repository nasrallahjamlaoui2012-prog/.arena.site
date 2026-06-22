import { Wine, Award, Heart, Leaf } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-marrone-800 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-oro-400/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Visual */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden border border-oro-400/20 shadow-2xl">
              <div className="aspect-[4/5] bg-gradient-to-br from-marrone-700 to-marrone-900 flex items-center justify-center relative overflow-hidden">
                {/* Decorative pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(212,168,67,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(212,168,67,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />

                <div className="text-center z-10">
                  <div className="text-8xl mb-4">👨‍🍳</div>
                  <div className="text-3xl text-oro-400 mb-2" style={{ fontFamily: "'Dancing Script', cursive" }}>
                    Notre Tradition
                  </div>
                  <div className="text-lg text-crema-200/60">Napoli → Casablanca</div>
                  <div className="mt-6 flex items-center justify-center gap-3">
                    <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-verde-500" />
                    <div className="w-3 h-3 rounded-full bg-bianco/60" />
                    <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-rosso-500" />
                  </div>
                </div>
              </div>

              {/* Decorative corner */}
              <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-oro-400/40 rounded-tl-3xl" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-oro-400/40 rounded-br-3xl" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 p-5 rounded-2xl bg-marrone-900 border border-oro-400/20 shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-verde-500 to-verde-600 flex items-center justify-center text-2xl">
                  🇮🇹
                </div>
                <div>
                  <div className="text-sm font-bold text-oro-400">Authentique Italien</div>
                  <div className="text-xs text-crema-200/50">Recette traditionnelle</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-oro-400/10 border border-oro-400/30 text-oro-400 mb-6">
              Qui Sommes-Nous
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              <span className="text-crema-100">Une Tradition</span>
              <br />
              <span className="text-rosso-500">Naples</span>{' '}
              <span className="text-oro-400">Chez Vous</span>
            </h2>
            <p className="text-crema-200/60 text-lg leading-relaxed mb-6">
              <strong className="text-oro-400">Cucina Napoli</strong> est né du rêve d'apporter les vraies saveurs de Naples au cœur de Casablanca. Notre chef, originaire de Naples, a apporté avec lui les recettes de famille transmises de génération en génération.
            </p>
            <p className="text-crema-200/50 leading-relaxed mb-8">
              Chaque jour, nous préparons la pasta fraîche à la main, la pizza cuit dans notre four à bois importé d'Italie, et nous utilisons uniquement des ingrédients de première qualité : San Marzano DOP, mozzarella di bufala campana, huile d'olive extra vierge toscane et le basilic frais de notre jardin.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: Heart, label: 'Fait avec Amour', color: 'from-rosso-500/20 to-rosso-600/20' },
                { icon: Award, label: 'Chef Napolitain', color: 'from-oro-400/20 to-oro-500/20' },
                { icon: Leaf, label: 'Ingrédients Frais', color: 'from-verde-500/20 to-verde-600/20' },
                { icon: Wine, label: 'Vins Italiens', color: 'from-rosso-700/20 to-rosso-500/20' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0`}>
                    <item.icon className="w-5 h-5 text-oro-400" />
                  </div>
                  <span className="text-sm text-crema-200/80 font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
