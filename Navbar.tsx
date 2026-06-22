import { useState } from 'react';
import { Star, Leaf, Flame, Info, Timer, Scale, AlertTriangle } from 'lucide-react';

interface MenuItemData {
  name: string;
  desc: string;
  price: string;
  tags?: string[];
  star?: boolean;
  poids?: string;
  calories?: string;
  attente?: string;
  allergenes?: { icon: string; label: string }[];
  vegetarien?: boolean;
  vegan?: boolean;
  sansGlutine?: boolean;
  piccante?: boolean;
}

const categories = [
  { id: 'antipasti', label: 'Antipasti' },
  { id: 'pizza', label: 'Pizza 🍕' },
  { id: 'pasta', label: 'Pasta 🍝' },
  { id: 'secondi', label: 'Secondi' },
  { id: 'dolci', label: 'Dolci 🍰' },
  { id: 'bevande', label: 'Boissons 🍷' },
];

const menuItems: Record<string, MenuItemData[]> = {
  antipasti: [
    { name: 'Bruschetta al Pomodoro', desc: 'Pain toasté, tomates fraîches, basilic, ail, huile d\'olive EV', price: '40 DH', tags: ['végétarien', 'populaire'], star: true, poids: '180g', calories: '220 kcal', attente: '10 min', allergenes: [{ icon: '🌾', label: 'Gluten' }], vegetarien: true },
    { name: 'Caprese', desc: 'Mozzarella di bufala DOP, tomates, basilic frais, huile d\'olive EV', price: '65 DH', tags: ['classique'], star: true, poids: '250g', calories: '380 kcal', attente: '8 min', allergenes: [{ icon: '🥛', label: 'Lactose' }], vegetarien: true, sansGlutine: true },
    { name: 'Carpaccio de Bœuf', desc: 'Bœuf finement tranché, roquette, copeaux de parmesan, citron', price: '80 DH', tags: ['premium'], star: false, poids: '200g', calories: '310 kcal', attente: '12 min', allergenes: [{ icon: '🥛', label: 'Lactose' }] },
    { name: 'Antipasto Mixte Italien', desc: 'Sélection de charcuterie, fromages, olives, bruschette et légumes grillés', price: '120 DH', tags: ['pour 2 personnes', 'recommandé'], star: true, poids: '500g', calories: '650 kcal', attente: '15 min', allergenes: [{ icon: '🌾', label: 'Gluten' }, { icon: '🥛', label: 'Lactose' }, { icon: '🥜', label: 'Fruits secs' }] },
  ],
  pizza: [
    { name: 'Margherita', desc: 'Tomate San Marzano DOP, mozzarella fior di latte, basilic frais', price: '55 DH', tags: ['classique', 'plus vendue'], star: true, poids: '330g', calories: '720 kcal', attente: '15 min', allergenes: [{ icon: '🌾', label: 'Gluten' }, { icon: '🥛', label: 'Lactose' }], vegetarien: true },
    { name: 'Marinara', desc: 'Tomate San Marzano, ail, origan, huile d\'olive EV', price: '50 DH', tags: ['végétarien', 'légère'], star: false, poids: '300g', calories: '580 kcal', attente: '15 min', allergenes: [{ icon: '🌾', label: 'Gluten' }], vegetarien: true, vegan: true },
    { name: 'Quatre Fromages', desc: 'Mozzarella, gorgonzola, fontina, parmesan reggiano', price: '75 DH', tags: ['gourmet'], star: true, poids: '350g', calories: '890 kcal', attente: '18 min', allergenes: [{ icon: '🌾', label: 'Gluten' }, { icon: '🥛', label: 'Lactose' }], vegetarien: true },
    { name: 'Diavola', desc: 'Tomate, mozzarella, salami piquant calabrais, piment', price: '65 DH', tags: ['piquant', 'audacieux'], star: false, poids: '340g', calories: '780 kcal', attente: '17 min', allergenes: [{ icon: '🌾', label: 'Gluten' }, { icon: '🥛', label: 'Lactose' }], piccante: true },
    { name: 'Prosciutto e Rucola', desc: 'Tomate, mozzarella, jambon cru de Parme, roquette, copeaux de grana', price: '85 DH', tags: ['premium', 'élégant'], star: true, poids: '360g', calories: '810 kcal', attente: '18 min', allergenes: [{ icon: '🌾', label: 'Gluten' }, { icon: '🥛', label: 'Lactose' }] },
    { name: 'Calzone Farcì', desc: 'Ricotta, mozzarella, jambon cuit, champignons, tomate', price: '70 DH', tags: ['farcì'], star: false, poids: '400g', calories: '920 kcal', attente: '20 min', allergenes: [{ icon: '🌾', label: 'Gluten' }, { icon: '🥛', label: 'Lactose' }, { icon: '🥚', label: 'Œufs' }] },
    { name: 'Tartufo Nero', desc: 'Crème de truffe, mozzarella de bufala, cèpes, roquette', price: '110 DH', tags: ['chef', 'premium', 'exclusive'], star: true, poids: '370g', calories: '850 kcal', attente: '22 min', allergenes: [{ icon: '🌾', label: 'Gluten' }, { icon: '🥛', label: 'Lactose' }], vegetarien: true },
  ],
  pasta: [
    { name: 'Spaghetti alle Vongole', desc: 'Palourdes fraîches, ail, vin blanc, persil, piment', price: '85 DH', tags: ['classique', 'mer'], star: true, poids: '350g', calories: '520 kcal', attente: '18 min', allergenes: [{ icon: '🌾', label: 'Gluten' }, { icon: '🐟', label: 'Poisson' }, { icon: '🦐', label: 'Crustacés' }] },
    { name: "Penne à l'Arrabbiata", desc: 'Sauce tomate piquante, ail, piment rouge, persil', price: '60 DH', tags: ['piquant', 'végétarien'], star: false, poids: '320g', calories: '480 kcal', attente: '15 min', allergenes: [{ icon: '🌾', label: 'Gluten' }], vegetarien: true, vegan: true, piccante: true },
    { name: 'Fettuccine Alfredo', desc: 'Pâte fraîche, beurre, parmesan reggiano, poivre noir', price: '75 DH', tags: ['crémeux'], star: false, poids: '340g', calories: '650 kcal', attente: '16 min', allergenes: [{ icon: '🌾', label: 'Gluten' }, { icon: '🥛', label: 'Lactose' }, { icon: '🥚', label: 'Œufs' }], vegetarien: true },
    { name: 'Lasagne de la Nonna', desc: 'Pâte fraîche, ragù bolognais, béchamel, parmesan', price: '80 DH', tags: ['recette traditionnelle', 'réconfort'], star: true, poids: '400g', calories: '780 kcal', attente: '25 min', allergenes: [{ icon: '🌾', label: 'Gluten' }, { icon: '🥛', label: 'Lactose' }, { icon: '🥚', label: 'Œufs' }] },
    { name: 'Risotto aux Fruits de Mer', desc: 'Riz carnaroli, crevettes, calamars, moules, palourdes, safran', price: '110 DH', tags: ['chef', 'premium'], star: true, poids: '380g', calories: '620 kcal', attente: '22 min', allergenes: [{ icon: '🐟', label: 'Poisson' }, { icon: '🦐', label: 'Crustacés' }], sansGlutine: true },
    { name: 'Gnocchi au Pesto', desc: 'Gnocchi de pommes de terre faits maison, pesto génois frais, pignons, parmesan', price: '70 DH', tags: ['fait maison', 'traditionnel'], star: true, poids: '330g', calories: '580 kcal', attente: '17 min', allergenes: [{ icon: '🌾', label: 'Gluten' }, { icon: '🥛', label: 'Lactose' }, { icon: '🥜', label: 'Fruits secs' }], vegetarien: true },
  ],
  secondi: [
    { name: 'Osso Buco à la Milanaise', desc: 'Jarret de veau braisé, gremolata, risotto au safran', price: '140 DH', tags: ['premium', 'noble'], star: true, poids: '450g', calories: '820 kcal', attente: '35 min', allergenes: [{ icon: '🥛', label: 'Lactose' }, { icon: '🥬', label: 'Céleri' }], sansGlutine: true },
    { name: 'Poulet à la Parmigiana', desc: 'Blanc de poulet pané, sauce tomate, mozzarella gratinée', price: '90 DH', tags: ['classique'], star: false, poids: '380g', calories: '710 kcal', attente: '25 min', allergenes: [{ icon: '🌾', label: 'Gluten' }, { icon: '🥛', label: 'Lactose' }, { icon: '🥚', label: 'Œufs' }] },
    { name: 'Bar au Four', desc: 'Bar entier au four avec pommes de terre, olives, tomates cerises et câpres', price: '130 DH', tags: ['léger', 'sain'], star: true, poids: '400g', calories: '450 kcal', attente: '28 min', allergenes: [{ icon: '🐟', label: 'Poisson' }], sansGlutine: true },
    { name: 'Saltimbocca à la Romaine', desc: 'Escalopes de veau, jambon cru, sauge, beurre, vin blanc', price: '110 DH', tags: ['classique romain', 'élégant'], star: true, poids: '320g', calories: '560 kcal', attente: '20 min', allergenes: [{ icon: '🥛', label: 'Lactose' }], sansGlutine: true },
  ],
  dolci: [
    { name: 'Tiramisù de la Maison', desc: 'La recette originale : mascarpone, boudoirs, café, cacao', price: '50 DH', tags: ['best-seller', 'iconique'], star: true, poids: '180g', calories: '420 kcal', attente: '5 min', allergenes: [{ icon: '🌾', label: 'Gluten' }, { icon: '🥛', label: 'Lactose' }, { icon: '🥚', label: 'Œufs' }], vegetarien: true },
    { name: 'Panna Cotta', desc: 'Panna cotta à la vanille avec coulis de fruits rouges', price: '45 DH', tags: ['léger'], star: false, poids: '160g', calories: '350 kcal', attente: '3 min', allergenes: [{ icon: '🥛', label: 'Lactose' }], vegetarien: true, sansGlutine: true },
    { name: 'Cannoli Siciliens', desc: 'Cannolis croustillants farcis à la ricotta, pépites de chocolat, pistaches', price: '55 DH', tags: ['traditionnel', 'artisanal'], star: true, poids: '140g (2 pièces)', calories: '380 kcal', attente: '5 min', allergenes: [{ icon: '🌾', label: 'Gluten' }, { icon: '🥛', label: 'Lactose' }, { icon: '🥜', label: 'Fruits secs' }], vegetarien: true },
    { name: 'Glace Artisanale', desc: '3 parfums au choix : vanille, chocolat, pistache, fraise, citron', price: '40 DH', tags: ['frais'], star: false, poids: '200g (3 boules)', calories: '290 kcal', attente: '2 min', allergenes: [{ icon: '🥛', label: 'Lactose' }, { icon: '🥜', label: 'Fruits secs' }], vegetarien: true, sansGlutine: true },
    { name: 'Affogato al Caffè', desc: 'Glace à la vanille noyée dans un espresso chaud, amaretto', price: '45 DH', tags: ['café'], star: false, poids: '180g', calories: '320 kcal', attente: '3 min', allergenes: [{ icon: '🥛', label: 'Lactose' }, { icon: '🥜', label: 'Fruits secs' }], vegetarien: true, sansGlutine: true },
  ],
  bevande: [
    { name: 'Espresso Italien', desc: 'Café espresso préparé avec un mélange italien premium', price: '20 DH', tags: ['café'], star: false, poids: '30ml', calories: '5 kcal', attente: '2 min', vegan: true, sansGlutine: true },
    { name: 'Cappuccino', desc: 'Espresso, lait velouté, mousse crémeuse', price: '30 DH', tags: ['classique'], star: false, poids: '200ml', calories: '120 kcal', attente: '4 min', allergenes: [{ icon: '🥛', label: 'Lactose' }], vegetarien: true, sansGlutine: true },
    { name: 'Limonade Maison', desc: 'Citrons frais, sucre de canne, menthe, eau pétillante', price: '25 DH', tags: ['frais', 'désaltérant'], star: true, poids: '330ml', calories: '85 kcal', attente: '3 min', vegan: true, sansGlutine: true },
    { name: 'Vin Rouge Maison', desc: 'Verre de Chianti Classico DOCG Toscan', price: '55 DH', tags: ['vin'], star: false, poids: '150ml', calories: '125 kcal', attente: '1 min', vegan: true, sansGlutine: true },
    { name: 'Vin Blanc Maison', desc: 'Verre de Pinot Grigio delle Venezie DOC', price: '55 DH', tags: ['vin'], star: false, poids: '150ml', calories: '120 kcal', attente: '1 min', vegan: true, sansGlutine: true },
    { name: 'Aperol Spritz', desc: 'Aperol, prosecco, soda, tranche d\'orange', price: '65 DH', tags: ['apéritif', 'happy hour'], star: true, poids: '250ml', calories: '180 kcal', attente: '3 min', vegan: true, sansGlutine: true },
  ],
};

export default function Menu() {
  const [active, setActive] = useState('pizza');
  const [infoOpen, setInfoOpen] = useState<string | null>(null);

  const toggleInfo = (name: string) => {
    setInfoOpen(prev => prev === name ? null : name);
  };

  return (
    <section id="menu" className="relative py-24 md:py-32 bg-marrone-900">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-oro-400/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-oro-400/10 border border-oro-400/30 text-oro-400 mb-4">
            <Star className="w-4 h-4 fill-oro-400 text-oro-400" />
            Notre Menu
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span className="text-crema-100">Notre </span>
            <span className="text-rosso-500">Menu</span>
          </h2>
          <p className="text-oro-400/60 max-w-xl mx-auto text-lg mb-2" style={{ fontFamily: "'Dancing Script', cursive" }}>
            "Chaque plat est un voyage en Italie"
          </p>
          <p className="text-crema-200/50 max-w-2xl mx-auto text-base">
            Ingrédients importés d'Italie, recettes traditionnelles et passion dans chaque plat.
            <br />
            <span className="text-xs text-crema-200/30">Cliquez sur <Info className="w-3 h-3 inline" /> pour voir les données nutritionnelles et allergènes</span>
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                active === cat.id
                  ? 'bg-gradient-to-r from-rosso-500 to-rosso-600 text-white shadow-lg shadow-rosso-500/20'
                  : 'bg-white/5 text-crema-200/60 hover:bg-white/10 hover:text-oro-400 border border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {menuItems[active].map((item) => (
            <div key={item.name} className="group p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-oro-400/20 transition-all duration-500 hover:-translate-y-1">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="text-lg font-bold text-crema-100 group-hover:text-oro-400 transition-colors">
                      {item.name}
                    </h3>
                    {item.star && <Star className="w-4 h-4 text-oro-400 fill-oro-400 flex-shrink-0" />}
                    {item.vegetarien && !item.vegan && <Leaf className="w-4 h-4 text-verde-500 flex-shrink-0" />}
                    {item.vegan && <Leaf className="w-4 h-4 text-verde-500 flex-shrink-0" />}
                    {item.piccante && <Flame className="w-4 h-4 text-rosso-500 flex-shrink-0" />}
                    {item.sansGlutine && <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-medium">Sans Gluten</span>}
                  </div>
                  <p className="text-sm text-crema-200/40 leading-relaxed">{item.desc}</p>
                </div>
                <div className="flex-shrink-0 text-right">
                  <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-oro-400 to-amber-500 block">
                    {item.price}
                  </span>
                  {item.poids && (
                    <span className="text-[10px] text-crema-200/30 block mt-0.5">
                      <Scale className="w-2.5 h-2.5 inline mr-0.5" />
                      {item.poids}
                    </span>
                  )}
                </div>
              </div>

              {/* Tags row */}
              <div className="flex items-center gap-2 flex-wrap">
                {item.tags?.map((tag) => (
                  <span key={tag} className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                    tag === 'plus vendue' || tag === 'best-seller' || tag === 'premium' || tag === 'chef' || tag === 'exclusive'
                      ? 'bg-rosso-500/10 text-rosso-400 border border-rosso-500/20'
                      : tag === 'végétarien'
                      ? 'bg-verde-500/10 text-verde-400 border border-verde-500/20'
                      : tag === 'recommandé' || tag === 'populaire' || tag === 'iconique'
                      ? 'bg-oro-400/10 text-oro-400 border border-oro-400/20'
                      : 'bg-white/5 text-crema-200/40 border border-white/10'
                  }`}>
                    {tag}
                  </span>
                ))}
                {/* Info toggle button */}
                <button
                  onClick={() => toggleInfo(item.name)}
                  className={`px-2 py-1 rounded-lg text-xs font-medium transition-all flex items-center gap-1 ${
                    infoOpen === item.name
                      ? 'bg-oro-400/20 text-oro-400 border border-oro-400/30'
                      : 'bg-white/5 text-crema-200/30 border border-white/5 hover:bg-white/10 hover:text-crema-200/60'
                  }`}
                >
                  <Info className="w-3 h-3" />
                  Infos
                </button>
              </div>

              {/* 🆕 DATA SECTION (dépliable) */}
              {infoOpen === item.name && (
                <div className="mt-4 pt-4 border-t border-white/5 animate-[fadeInUp_0.3s_ease-out]">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {item.calories && (
                      <div className="flex items-center gap-2 p-2 rounded-lg bg-white/[0.04] border border-white/[0.04]">
                        <div className="w-7 h-7 rounded-md bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                          <Flame className="w-3.5 h-3.5 text-orange-400" />
                        </div>
                        <div>
                          <div className="text-[10px] text-crema-200/30">Calories</div>
                          <div className="text-xs font-semibold text-crema-100">{item.calories}</div>
                        </div>
                      </div>
                    )}
                    {item.poids && (
                      <div className="flex items-center gap-2 p-2 rounded-lg bg-white/[0.04] border border-white/[0.04]">
                        <div className="w-7 h-7 rounded-md bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                          <Scale className="w-3.5 h-3.5 text-blue-400" />
                        </div>
                        <div>
                          <div className="text-[10px] text-crema-200/30">Poids</div>
                          <div className="text-xs font-semibold text-crema-100">{item.poids}</div>
                        </div>
                      </div>
                    )}
                    {item.attente && (
                      <div className="flex items-center gap-2 p-2 rounded-lg bg-white/[0.04] border border-white/[0.04]">
                        <div className="w-7 h-7 rounded-md bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                          <Timer className="w-3.5 h-3.5 text-emerald-400" />
                        </div>
                        <div>
                          <div className="text-[10px] text-crema-200/30">Attente</div>
                          <div className="text-xs font-semibold text-crema-100">{item.attente}</div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Allergènes */}
                  {item.allergenes && item.allergenes.length > 0 && (
                    <div className="mt-3 p-3 rounded-lg bg-red-500/5 border border-red-500/10">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                        <span className="text-xs font-semibold text-red-400">Allergènes</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {item.allergenes.map((a, i) => (
                          <span key={i} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-500/10 border border-red-500/15 text-xs text-red-300">
                            {a.icon} {a.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Régimes */}
                  <div className="flex flex-wrap gap-2 mt-2">
                    {item.vegetarien && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-verde-500/10 border border-verde-500/15 text-xs text-verde-400">
                        🥬 Végétarien
                      </span>
                    )}
                    {item.vegan && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-verde-500/10 border border-verde-500/15 text-xs text-verde-400">
                        🌱 Vegan
                      </span>
                    )}
                    {item.sansGlutine && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/15 text-xs text-amber-400">
                        🌾 Sans Gluten
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
