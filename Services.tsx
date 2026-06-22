import { UtensilsCrossed, Clock, Star } from 'lucide-react';

const categories = [
  {
    id: 'matin',
    label: 'Petit-Déjeuner',
    items: [
      { name: 'Petit-Déjeuner Continental', desc: 'Viennoiseries, pain, beurre, confiture, jus d\'orange, café ou thé', price: '80 DH', star: false },
      { name: 'Petit-Déjeuner Marocain', desc: 'Crêpes msemen, harcha, miel, fromage, olives, thé à la menthe', price: '70 DH', star: true },
      { name: 'Petit-Déjeuner Américain', desc: 'Œufs, bacon, saucisses, pancakes, sirop d\'érable, café', price: '120 DH', star: true },
      { name: 'Buffet Petit-Déjeuner', desc: 'Buffet à volonté avec toutes les options, fruits frais, pâtisseries', price: '150 DH', star: true },
    ]
  },
  {
    id: 'entrees',
    label: 'Entrées',
    items: [
      { name: 'Carpaccio de Bœuf', desc: 'Bœuf finement tranché, roquette, parmesan, huile de truffe', price: '65 DH', star: true },
      { name: 'Salade Niçoise', desc: 'Thon, œuf dur, olives, tomates, haricots verts, anchois', price: '55 DH', star: true },
      { name: 'Velouté de Potiron', desc: 'Crème de potiron, châtaignes, graines de courge torréfiées', price: '45 DH', star: false },
      { name: 'Brick à l\'Œuf et Thon', desc: 'Brick croustillante, œuf coulant, thon, persil, citron', price: '35 DH', star: false },
    ]
  },
  {
    id: 'plats',
    label: 'Plats Principaux',
    items: [
      { name: 'Filet de Bœuf Grillée', desc: 'Filet de bœuf Angus, sauce au poivre, gratin dauphinois, légumes', price: '180 DH', star: true },
      { name: 'Tajine de Poulet aux Olives', desc: 'Poulet fermier confit, olives, citron confit, pommes de terre safranées', price: '95 DH', star: true },
      { name: 'Couscous Royal', desc: 'Semoule fine, légumes de saison, poulet, merguez, viande braisée', price: '110 DH', star: true },
      { name: 'Spaghetti aux Fruits de Mer', desc: 'Spaghetti, crevettes, calamars, moules, sauce tomate maison', price: '120 DH', star: true },
    ]
  },
  {
    id: 'grillades',
    label: 'Grillades',
    items: [
      { name: 'Mix Grill Afriquia', desc: 'Assortiment : brochette poulet, kefta, côtelette agneau, merguez', price: '150 DH', star: true },
      { name: 'Côte de Bœuf', desc: 'Côte de bœuf grillée au feu de bois (400g), sauce béarnaise', price: '220 DH', star: true },
      { name: 'Brochette de Poulet Mariné', desc: 'Poulet mariné aux épices, riz pilaf, légumes grillés', price: '80 DH', star: false },
    ]
  },
  {
    id: 'desserts',
    label: 'Desserts',
    items: [
      { name: 'Crème Brûlée à la Vanille Bourbon', desc: 'Crème onctueuse, vanille de Madagascar, caramel croquant', price: '55 DH', star: true },
      { name: 'Pastilla au Lait et Cannelle', desc: 'Pastilla sucrée, lait parfumé, cannelle, amandes grillées', price: '50 DH', star: true },
      { name: 'Fondant au Chocolat Noir', desc: 'Chocolat Valrhona 70%, glace vanille, éclats de caramel', price: '65 DH', star: true },
    ]
  },
  {
    id: 'boissons',
    label: 'Boissons',
    items: [
      { name: 'Thé à la Menthe', desc: 'Thé vert Gunpowder, menthe fraîche, sucre traditionnel', price: '20 DH', star: false },
      { name: 'Café Expresso', desc: 'Café 100% Arabica, torréfaction artisanale', price: '25 DH', star: false },
      { name: 'Jus d\'Orange Frais', desc: 'Oranges pressées à la minute', price: '30 DH', star: false },
      { name: 'Smoothie Tropical', desc: 'Mangue, fruit de la passion, banane, lait de coco', price: '40 DH', star: true },
    ]
  },
];

export default function Restaurant() {
  return (
    <section id="restaurant" className="relative py-24 md:py-32 bg-bleu-nuit-900">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-or-400/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* En-tête */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-or-400/10 border border-or-400/30 text-or-400 mb-4">
            <UtensilsCrossed className="w-4 h-4" />
            Restaurant Gastronomique
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span className="text-blanc">Une Cuisine </span>
            <span className="text-or">d'Exception</span>
          </h2>
          <p className="text-beige-200/50 max-w-2xl mx-auto text-lg mb-4">
            Notre chef vous invite à un voyage culinaire alliant les saveurs du terroir marocain 
            aux techniques de la gastronomie française.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-beige-200/40">
            <Clock className="w-4 h-4" />
            <span>Petit-déjeuner : 7h — 10h | Déjeuner : 12h — 14h30 | Dîner : 19h — 22h30</span>
          </div>
        </div>

        {/* Catégories */}
        {categories.map((cat) => (
          <div key={cat.id} className="mb-12 last:mb-0">
            <div className="flex items-center gap-4 mb-6">
              <h3 className="text-xl font-bold text-or-400" style={{ fontFamily: "'Playfair Display', serif" }}>
                {cat.label}
              </h3>
              <div className="h-px flex-1 bg-gradient-to-r from-or-400/30 to-transparent" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cat.items.map((item) => (
                <div key={item.name} className="flex items-start justify-between p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-or-400/20 transition-all duration-300">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-semibold text-blanc">{item.name}</h4>
                      {item.star && <Star className="w-3.5 h-3.5 text-or-400 fill-or-400" />}
                    </div>
                    <p className="text-xs text-beige-200/40 mt-1">{item.desc}</p>
                  </div>
                  <span className="text-lg font-bold text-or flex-shrink-0 ml-4">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
