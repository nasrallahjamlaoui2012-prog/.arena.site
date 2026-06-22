import { useState } from 'react';
import { Flame, Leaf, ChefHat } from 'lucide-react';

const categories = [
  { id: 'shawarma', label: 'Shawarma' },
  { id: 'grillades', label: 'Grillades' },
  { id: 'sandwiches', label: 'Sandwiches' },
  { id: 'assiettes', label: 'Assiettes' },
  { id: 'boissons', label: 'Boissons' },
];

const menuItems: Record<string, { name: string; desc: string; price: string; tags?: string[]; popular?: boolean }[]> = {
  shawarma: [
    { name: 'Shawarma Viande', desc: 'Viande de bœuf marinée, oignons, tomates, sauce tahini, pain arabe', price: '35 DH', tags: ['populaire'], popular: true },
    { name: 'Shawarma Poulet', desc: 'Poulet mariné aux épices orientales, ail, cornichons, pain arabe', price: '30 DH', tags: ['best-seller'], popular: true },
    { name: 'Shawarma Mixte', desc: 'Mélange viande et poulet, salade fraîche, sauce spéciale', price: '45 DH', tags: ['chef'], popular: false },
    { name: 'Shawarma Assiette', desc: 'Assiette shawarma avec riz, salade, pain et sauces', price: '55 DH', tags: [], popular: false },
  ],
  grillades: [
    { name: 'Brochette Poulet', desc: 'Brochettes de poulet mariné grillé, riz et salade', price: '50 DH', tags: [], popular: false },
    { name: 'Brochette Viande', desc: 'Brochettes de bœuf grillé, épices orientales, riz', price: '60 DH', tags: ['populaire'], popular: true },
    { name: 'Kofta Grillée', desc: 'Boulettes de viande épicées grillées, sauce tomate maison', price: '45 DH', tags: [], popular: false },
    { name: 'Mix Grill', desc: 'Assortiment de grillades: poulet, viande, kofta, kebab', price: '85 DH', tags: ['chef', 'populaire'], popular: true },
    { name: 'Côtelettes d\'Agneau', desc: 'Côtelettes d\'agneau grillées, herbes fraîches', price: '95 DH', tags: ['premium'], popular: false },
  ],
  sandwiches: [
    { name: 'Falafel Sandwich', desc: 'Boulettes de pois chiches croustillantes, crudités, sauce tahini', price: '20 DH', tags: ['végétarien'], popular: true },
    { name: 'Kebab Sandwich', desc: 'Viande grillée, crudités, sauce blanche maison', price: '25 DH', tags: [], popular: false },
    { name: 'Frites Sandwich', desc: 'Frites croustillantes, sauce algérienne, fromage', price: '15 DH', tags: [], popular: false },
    { name: 'Panini Poulet', desc: 'Poulet grillé, fromage fondu, tomates, sauce', price: '30 DH', tags: [], popular: false },
  ],
  assiettes: [
    { name: 'Assiette Falafel', desc: 'Falafel croustillants, houmous, taboulé, pain arabe', price: '40 DH', tags: ['végétarien'], popular: true },
    { name: 'Assiette Houmous', desc: 'Houmous crémeux, falafel, pain arabe, crudités', price: '35 DH', tags: [], popular: false },
    { name: 'Assiette Shawarma', desc: 'Shawarma au choix, riz basmati, salade, sauces', price: '55 DH', tags: ['populaire'], popular: true },
    { name: 'Assiette Mix Grill', desc: 'Grillades variées, riz, salade, frites, pain', price: '85 DH', tags: ['chef'], popular: true },
    { name: 'Fattoush', desc: 'Salade libanaise fraîche, pain grillé, sumac, citron', price: '30 DH', tags: [], popular: false },
  ],
  boissons: [
    { name: 'Jus d\'Orange Frais', desc: 'Oranges pressées à la minute', price: '15 DH', tags: [], popular: false },
    { name: 'Ayran', desc: 'Boisson au yaourt traditionnelle', price: '10 DH', tags: [], popular: false },
    { name: 'Thé à la Menthe', desc: 'Thé vert à la menthe fraîche', price: '10 DH', tags: [], popular: false },
    { name: 'Jus d\'Avocat', desc: 'Avocat frais mixé avec lait et sucre', price: '20 DH', tags: ['populaire'], popular: true },
    { name: 'Soft Boissons', desc: 'Coca, Fanta, Sprite, eau minérale', price: '8 DH', tags: [], popular: false },
    { name: 'Milkshake', desc: 'Banane, fraise, chocolat ou vanille', price: '25 DH', tags: [], popular: false },
  ],
};

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('shawarma');

  return (
    <section id="menu" className="relative py-24 md:py-32 bg-dark-900">
      <div className="absolute inset-0 opacity-10 bg-pattern" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-gold-400/10 border border-gold-400/30 text-gold-400 mb-4">
            <ChefHat className="w-4 h-4" />
            Notre Menu
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span className="text-cream-100">Nos </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-gold-400 to-yellow-500">Délices</span>
          </h2>
          <p className="text-cream-200/50 max-w-2xl mx-auto text-lg">
            Chaque plat est préparé avec des ingrédients frais et des recettes authentiques transmises de génération en génération.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-dark-900 shadow-lg shadow-gold-400/20'
                  : 'bg-white/5 text-cream-200/60 hover:bg-white/10 hover:text-gold-400 border border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {menuItems[activeCategory].map((item) => (
            <div
              key={item.name}
              className="group p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-gold-400/20 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold text-cream-100 group-hover:text-gold-400 transition-colors">
                      {item.name}
                    </h3>
                    {item.popular && (
                      <Flame className="w-4 h-4 text-orange-500 flex-shrink-0" />
                    )}
                    {item.tags?.includes('végétarien') && (
                      <Leaf className="w-4 h-4 text-green-400 flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-sm text-cream-200/40 leading-relaxed">{item.desc}</p>
                </div>
                <div className="flex-shrink-0">
                  <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-gold-400 to-yellow-500">
                    {item.price}
                  </span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex items-center gap-2 mt-3">
                {item.tags?.map((tag) => (
                  <span
                    key={tag}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                      tag === 'populaire' || tag === 'best-seller'
                        ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                        : tag === 'végétarien'
                        ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                        : tag === 'chef'
                        ? 'bg-gold-400/10 text-gold-400 border border-gold-400/20'
                        : 'bg-white/5 text-cream-200/40 border border-white/10'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
