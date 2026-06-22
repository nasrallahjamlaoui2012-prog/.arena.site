import { Play, BookOpen, Award, Clock } from 'lucide-react';

const modules = [
  {
    title: 'Introduction au Web',
    desc: 'Comprenez comment fonctionne Internet et les bases du développement web.',
    lessons: [
      { name: 'Comment fonctionne le web ?', duration: '15 min', type: 'video' },
      { name: 'Votre premier fichier HTML', duration: '20 min', type: 'code' },
      { name: 'Les balises essentielles', duration: '25 min', type: 'code' },
      { name: 'Structure d\'une page HTML5', duration: '20 min', type: 'code' },
    ],
  },
  {
    title: 'CSS — Le Design Moderne',
    desc: 'Apprenez à styliser vos pages avec les dernières techniques CSS.',
    lessons: [
      { name: 'Introduction à CSS3', duration: '15 min', type: 'video' },
      { name: 'Flexbox : la mise en page flexible', duration: '30 min', type: 'code' },
      { name: 'CSS Grid', duration: '30 min', type: 'code' },
      { name: 'Animations & Transitions', duration: '25 min', type: 'code' },
    ],
  },
  {
    title: 'Java — La Programmation Orientée Objet',
    desc: 'Maîtrisez les concepts de la POO avec Java, un langage incontournable.',
    lessons: [
      { name: 'Variables et types en Java', duration: '20 min', type: 'video' },
      { name: 'Classes et objets', duration: '30 min', type: 'code' },
      { name: 'Héritage et polymorphisme', duration: '35 min', type: 'code' },
      { name: 'Exceptions et fichiers', duration: '30 min', type: 'code' },
    ],
  },
  {
    title: 'Python — Du Débutant à l\'Avancé',
    desc: 'Le langage le plus polyvalent : web, data, IA, automatisation.',
    lessons: [
      { name: 'Premiers pas avec Python', duration: '15 min', type: 'video' },
      { name: 'Structures de contrôle', duration: '20 min', type: 'code' },
      { name: 'Fonctions et modules', duration: '25 min', type: 'code' },
      { name: 'Projet : Mini application', duration: '40 min', type: 'projet' },
    ],
  },
];

export default function Cours() {
  return (
    <section id="cours" className="py-20 bg-code-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            <span className="text-white">Parcours </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-cyan-400">complets</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Des cours structurés, des projets concrets, un apprentissage progressif.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map((module, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-violet-500/20 transition-all duration-500">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500/20 to-cyan-500/20 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{module.title}</h3>
                    <p className="text-xs text-gray-500">{module.lessons.length} leçons</p>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-1 rounded bg-violet-500/10 text-violet-400">Module {idx + 1}</span>
              </div>

              <p className="text-sm text-gray-400 mb-4">{module.desc}</p>

              <div className="space-y-2 mb-4">
                {module.lessons.map((lesson, i) => (
                  <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.04] transition-colors cursor-pointer group/lesson">
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded flex items-center justify-center text-xs ${
                        lesson.type === 'video' ? 'bg-rose-500/10 text-rose-400' :
                        lesson.type === 'code' ? 'bg-cyan-500/10 text-cyan-400' :
                        'bg-amber-500/10 text-amber-400'
                      }`}>
                        {lesson.type === 'video' ? '▶' : lesson.type === 'code' ? '</>' : '📁'}
                      </div>
                      <span className="text-sm text-gray-300 group-hover/lesson:text-white transition-colors">{lesson.name}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <Clock className="w-3 h-3" />
                      <span>{lesson.duration}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Award className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Certificat à la clé</span>
                </div>
                <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-600 text-white text-xs font-semibold hover:shadow-lg hover:shadow-violet-500/20 transition-all duration-300">
                  <Play className="w-3.5 h-3.5" /> Commencer
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
