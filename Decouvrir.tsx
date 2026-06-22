import { Send, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-code-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            <span className="text-white">Une question ? </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-cyan-400">Écrivez-nous</span>
          </h2>
          <p className="text-gray-400 max-w-md mx-auto">
            Notre équipe vous répond sous 24h.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input type="text" placeholder="Votre nom" className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-violet-500/40 focus:bg-white/10 transition-all" />
              <input type="email" placeholder="Votre email" className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-violet-500/40 focus:bg-white/10 transition-all" />
            </div>
            <select className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-gray-400 text-sm focus:outline-none focus:border-violet-500/40 focus:bg-white/10 transition-all appearance-none">
              <option>Sujet de votre message</option>
              <option>Question sur un cours</option>
              <option>Support technique</option>
              <option>Proposer un partenariat</option>
              <option>Autre</option>
            </select>
            <textarea rows={5} placeholder="Votre message..." className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-violet-500/40 focus:bg-white/10 transition-all resize-none" />
            <button type="submit" className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-semibold text-sm hover:shadow-lg hover:shadow-violet-500/20 transition-all duration-300">
              <Send className="w-4 h-4" />
              Envoyer le message
            </button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            {[
              { icon: Mail, label: 'Email', value: 'contact@codemaster.ma' },
              { icon: MessageCircle, label: 'Discord', value: 'discord.gg/codemaster' },
              { icon: MapPin, label: 'Localisation', value: 'Maroc — 100% en ligne' },
            ].map((item) => (
              <div key={item.label} className="text-center p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <item.icon className="w-5 h-5 text-cyan-400 mx-auto mb-2" />
                <p className="text-xs text-gray-500">{item.label}</p>
                <p className="text-sm text-white font-medium mt-0.5">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
