import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: 'Qu\'est-ce que NovaMind AI exactement ?',
    answer: 'NovaMind AI est une plateforme d\'intelligence artificielle de nouvelle génération qui combine les derniers modèles de machine learning, de traitement du langage naturel et de génération de contenu. Notre mission est de rendre l\'IA accessible à tous, des startups aux grandes entreprises.',
  },
  {
    question: 'Comment fonctionne l\'essai gratuit ?',
    answer: 'Notre plan Starter est gratuit pour toujours et inclut 1 000 requêtes par mois. Vous pouvez également tester notre plan Pro gratuitement pendant 14 jours sans carte bancaire. Après la période d\'essai, vous pourrez choisir de passer à un plan payant ou continuer avec le plan gratuit.',
  },
  {
    question: 'Mes données sont-elles sécurisées ?',
    answer: 'Absolument. La sécurité est notre priorité absolue. Toutes les données sont chiffrées en transit (TLS 1.3) et au repos (AES-256). Nous sommes conformes RGPD et SOC 2 Type II. Vos données ne sont jamais utilisées pour entraîner nos modèles sans votre consentement explicite.',
  },
  {
    question: 'Puis-je personnaliser les modèles pour mon entreprise ?',
    answer: 'Oui ! Avec les plans Pro et Enterprise, vous pouvez effectuer du fine-tuning sur nos modèles en utilisant vos propres données. Cela permet d\'obtenir des résultats spécifiquement adaptés à votre domaine d\'activité et à votre vocabulaire métier.',
  },
  {
    question: 'Quels langages de programmation sont supportés par l\'API ?',
    answer: 'Notre API REST peut être utilisée avec n\'importe quel langage de programmation. Nous fournissons des SDK officiels pour Python, JavaScript/TypeScript, Java, Go, Ruby et PHP. La documentation couvre également l\'intégration avec les frameworks populaires.',
  },
  {
    question: 'Quel est le temps de réponse moyen de l\'API ?',
    answer: 'Notre infrastructure optimisée garantit un temps de réponse moyen de moins de 100ms pour les requêtes standard. Pour les tâches de génération plus complexes, le temps varie entre 200ms et 2 secondes selon la taille du modèle utilisé. Notre SLA garantit 99.99% de disponibilité.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-violet-950/10 to-gray-950" />

      <div className="relative z-10 max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-violet-500/10 border border-violet-500/30 text-violet-300 mb-4">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Questions</span>{' '}
            <span className="text-gradient">Fréquentes</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Tout ce que vous devez savoir sur NovaMind AI.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.03] overflow-hidden transition-all duration-300 hover:border-white/10"
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-white font-medium pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-violet-400 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
