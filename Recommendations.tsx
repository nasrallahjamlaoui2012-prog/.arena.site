import { useState, useEffect } from 'react';
import { Menu, X, Code2, Play } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Accueil', href: '#accueil' },
    { label: 'Cours', href: '#cours' },
    { label: 'Langages', href: '#langages' },
    { label: 'Parcours', href: '#parcours' },
    { label: 'Communauté', href: '#communaute' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-code-900/95 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/30' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#accueil" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
            <Code2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-lg font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Code<span className="text-cyan-400">Master</span>
            </span>
            <span className="hidden sm:inline text-[10px] text-gray-500 ml-2">Apprendre à coder</span>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="px-4 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200">
              {link.label}
            </a>
          ))}
          <div className="w-px h-5 bg-white/10 mx-3" />
          <a href="#cours" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-600 text-white text-sm font-semibold hover:shadow-lg hover:shadow-violet-500/20 transition-all duration-300">
            <Play className="w-4 h-4" />
            Commencer
          </a>
        </div>

        <button className="lg:hidden text-gray-400 p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-code-900/98 backdrop-blur-xl border-t border-white/5">
          <div className="px-6 py-4 space-y-1">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="block px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-all" onClick={() => setMobileOpen(false)}>
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <a href="#cours" className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-600 text-white text-sm font-semibold" onClick={() => setMobileOpen(false)}>
                <Play className="w-4 h-4" /> Commencer l'aventure
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
