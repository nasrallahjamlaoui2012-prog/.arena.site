import { Building2, Award, Shield, Clock, Users, Trophy } from 'lucide-react';

export default function Hotel() {
  return (
    <section id="hotel" className="relative py-24 md:py-32 bg-bleu-nuit-800 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-or-400/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Visuel */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden border border-or-400/20 shadow-2xl shadow-black/30">
              <div className="aspect-[4/5] bg-gradient-to-br from-bleu-nuit-700 to-bleu-nuit-900 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(200,168,78,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(200,168,78,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />
                <div className="text-center z-10">
                  <div className="text-8xl mb-4">🏛️</div>
                  <div className="text-3xl text-or-400 mb-2 font-script">Hôtel Afriquia</div>
                  <div className="text-lg text-beige-200/60">Oujda — Depuis 2013</div>
                  <div className="mt-6 flex items-center justify-center gap-3">
                    <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-or-400" />
                    <div className="w-3 h-3 rounded-full bg-or-400" />
                    <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-or-400" />
                  </div>
                </div>
              </div>
              <div className="absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-or-400/40 rounded-tl-3xl" />
              <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-or-400/40 rounded-br-3xl" />
            </div>
            {/* Badge flottant */}
            <div className="absolute -bottom-6 -left-6 p-5 rounded-2xl bg-bleu-nuit-900 border border-or-400/20 shadow-2xl shadow-black/30">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-or-400 to-or-500 flex items-center justify-center text-xl">🏆</div>
                <div>
                  <div className="text-sm font-bold text-or-400">Établissement Certifié</div>
                  <div className="text-xs text-beige-200/50">Normes internationales</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contenu */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-or-400/10 border border-or-400/30 text-or-400 mb-6">
              <Building2 className="w-4 h-4" />
              Notre Hôtel
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              <span className="text-blanc">L'Excellence</span>
              <br />
              <span className="text-or">Hôtelière</span>
              <br />
              <span className="text-blanc">à Oujda</span>
            </h2>
            <p className="text-beige-200/60 text-lg leading-relaxed mb-6">
              <strong className="text-or-400">L'Hôtel Afriquia</strong> est l'établissement de référence 
              à Oujda. Depuis notre ouverture en 2013, nous nous engageons à offrir à nos clients 
              une expérience d'hébergement d'exception, alliant le confort moderne à la richesse 
              de l'hospitalité marocaine.
            </p>
            <p className="text-beige-200/50 leading-relaxed mb-8">
              Idéalement situé au cœur d'Oujda, notre hôtel propose 40 chambres et suites élégantes, 
              un restaurant gastronomique, un spa de luxe, une piscine chauffée, et des salles de 
              conférences équipées. Que vous voyagiez pour affaires ou pour le plaisir, 
              notre équipe dévouée est à votre service 24h/24 pour rendre votre séjour inoubliable.
            </p>

            {/* Chiffres clés */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
              {[
                { icon: Award, label: 'Certifié ISO 9001', color: 'from-or-400/20 to-or-500/20' },
                { icon: Users, label: 'Équipe 30 Professionnels', color: 'from-bleu-600/20 to-bleu-700/20' },
                { icon: Shield, label: 'Sécurité 24h/24', color: 'from-emerald-500/20 to-emerald-600/20' },
                { icon: Trophy, label: 'Prix d\'Excellence 2024', color: 'from-or-400/20 to-or-500/20' },
                { icon: Clock, label: 'Service en Chambre 24h', color: 'from-bleu-600/20 to-bleu-700/20' },
                { icon: Building2, label: '4 Salles de Conférence', color: 'from-emerald-500/20 to-emerald-600/20' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0`}>
                    <item.icon className="w-5 h-5 text-or-400" />
                  </div>
                  <span className="text-xs text-beige-200/80 font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
