import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, ThumbsUp } from 'lucide-react';

const reviews = [
  { name: 'Dr. Mohamed Bennis', avatar: 'MB', rating: 5, date: 'Il y a 1 semaine', content: 'Excellent hôtel professionnel. Je viens régulièrement pour mes déplacements professionnels et le service est toujours irréprochable. Les chambres sont propres, le personnel est attentif. Le restaurant est un vrai plus.', likes: 52, title: 'Client Affaires' },
  { name: 'Fatima & Karim E.', avatar: 'FK', rating: 5, date: 'Il y a 2 semaines', content: 'Nous avons célébré notre mariage à l\'Hôtel Afriquia et tout était parfait. La salle de réception est magnifique, le repas était excellent, et l\'équipe a été aux petits soins. Un grand merci à toute l\'équipe !', likes: 78, title: 'Mariage 2025' },
  { name: 'Hassan O.', avatar: 'HO', rating: 5, date: 'Il y a 3 semaines', content: 'Le spa est incroyable ! Le hammam et les massages sont de qualité. Le personnel du spa est très professionnel. Le rapport qualité-prix est excellent. Je recommande vivement.', likes: 34, title: 'Client Spa' },
  { name: 'Nadia R.', avatar: 'NR', rating: 4, date: 'Il y a 1 mois', content: 'Très bon hôtel, chambres spacieuses et confortables. Le petit-déjeuner buffet est copieux. Seul bémol : un peu de bruit côté rue en fin de semaine. Mais dans l\'ensemble, une très bonne expérience.', likes: 27, title: 'Séjour Loisir' },
  { name: 'Youssef A.', avatar: 'YA', rating: 5, date: 'Il y a 2 semaines', content: 'Je recommande cet hôtel pour les séminaires d\'entreprise. Les salles de conférence sont bien équipées, le catering est de qualité, et l\'équipe est très professionnelle. Tout était parfait pour notre événement.', likes: 41, title: 'Client Entreprise' },
  { name: 'Amina & Samir K.', avatar: 'AK', rating: 5, date: 'Il y a 5 jours', content: 'Séjour en famille inoubliable ! Les enfants ont adoré la piscine. La suite familiale est très spacieuse et confortable. Le personnel est adorable avec les enfants. Nous reviendrons !', likes: 63, title: 'Famille' },
];

export default function Reviews() {
  const [current, setCurrent] = useState(0);
  const visible = 3;
  const maxIndex = Math.max(0, reviews.length - visible);

  const next = () => setCurrent((p) => Math.min(p + 1, maxIndex));
  const prev = () => setCurrent((p) => Math.max(p - 1, 0));
  const shown = reviews.slice(current, current + visible);

  return (
    <section id="avis" className="relative py-24 md:py-32 bg-bleu-nuit-900">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-or-400/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-or-400/10 border border-or-400/30 text-or-400 mb-4">
            <Star className="w-4 h-4 fill-or-400 text-or-400" />
            Avis Clients
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span className="text-blanc">Ce Que Disent </span>
            <span className="text-or">Nos Clients</span>
          </h2>
          <p className="text-beige-200/50 max-w-2xl mx-auto text-lg">
            La satisfaction de nos clients est notre plus belle récompense.
          </p>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-5 h-5 fill-or-400 text-or-400" />
              ))}
            </div>
            <span className="text-lg font-bold text-or-400">4.8</span>
            <span className="text-sm text-beige-200/40">(350+ avis vérifiés)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {shown.map((r) => (
            <div key={r.name} className="group p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-or-400/20 transition-all duration-500">
              <Quote className="w-8 h-8 text-or-400/20 mb-4" />
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-or-400 text-or-400" />
                ))}
              </div>
              <p className="text-beige-200/60 text-sm leading-relaxed mb-6 italic">"{r.content}"</p>
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-or-400 to-or-500 flex items-center justify-center text-bleu-nuit-900 font-bold text-sm">{r.avatar}</div>
                  <div>
                    <div className="text-sm font-semibold text-blanc">{r.name}</div>
                    <div className="text-[10px] text-or-400/60">{r.title}</div>
                    <div className="text-[10px] text-beige-200/40">{r.date}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-beige-200/30 text-xs">
                  <ThumbsUp className="w-3 h-3" />
                  <span>{r.likes}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4">
          <button onClick={prev} disabled={current === 0} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-beige-200/60 hover:bg-white/10 hover:text-or-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} className={`rounded-full transition-all duration-300 cursor-pointer ${i === current ? 'bg-or-400 w-6 h-2.5' : 'bg-white/20 hover:bg-white/40 w-2.5 h-2.5'}`} />
            ))}
          </div>
          <button onClick={next} disabled={current >= maxIndex} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-beige-200/60 hover:bg-white/10 hover:text-or-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
