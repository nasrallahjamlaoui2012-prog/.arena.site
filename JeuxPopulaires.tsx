export default function Histoire() {
  return (
    <section id="histoire" className="relative py-28 md:py-36 bg-terre-800">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-saumon-500/10 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visuel minimal */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-terre-700 to-terre-900 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(217,115,90,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(217,115,90,0.03)_1px,transparent_1px)] bg-[size:30px_30px]" />
              <div className="text-center z-10">
                <div className="text-7xl mb-4 opacity-80">☕</div>
                <div className="text-3xl text-saumon-400 font-light mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Depuis 2010</div>
                <div className="text-sm text-creme-200/30">Tamaris</div>
              </div>
            </div>
          </div>

          {/* Contenu */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-saumon-500/10 border border-saumon-500/20 text-saumon-400 text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-saumon-500" />
              Notre histoire
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              <span className="text-creme-100">Un café</span>
              <br />
              <span className="text-saumon-500">authentique</span>
              <br />
              <span className="text-creme-100">à Tamaris</span>
            </h2>
            <div className="space-y-4 text-creme-200/40 leading-relaxed text-sm">
              <p>
                <strong className="text-creme-200/70">Le Café Saïd</strong> est né d'une idée simple : 
                créer un espace où le temps ralentit. Ici, pas de chichi, juste du bon café, 
                des pâtisseries maison et une ambiance sincère.
              </p>
              <p>
                Notre philosophie ? Offrir une parenthèse dans le tumulte du quotidien. 
                Que vous veniez pour un espresso rapide ou pour une après-midi complète 
                avec un livre, vous êtes chez vous.
              </p>
            </div>

            {/* Chiffres */}
            <div className="grid grid-cols-3 gap-6 mt-10 pt-8 border-t border-white/5">
              {[
                { value: '15+', label: 'Cafés' },
                { value: '14', label: 'Années' },
                { value: '100%', label: 'Maison' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-saumon-500">{stat.value}</div>
                  <div className="text-xs text-creme-200/30 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
