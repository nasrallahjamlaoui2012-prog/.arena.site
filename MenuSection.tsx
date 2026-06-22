import { ArrowRight, CheckCircle2 } from 'lucide-react';

const langages = [
  {
    id: 'html',
    name: 'HTML',
    full: 'HyperText Markup Language',
    desc: 'Le fondement du web. Apprenez à structurer vos pages avec les balises HTML5 modernes.',
    color: 'text-orange-400',
    bgColor: 'from-orange-500/10 to-red-500/10',
    borderColor: 'border-orange-500/20 hover:border-orange-500/40',
    icon: '🌐',
    features: ['HTML5 sémantique', 'Formulaires interactifs', 'Multimédia & intégration', 'SEO & accessibilité'],
    niveau: 'Débutant',
    duree: '2 semaines',
    lecons: '12 leçons',
  },
  {
    id: 'css',
    name: 'CSS',
    full: 'Cascading Style Sheets',
    desc: 'Donnez vie à vos pages web. Maîtrisez le design, les animations et le responsive.',
    color: 'text-blue-400',
    bgColor: 'from-blue-500/10 to-indigo-500/10',
    borderColor: 'border-blue-500/20 hover:border-blue-500/40',
    icon: '🎨',
    features: ['Flexbox & Grid', 'Animations CSS', 'Responsive design', 'Variables CSS'],
    niveau: 'Débutant',
    duree: '3 semaines',
    lecons: '18 leçons',
  },
  {
    id: 'java',
    name: 'Java',
    full: 'Java Programming Language',
    desc: 'Le langage des grands projets. Idéal pour les applications d\'entreprise et Android.',
    color: 'text-orange-400',
    bgColor: 'from-orange-500/10 to-red-400/10',
    borderColor: 'border-orange-400/20 hover:border-orange-400/40',
    icon: '☕',
    features: ['POO & Héritage', 'Collections & Streams', 'JDBC & Bases de données', 'JavaFX & Interfaces'],
    niveau: 'Intermédiaire',
    duree: '6 semaines',
    lecons: '30 leçons',
  },
  {
    id: 'python',
    name: 'Python',
    full: 'Python Programming Language',
    desc: 'Le langage polyvalent par excellence. Parfait pour la data science, le web et l\'IA.',
    color: 'text-cyan-400',
    bgColor: 'from-blue-400/10 to-cyan-400/10',
    borderColor: 'border-cyan-400/20 hover:border-cyan-400/40',
    icon: '🐍',
    features: ['Syntaxe claire & concise', 'Data Science & IA', 'Web avec Django/Flask', 'Automatisation & scripts'],
    niveau: 'Débutant à Avancé',
    duree: '8 semaines',
    lecons: '40 leçons',
  },
];

export default function Langages() {
  return (
    <section id="langages" className="py-20 bg-code-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            <span className="text-white">Choisissez votre </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-cyan-400">langage</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Que vous soyez débutant ou confirmé, nous avons le parcours qu'il vous faut.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {langages.map((lang) => (
            <div key={lang.id} className={`group p-6 rounded-2xl bg-gradient-to-br ${lang.bgColor} border ${lang.borderColor} transition-all duration-500 hover:-translate-y-1`}>
              <div className="flex items-start gap-4 mb-4">
                <div className="text-4xl">{lang.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className={`text-2xl font-bold ${lang.color}`}>{lang.name}</h3>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-gray-700/50 text-gray-400">{lang.niveau}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{lang.full}</p>
                </div>
              </div>

              <p className="text-sm text-gray-400 leading-relaxed mb-4">{lang.desc}</p>

              <div className="grid grid-cols-2 gap-2 mb-4">
                {lang.features.map((f) => (
                  <div key={f} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-vert-400 flex-shrink-0" />
                    <span className="text-xs text-gray-300">{f}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span>🕐 {lang.duree}</span>
                  <span>📖 {lang.lecons}</span>
                </div>
                <a href="#" className="flex items-center gap-1 text-sm font-semibold text-white group-hover:text-cyan-400 transition-colors">
                  Voir le cours <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
