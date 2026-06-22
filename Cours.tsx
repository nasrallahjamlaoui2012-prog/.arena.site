import { Users, MessageCircle, Code2, Zap } from 'lucide-react';

export default function Communaute() {
  return (
    <section id="communaute" className="py-20 bg-code-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              <span className="text-white">Rejoignez notre </span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-cyan-400">communauté</span>
            </h2>
            <p className="text-gray-400 mb-8 max-w-lg leading-relaxed">
              Apprendre seul est difficile. Notre communauté de développeurs est là pour vous aider, 
              vous motiver et partager ses connaissances.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: MessageCircle, label: 'Forum d\'entraide', desc: 'Posez vos questions', color: 'from-violet-500/20 to-violet-600/20' },
                { icon: Code2, label: 'Code review', desc: 'Améliorez votre code', color: 'from-cyan-500/20 to-cyan-600/20' },
                { icon: Users, label: 'Groupes d\'étude', desc: 'Apprenez en équipe', color: 'from-amber-500/20 to-amber-600/20' },
                { icon: Zap, label: 'Hackathons', desc: 'Défiez-vous', color: 'from-rose-500/20 to-rose-600/20' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0`}>
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{item.label}</h4>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-violet-500/5 to-cyan-500/5 border border-white/5">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex -space-x-2">
                {['👨‍💻', '👩‍💻', '🧑‍💻', '👨‍💻'].map((av, i) => (
                  <div key={i} className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500/30 to-cyan-500/30 flex items-center justify-center border-2 border-code-800 text-sm">{av}</div>
                ))}
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-600 to-cyan-600 flex items-center justify-center border-2 border-code-800 text-white text-[10px] font-bold">+2k</div>
              </div>
              <div className="text-sm text-gray-300">
                <span className="font-bold text-white">2 458</span> membres actifs
              </div>
            </div>

            {/* Messages récents */}
            <div className="space-y-3">
              {[
                { user: 'SarahDev', msg: 'Quelqu\'un peut m\'aider avec Flexbox ?', time: '2 min', replies: '5' },
                { user: 'CodeMaster92', msg: 'J\'ai fini mon projet Python ! 🎉', time: '15 min', replies: '12' },
                { user: 'WebGenius', msg: 'Nouveau tuto CSS Grid dispo sur le forum', time: '1h', replies: '8' },
                { user: 'JavaNinja', msg: 'Erreur NullPointerException... besoin d\'aide 🙏', time: '2h', replies: '15' },
              ].map((item, i) => (
                <div key={i} className="p-3 rounded-lg bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] transition-colors cursor-pointer">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-cyan-400">{item.user}</span>
                    <span className="text-[10px] text-gray-600">{item.time}</span>
                  </div>
                  <p className="text-sm text-gray-300">{item.msg}</p>
                  <div className="flex items-center gap-1 mt-1.5 text-[10px] text-gray-600">
                    <MessageCircle className="w-3 h-3" />
                    <span>{item.replies} réponses</span>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-gray-300 hover:bg-white/10 hover:text-white transition-all">
              Rejoindre la discussion →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
