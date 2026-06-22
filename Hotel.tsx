import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center overflow-hidden bg-code-900 pt-20">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-code-900 via-code-800 to-code-900" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl" />

      {/* Lignes décoratives */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-12">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/20 bg-violet-500/10 mb-6 animate-[fadeInUp_0.6s_ease-out]">
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span className="text-sm text-violet-300">Plateforme d'apprentissage interactive</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-4 animate-[fadeInUp_0.6s_ease-out_0.2s_both]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              <span className="text-white">Apprenez à</span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-cyan-400 to-violet-400">Programmer</span>
              <br />
              <span className="text-white">en 2025</span>
            </h1>

            <p className="text-gray-400 text-lg max-w-lg leading-relaxed mb-4 animate-[fadeInUp_0.6s_ease-out_0.4s_both]">
              Maîtrisez <strong className="text-white">HTML</strong>, <strong className="text-blue-400">CSS</strong>, <strong className="text-orange-400">Java</strong> et <strong className="text-cyan-400">Python</strong> avec des cours interactifs, des projets concrets et une communauté passionnée.
            </p>

            {/* Barre de code animée */}
            <div className="bg-code-800 border border-code-600 rounded-lg p-4 mb-8 animate-[fadeInUp_0.6s_ease-out_0.5s_both] font-mono text-sm" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="space-y-1.5">
                <div><span className="text-violet-400">print</span><span className="text-white">(</span><span className="text-green-400">"Hello, World!"</span><span className="text-white">)</span> <span className="text-gray-500"># Python</span></div>
                <div><span className="text-blue-400">console</span><span className="text-white">.</span><span className="text-yellow-400">log</span><span className="text-white">(</span><span className="text-green-400">"Hello, World!"</span><span className="text-white">);</span> <span className="text-gray-500">// JavaScript</span></div>
                <div><span className="text-white">System.out.println(</span><span className="text-green-400">"Hello, World!"</span><span className="text-white">);</span> <span className="text-gray-500">// Java</span></div>
                <div className="flex items-center gap-1">
                  <span className="text-gray-500">&lt;</span><span className="text-blue-400">h1</span><span className="text-gray-500">&gt;</span><span className="text-white">Hello, World!</span><span className="text-gray-500">&lt;/</span><span className="text-blue-400">h1</span><span className="text-gray-500">&gt;</span> <span className="text-gray-500"># HTML</span>
                  <span className="w-2 h-4 bg-white ml-1 animate-pulse" />
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start gap-4 animate-[fadeInUp_0.6s_ease-out_0.6s_both]">
              <a href="#cours" className="group flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-semibold text-sm hover:shadow-lg hover:shadow-violet-500/20 transition-all duration-300">
                Commencer gratuitement
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#langages" className="px-6 py-3 rounded-lg border border-gray-700 text-gray-300 text-sm font-medium hover:bg-white/5 transition-all duration-300">
                Voir les langages
              </a>
            </div>
          </div>

          {/* Right */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              {[
                { name: 'HTML', desc: 'Structure du web', icon: '🌐', color: 'from-orange-500/20 to-red-500/20', textColor: 'text-orange-400' },
                { name: 'CSS', desc: 'Design & style', icon: '🎨', color: 'from-blue-500/20 to-indigo-500/20', textColor: 'text-blue-400' },
                { name: 'Java', desc: 'Applications solides', icon: '☕', color: 'from-orange-500/20 to-red-400/20', textColor: 'text-orange-400' },
                { name: 'Python', desc: 'Simplicité & puissance', icon: '🐍', color: 'from-blue-400/20 to-cyan-400/20', textColor: 'text-cyan-400' },
              ].map((lang) => (
                <div key={lang.name} className={`p-5 rounded-xl bg-gradient-to-br ${lang.color} border border-white/5 hover:border-white/10 transition-all duration-300 hover:-translate-y-1`}>
                  <div className="text-3xl mb-2">{lang.icon}</div>
                  <h3 className={`text-lg font-bold ${lang.textColor}`}>{lang.name}</h3>
                  <p className="text-xs text-gray-500 mt-1">{lang.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-t border-white/5 mt-8 animate-[fadeInUp_0.6s_ease-out_0.8s_both]">
          {[
            { value: '150+', label: 'Cours interactifs' },
            { value: '50K+', label: 'Apprenants' },
            { value: '500+', label: 'Projets pratiques' },
            { value: '4.8', label: 'Note moyenne' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-cyan-400">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
