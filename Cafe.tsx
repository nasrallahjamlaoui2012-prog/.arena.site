export default function Ambiance() {
  const items = [
    { emoji: '☕', title: 'Le Comptoir', desc: 'Cœur du café' },
    { emoji: '📖', title: 'Coin Lecture', desc: 'Tranquillité' },
    { emoji: '🌿', title: 'Terrasse', desc: 'Plein air' },
    { emoji: '🎵', title: 'Soirées Live', desc: 'Week-ends' },
    { emoji: '🧑‍🍳', title: 'Le Barista', desc: 'Savoir-faire' },
    { emoji: '🥐', title: 'Vitrine', desc: 'Frais du jour' },
  ];

  return (
    <section id="ambiance" className="relative py-28 md:py-36 bg-terre-800">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-saumon-500/10 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-saumon-500/10 border border-saumon-500/20 text-saumon-400 text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-saumon-500" />
            Ambiance
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span className="text-creme-100">Le lieu, </span>
            <span className="text-saumon-500">l'esprit</span>
          </h2>
          <p className="text-creme-200/30 text-sm max-w-md">
            Chaque espace raconte une histoire.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((item, i) => (
            <div
              key={item.title}
              className="group relative aspect-square rounded-xl overflow-hidden border border-white/5 hover:border-saumon-500/30 transition-all duration-500 cursor-pointer"
            >
              <div className={`w-full h-full bg-gradient-to-br flex items-center justify-center transition-all duration-500 group-hover:scale-105 ${
                i % 2 === 0 ? 'from-terre-700/40 to-terre-900' : 'from-saumon-500/10 to-terre-900'
              }`}>
                <div className="text-center">
                  <div className="text-5xl md:text-6xl mb-2 transform group-hover:scale-110 transition-transform duration-300">{item.emoji}</div>
                  <div className="text-sm font-medium text-creme-100/80 group-hover:text-saumon-400 transition-colors">{item.title}</div>
                  <div className="text-[10px] text-creme-200/30 mt-0.5">{item.desc}</div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-terre-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
