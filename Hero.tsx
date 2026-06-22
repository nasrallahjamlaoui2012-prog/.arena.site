import { Code2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-code-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
                <Code2 className="w-4 h-4 text-white" />
              </div>
              <span className="text-base font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Code<span className="text-cyan-400">Master</span>
              </span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed max-w-xs">
              Apprenez la programmation de manière interactive. HTML, CSS, Java, Python — vos futurs projets commencent ici.
            </p>
            <div className="flex items-center gap-2 mt-4">
              {['💻', '🐦', '▶️', '💬'].map((icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/10 transition-all">
                  <span className="text-sm">{icon}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-4">Cours</h4>
            <ul className="space-y-2.5">
              {['HTML', 'CSS', 'Java', 'Python', 'Projets'].map((item) => (
                <li key={item}><a href="#" className="text-xs text-gray-500 hover:text-cyan-400 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-4">Ressources</h4>
            <ul className="space-y-2.5">
              {['Documentation', 'Tutoriels', 'Exercices', 'Blog', 'FAQ'].map((item) => (
                <li key={item}><a href="#" className="text-xs text-gray-500 hover:text-cyan-400 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-4">Légal</h4>
            <ul className="space-y-2.5">
              {['CGU', 'Confidentialité', 'Cookies', 'Mentions légales'].map((item) => (
                <li key={item}><a href="#" className="text-xs text-gray-500 hover:text-cyan-400 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-gray-600">© {new Date().getFullYear()} CodeMaster. Tous droits réservés.</p>
          <div className="flex items-center gap-4 text-[10px] text-gray-600">
            <span>Fait avec ❤️ pour les développeurs</span>
            <span className="hidden sm:inline">|</span>
            <span className="hidden sm:inline">Propulsé par la communauté</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
