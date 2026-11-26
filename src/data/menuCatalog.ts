import { MenuCategoryId, MenuItem, Testimonial } from '../types/delicimobite';

export const HERO_SPREAD_IMAGE = '/src/assets/images/hero_food_spread_1795709698129.jpg';
export const ABOUT_EDITORIAL_IMAGE = '/src/assets/images/about_culinary_editorial_1795709702570.jpg';
export const TRADITIONAL_DISH_IMAGE = '/src/assets/images/food_traditional_dish_1795709923923.jpg';
export const COMBO_MEAL_IMAGE = '/src/assets/images/food_combo_meal_1795709924686.jpg';

export const MENU_CATEGORIES: {
  id: MenuCategoryId;
  label: { fr: string; en: string };
}[] = [
  { id: 'burgers', label: { fr: 'Burgers', en: 'Burgers' } },
  { id: 'pizza', label: { fr: 'Pizza', en: 'Pizza' } },
  { id: 'sandwiches', label: { fr: 'Sandwichs', en: 'Sandwiches' } },
  { id: 'salads', label: { fr: 'Salades', en: 'Salads' } },
  { id: 'mains', label: { fr: 'Plats principaux', en: 'Main Dishes' } },
  { id: 'desserts', label: { fr: 'Desserts', en: 'Desserts' } },
  { id: 'drinks', label: { fr: 'Boissons', en: 'Drinks' } },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'burger-signature',
    category: 'burgers',
    image: '/src/assets/images/food_gourmet_burger_1795709698961.jpg',
    prepMinutes: 14,
    calories: 690,
    defaultPriceMad: 85,
    name: {
      fr: 'Double Smash Brioche',
      en: 'Double Smash Brioche',
    },
    description: {
      fr: 'Double steak saisi, cheddar affiné fondant, pickles d’oignon rouge et sauce maison sur pain brioché toasté.',
      en: 'Seared double beef patties, aged melted cheddar, pickled red onions, and house sauce on toasted brioche.',
    },
    ingredients: {
      fr: ['Pain brioché artisanal', 'Double smash bœuf', 'Cheddar affiné', 'Oignons confits', 'Laitue croquante'],
      en: ['Artisan brioche bun', 'Double seared beef', 'Aged cheddar', 'Pickled onions', 'Crisp oakleaf'],
    },
  },
  {
    id: 'pizza-burrata',
    category: 'pizza',
    image: '/src/assets/images/food_artisan_pizza_1795709699838.jpg',
    prepMinutes: 16,
    calories: 780,
    defaultPriceMad: 95,
    name: {
      fr: 'Margherita Burrata & Basilic',
      en: 'Burrata & Basil Margherita',
    },
    description: {
      fr: 'Pâte au levain cuite au feu de bois, coulis de tomates San Marzano, burrata crémeuse et basilic frais.',
      en: 'Wood-fired sourdough crust, crushed San Marzano tomato sauce, creamy burrata, and sweet basil leaves.',
    },
    ingredients: {
      fr: ['Pâte au levain 48h', 'Tomates San Marzano', 'Burrata fraîche', 'Huile d’olive vierge', 'Basilic'],
      en: ['48h sourdough crust', 'San Marzano tomatoes', 'Fresh burrata', 'Extra virgin olive oil', 'Basil'],
    },
  },
  {
    id: 'sandwich-club',
    category: 'sandwiches',
    image: '/src/assets/images/food_sandwich_panini_1795709700580.jpg',
    prepMinutes: 10,
    calories: 540,
    defaultPriceMad: 65,
    name: {
      fr: 'Club Levain Poulet & Avocat',
      en: 'Sourdough Chicken & Avocado Club',
    },
    description: {
      fr: 'Pain au levain doré, filet de poulet rôti aux herbes, tranches d’avocat frais, tomates anciennes et roquette.',
      en: 'Toasted country sourdough, herb-roasted chicken breast, sliced avocado, heirloom tomato, and baby arugula.',
    },
    ingredients: {
      fr: ['Pain levain toasté', 'Poulet aux herbes', 'Avocat frais', 'Tomates anciennes', 'Roquette'],
      en: ['Toasted sourdough', 'Herb chicken', 'Fresh avocado', 'Heirloom tomatoes', 'Baby arugula'],
    },
  },
  {
    id: 'salad-harvest',
    category: 'salads',
    image: '/src/assets/images/food_fresh_salad_1795709699899.jpg',
    prepMinutes: 8,
    calories: 460,
    defaultPriceMad: 70,
    name: {
      fr: 'Bol Méditerranéen Halloumi',
      en: 'Mediterranean Halloumi Bowl',
    },
    description: {
      fr: 'Quinoa tricolore, halloumi grillé doré, avocat, pois chiches, grenade et vinaigrette fraîche aux herbes.',
      en: 'Tri-color quinoa, golden grilled halloumi, ripe avocado, chickpeas, pomegranate, and herb citrus dressing.',
    },
    ingredients: {
      fr: ['Halloumi grillé', 'Quinoa tricolore', 'Avocat', 'Grenade & pois chiches', 'Vinaigrette citron'],
      en: ['Grilled halloumi', 'Tri-color quinoa', 'Avocado', 'Pomegranate & chickpeas', 'Citrus vinaigrette'],
    },
  },
  {
    id: 'main-salmon',
    category: 'mains',
    image: '/src/assets/images/food_main_dish_1795709700291.jpg',
    prepMinutes: 20,
    calories: 640,
    defaultPriceMad: 135,
    name: {
      fr: 'Saumon Saisi & Risotto Safrané',
      en: 'Seared Salmon & Saffron Risotto',
    },
    description: {
      fr: 'Pavé de saumon à la peau croustillante servi sur un risotto crémeux au safran et asperges vertes grillées.',
      en: 'Crispy-skin seared salmon fillet over creamy saffron herb risotto with charred seasonal green asparagus.',
    },
    ingredients: {
      fr: ['Pavé de saumon', 'Risotto au safran', 'Asperges grillées', 'Ciboulette fraîche', 'Zeste de citron'],
      en: ['Salmon fillet', 'Saffron risotto', 'Charred asparagus', 'Fresh chives', 'Lemon zest'],
    },
  },
  {
    id: 'main-tagine',
    category: 'mains',
    image: '/src/assets/images/food_traditional_dish_1795709923923.jpg',
    prepMinutes: 22,
    calories: 720,
    defaultPriceMad: 120,
    name: {
      fr: 'Tajine Traditionnel Agneau & Pruneaux',
      en: 'Traditional Lamb & Apricot Tagine',
    },
    description: {
      fr: 'Mijoté lentement aux épices douces, fruits secs caramélisés, amandes grillées et coriandre fraîche.',
      en: 'Slow-braised with warm spices, caramelized dried fruits, toasted almonds, and fresh cilantro.',
    },
    ingredients: {
      fr: ['Épaule d’agneau', 'Pruneaux & abricots', 'Amandes grillées', 'Safran & cannelle', 'Coriandre'],
      en: ['Tender lamb', 'Apricots & prunes', 'Toasted almonds', 'Saffron & cinnamon', 'Fresh cilantro'],
    },
  },
  {
    id: 'burger-combo-full',
    category: 'burgers',
    image: '/src/assets/images/food_combo_meal_1795709924686.jpg',
    prepMinutes: 16,
    calories: 920,
    defaultPriceMad: 115,
    name: {
      fr: 'Menu Complet Gourmet Burger',
      en: 'Complete Gourmet Burger Combo',
    },
    description: {
      fr: 'Burger brioché au cheddar fondu accompagné de frites dorées aux herbes, salade fraîche et boisson agrumes.',
      en: 'Melted cheddar brioche burger served with crisp herb fries, fresh side salad, and chilled citrus drink.',
    },
    ingredients: {
      fr: ['Burger brioché', 'Frites aux herbes', 'Salade du jardin', 'Boisson agrumes'],
      en: ['Brioche burger', 'Herb fries', 'Garden salad', 'Citrus spritz'],
    },
  },
  {
    id: 'dessert-tart',
    category: 'desserts',
    image: '/src/assets/images/food_dessert_tart_1795709700785.jpg',
    prepMinutes: 6,
    calories: 410,
    defaultPriceMad: 48,
    name: {
      fr: 'Tartelette Chocolat & Framboise',
      en: 'Dark Chocolate & Raspberry Tartlet',
    },
    description: {
      fr: 'Pâte sucrée cacao, ganache onctueuse au chocolat noir 70 %, framboises fraîches et éclats de pistache.',
      en: 'Cocoa shortcrust pastry filled with 70% dark chocolate ganache, fresh raspberries, and crushed pistachios.',
    },
    ingredients: {
      fr: ['Chocolat noir 70%', 'Framboises fraîches', 'Pistaches torréfiées', 'Pâte cacao'],
      en: ['70% dark chocolate', 'Fresh raspberries', 'Roasted pistachios', 'Cocoa pastry'],
    },
  },
  {
    id: 'drink-spritz',
    category: 'drinks',
    image: '/src/assets/images/food_citrus_drink_1795709701862.jpg',
    prepMinutes: 4,
    calories: 95,
    defaultPriceMad: 32,
    name: {
      fr: 'Spritz Pétillant Orange Sanguine',
      en: 'Sparkling Blood Orange Spritz',
    },
    description: {
      fr: 'Infusion fraîche d’orange sanguine pressée, brin de romarin et eau pétillante finement glacée.',
      en: 'Freshly pressed blood orange infusion, aromatic rosemary sprig, and crisp chilled sparkling water.',
    },
    ingredients: {
      fr: ['Orange sanguine', 'Romarin frais', 'Eau pétillante', 'Glaçons cristallins'],
      en: ['Blood orange', 'Fresh rosemary', 'Sparkling water', 'Crystal ice'],
    },
  },
];

export const DEMO_TESTIMONIALS: Testimonial[] = [
  {
    id: 'demo-1',
    name: 'Salma B. (Exemple)',
    city: 'Casablanca · Profil démo',
    rating: 5,
    quote: {
      fr: 'Aperçu de retour utilisateur : l’interface mobile rend la personnalisation des plats et le passage de commande rapides en quelques gestes.',
      en: 'Sample user feedback preview: the mobile interface makes customizing dishes and reviewing orders effortless in just a few taps.',
    },
  },
  {
    id: 'demo-2',
    name: 'Karim M. (Exemple)',
    city: 'Rabat · Profil démo',
    rating: 5,
    quote: {
      fr: 'Aperçu de retour utilisateur : les catégories visuelles et le suivi étape par étape apportent une vraie sérénité à chaque repas commandé.',
      en: 'Sample user feedback preview: visual dish categories and step-by-step order tracking bring clarity from kitchen to doorstep.',
    },
  },
  {
    id: 'demo-3',
    name: 'Nadia E. (Exemple)',
    city: 'Marrakech · Profil démo',
    rating: 5,
    quote: {
      fr: 'Aperçu de retour utilisateur : enregistrer ses plats favoris et consulter le détail des ingrédients facilite les commandes en groupe.',
      en: 'Sample user feedback preview: saving favorite meals and checking clear ingredient breakdowns makes group ordering much smoother.',
    },
  },
];
