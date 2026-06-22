import { useState } from 'react';

const categories = [
  { id: 'cafes', label: 'Cafés' },
  { id: 'chaudes', label: 'Chaudes' },
  { id: 'fraiches', label: 'Fraîches' },
  { id: 'patisseries', label: 'Pâtisseries' },
  { id: 'petitdej', label: 'Petit-déjeuner' },
];

const menuItems: Record<string, { name: string; price: string; note?: string }[]> = {
  cafes: [
    { name: 'Espresso', price: '12 DH', note: 'Arabica' },
    { name: 'Café Long', price: '14 DH' },
    { name: 'Cappuccino', price: '18 DH', note: 'Recommandé' },
    { name: 'Latte', price: '20 DH' },
    { name: 'Saïd Signature', price: '25 DH', note: 'Notre création' },
    { name: 'Café Glacé', price: '22 DH' },
    { name: 'Mocha', price: '24 DH' },
  ],
  chaudes: [
    { name: 'Thé à la Menthe', price: '12 DH' },
    { name: 'Infusion', price: '15 DH' },
    { name: 'Chocolat Chaud', price: '18 DH' },
    { name: 'Chai Latte', price: '22 DH' },
  ],
  fraiches: [
    { name: 'Citronnade', price: '18 DH' },
    { name: 'Jus d\'Orange', price: '20 DH' },
    { name: 'Smoothie du Jour', price: '28 DH' },
    { name: 'Jus d\'Avocat', price: '25 DH' },
    { name: 'Limonade Maison', price: '16 DH' },
  ],
  patisseries: [
    { name: 'Croissant Pur Beurre', price: '12 DH' },
    { name: 'Pain au Chocolat', price: '12 DH' },
    { name: 'Tarte aux Amandes', price: '20 DH' },
    { name: 'Cheesecake Caramel', price: '25 DH' },
    { name: 'Fondant Chocolat', price: '28 DH' },
    { name: 'Corne de Gazelle', price: '15 DH' },
    { name: 'Cookie Maison', price: '12 DH' },
  ],
  petitdej: [
    { name: 'Formule Café Saïd', price: '45 DH', note: 'Café + viennoiserie + jus' },
    { name: 'Formule Marocaine', price: '50 DH', note: 'Msemen + thé + miel' },
    { name: 'Formule Express', price: '28 DH' },
    { name: 'Formule Gourmande', price: '65 DH' },
  ],
};

export default function Carte() {
  const [active, setActive] = useState('cafes');

  return (
    <section id="carte" className="relative py-28 md:py-36 bg-terre-900">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-saumon-500/10 to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* En-tête minimal */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-saumon-500/10 border border-saumon-500/20 text-saumon-400 text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-saumon-500" />
            La carte
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span className="text-creme-100">Ce qu'on </span>
            <span className="text-saumon-500">propose</span>
          </h2>
          <p className="text-creme-200/30 text-sm max-w-md">
            L'essentiel, fait avec soin.
          </p>
        </div>

        {/* Catégories */}
        <div className="flex gap-6 mb-12 border-b border-white/5 pb-4 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`text-sm font-medium whitespace-nowrap transition-all duration-300 pb-3 border-b-2 -mb-4 ${
                active === cat.id
                  ? 'text-saumon-500 border-saumon-500'
                  : 'text-creme-200/30 border-transparent hover:text-creme-200/50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Items */}
        <div className="space-y-3">
          {menuItems[active].map((item) => (
            <div key={item.name} className="group flex items-center justify-between py-4 px-5 rounded-xl hover:bg-white/[0.03] transition-colors border-b border-white/5 last:border-0">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-creme-100 group-hover:text-saumon-400 transition-colors">{item.name}</h3>
                  {item.note && (
                    <span className="text-[10px] text-saumon-400/50 bg-saumon-500/5 px-2 py-0.5 rounded">{item.note}</span>
                  )}
                </div>
              </div>
              <span className="text-saumon-400 font-medium tabular-nums">{item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
