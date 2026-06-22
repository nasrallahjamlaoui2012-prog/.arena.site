import { Heart, Coffee, Users, Music, Book, Sun } from 'lucide-react';

export default function Cafe() {
  return (
    <section id="cafe" className="relative py-24 md:py-32 bg-cafe-800 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cafe-400/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Visuel */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden border border-cafe-400/20 shadow-2xl">
              <div className="aspect-[4/5] bg-gradient-to-br from-cafe-700 to-cafe-900 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(166,124,79,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(166,124,79,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />
                <div className="text-center z-10">
                  <div className="text-8xl mb-4">☕</div>
                  <div className="text-3xl text-cafe-300 mb-2 font-script">Café Saïd</div>
                  <div className="text-lg text-cafe-200/50">Tamaris</div>
                  <div className="mt-6 flex items-center justify-center gap-3">
                    <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-cafe-400" />
                    <div className="w-3 h-3 rounded-full bg-cafe-400" />
                    <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-cafe-400" />
                  </div>
                </div>
              </div>
              <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-cafe-400/40 rounded-tl-3xl" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-cafe-400/40 rounded-br-3xl" />
            </div>
            {/* Badge flottant */}
            <div className="absolute -bottom-6 -left-6 p-5 rounded-2xl bg-cafe-900 border border-cafe-400/20 shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cafe-400 to-cafe-600 flex items-center justify-center text-xl">☕</div>
                <div>
                  <div className="text-sm font-bold text-cafe-300">Depuis 2010</div>
                  <div className="text-xs text-cafe-200/40">Une tradition de qualité</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contenu */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-cafe-400/10 border border-cafe-400/30 text-cafe-300 mb-6">
              <Coffee className="w-4 h-4" />
              Notre Histoire
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              <span className="text-creme-100">Un Café</span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cafe-300 to-cafe-200">Authentique</span>
              <br />
              <span className="text-creme-100">à Tamaris</span>
            </h2>
            <p className="text-cafe-200/60 text-lg leading-relaxed mb-6">
              <strong className="text-cafe-300">Le Café Saïd</strong> est bien plus qu'un simple café — 
              c'est un lieu de vie, de partage et de convivialité. Depuis notre ouverture, nous 
              nous engageons à offrir à nos clients une expérience unique autour des meilleurs 
              cafés et pâtisseries.
            </p>
            <p className="text-cafe-200/50 leading-relaxed mb-8">
              Situé au cœur de Tamaris, notre établissement bénéficie d'un cadre paisible et 
              verdoyant. Que ce soit pour un petit-déjeuner matinal, une pause café dans 
              l'après-midi ou un moment de détente entre amis, le Café Saïd vous accueille 
              dans une ambiance chaleureuse et authentique.
            </p>

            {/* Valeurs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
              {[
                { icon: Heart, label: 'Fait avec Amour' },
                { icon: Users, label: 'Ambiance Familiale' },
                { icon: Music, label: 'Musique Live' },
                { icon: Book, label: 'Coin Lecture' },
                { icon: Sun, label: 'Terrasse Ensoleillée' },
                { icon: Coffee, label: 'Café Artisanal' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cafe-400/20 to-cafe-600/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-4 h-4 text-cafe-400" />
                  </div>
                  <span className="text-xs text-cafe-200/80 font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
