import { BRAND_ASSETS } from '../config/business';

export type MenuCategory = 'Coffee' | 'Beverages' | 'Food' | 'Snacks' | 'Desserts';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  image?: string;
  imagePosition?: string;
  imageAlt?: string;
  /**
   * Populate with a verified menu price string only after the official
   * approved café menu is confirmed. Leave null to omit.
   */
  price?: string | null;
  highlight?: boolean;
  /** Flag popular guest favourites shown first on the /menu page */
  popular?: boolean;
  /** Serving temperature */
  servingTemp: 'Hot' | 'Chilled' | 'Warm' | 'Fresh';
  /** Informational dietary guidance */
  dietary: 'Vegetarian' | 'Egg / Veg Option' | 'Vegan Option';
  /** Concise tasting / flavour notes */
  flavourProfile: string;
  /** Recommended pairing from the café */
  bestPairedWith: string;
  /** Common allergen guidance */
  allergens: string;
  /** Ingredients used to prepare the dish or beverage */
  ingredients: string[];
  /** Equipment, tools, and preparation requirements */
  requirements: string[];
  /** Typical preparation time estimate */
  prepTime: string;
  /** How the item is traditionally served */
  servingNote: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'Coffee',
  'Beverages',
  'Food',
  'Snacks',
  'Desserts',
];

/**
 * Informational café catalogue with ingredients, requirements, flavour notes,
 * pairings, and allergen guidance.
 */
export const MENU_ITEMS: MenuItem[] = [
  // COFFEE
  {
    id: 'coffee-cappuccino',
    name: 'Cappuccino',
    category: 'Coffee',
    description:
      'Rich espresso balanced with steamed velvety milk and a thick, airy micro-foam crown.',
    image: BRAND_ASSETS.heroCafe,
    imagePosition: 'object-[64%_86%]',
    imageAlt: 'Cappuccino with velvety rosette latte art in an emerald green ceramic cup',
    price: null,
    highlight: true,
    popular: true,
    servingTemp: 'Hot',
    dietary: 'Vegetarian',
    flavourProfile: 'Bold roasted espresso, creamy sweetness, velvety cocoa finish',
    bestPairedWith: 'Chocolate Cake or Butter Croissant',
    allergens: 'Contains dairy (plant-based oat or almond milk option on request)',
    ingredients: [
      'Freshly ground dark-roast Arabica coffee beans (18g double shot)',
      'Filtered hot water (92–94°C extraction)',
      'Chilled whole milk (or plant-based oat/almond milk option)',
      'Optional fine cocoa powder or cinnamon dusting',
    ],
    requirements: [
      'Commercial espresso machine with 9-bar pressure and steam wand',
      'Burr coffee grinder calibrated for fine espresso grind',
      'Stainless steel milk frothing pitcher and thermometer',
      'Pre-warmed 180 ml ceramic cappuccino cup and saucer',
    ],
    prepTime: '3–5 min',
    servingNote: 'Served hot immediately after pouring to preserve silky micro-foam.',
  },
  {
    id: 'coffee-espresso',
    name: 'Espresso',
    category: 'Coffee',
    description:
      'A classic concentrated pour crafted for bold aroma, crema balance, and a clean finish.',
    price: null,
    servingTemp: 'Hot',
    dietary: 'Vegan Option',
    flavourProfile: 'Intense, aromatic, dark chocolate and toasted nut notes',
    bestPairedWith: 'Brownies or Cheesecake',
    allergens: 'Naturally dairy-free and gluten-free',
    ingredients: [
      'Freshly ground espresso-roast coffee beans (18g for double / 9g for single)',
      'Balanced filtered brewing water heated to 92–94°C',
    ],
    requirements: [
      'Commercial espresso machine and portafilter basket',
      'Precision burr grinder and calibrated tamper (15 kg level pressure)',
      'Digital espresso scale and shot timer (25–30 seconds)',
      'Pre-warmed demitasse porcelain cup with side of still water',
    ],
    prepTime: '2–3 min',
    servingNote: 'Served hot with golden crema intact.',
  },
  {
    id: 'coffee-latte',
    name: 'Cafe Latte',
    category: 'Coffee',
    description:
      'Smooth espresso folded gently into silky steamed milk for a comforting, rounded cup.',
    price: null,
    popular: true,
    servingTemp: 'Hot',
    dietary: 'Vegetarian',
    flavourProfile: 'Mild, silky, naturally sweet steamed milk with soft coffee warmth',
    bestPairedWith: 'Garlic Bread or Sandwiches',
    allergens: 'Contains dairy (plant milk alternatives available on request)',
    ingredients: [
      'Freshly ground Arabica espresso blend (18g double shot)',
      'Filtered brewing water',
      'Chilled full-cream milk (approx. 200 ml)',
      'Optional vanilla, hazelnut, or caramel syrup',
    ],
    requirements: [
      'Espresso machine with controlled steam wand for micro-foam',
      'Burr grinder and dosing tamper',
      'Steaming pitcher angled for gentle vortex texturing (60–65°C)',
      'Pre-warmed 240–280 ml latte cup or tall glass',
    ],
    prepTime: '3–5 min',
    servingNote: 'Finished with a delicate thin foam layer and optional latte art.',
  },
  {
    id: 'coffee-americano',
    name: 'Americano',
    category: 'Coffee',
    description:
      'Freshly pulled espresso lengthened with hot water for an aromatic, approachable brew.',
    price: null,
    servingTemp: 'Hot',
    dietary: 'Vegan Option',
    flavourProfile: 'Crisp, clean, balanced bitterness with lingering roast aroma',
    bestPairedWith: 'French Fries or Sandwiches',
    allergens: 'Naturally dairy-free and gluten-free',
    ingredients: [
      'Freshly ground Arabica espresso beans (18g double shot)',
      'Filtered hot water (approx. 150–180 ml at 85–90°C)',
    ],
    requirements: [
      'Espresso machine with dedicated hot-water spout or temperature-controlled kettle',
      'Precision burr grinder and tamper',
      'Pre-warmed 250 ml ceramic mug',
    ],
    prepTime: '2–4 min',
    servingNote: 'Hot water poured first or over espresso to keep aromatics crisp.',
  },
  {
    id: 'coffee-mocha',
    name: 'Mocha',
    category: 'Coffee',
    description:
      'A warm union of full-bodied espresso, rich cocoa notes, and velvety steamed milk.',
    price: null,
    servingTemp: 'Hot',
    dietary: 'Vegetarian',
    flavourProfile: 'Indulgent dark cocoa meeting smooth roasted espresso sweetness',
    bestPairedWith: 'Pastries or Nachos',
    allergens: 'Contains dairy and cocoa products',
    ingredients: [
      'Double shot freshly extracted espresso (60 ml)',
      'Rich dark chocolate sauce or unsweetened cocoa ganache (20–25g)',
      'Chilled whole milk (180–200 ml)',
      'Optional whipped cream and chocolate shavings',
    ],
    requirements: [
      'Espresso machine with steam wand',
      'Milk steaming pitcher and stirring spoon to dissolve chocolate cleanly',
      'Pre-warmed 280 ml café mug or heat-proof glass',
    ],
    prepTime: '4–5 min',
    servingNote: 'Served hot with chocolate gently swirled through espresso before milk is added.',
  },

  // BEVERAGES
  {
    id: 'bev-cold-coffee',
    name: 'Cold Coffee',
    category: 'Beverages',
    description:
      'Chilled signature coffee blended smooth and poured over ice for effortless refreshment.',
    image: BRAND_ASSETS.icedCoffee,
    imagePosition: 'object-center',
    imageAlt: 'Layered chilled cold coffee swirled with cream in a ribbed crystal glass',
    price: null,
    highlight: true,
    popular: true,
    servingTemp: 'Chilled',
    dietary: 'Vegetarian',
    flavourProfile: 'Frosty, rich coffee creaminess with gentle caramel-sweet balance',
    bestPairedWith: 'Margherita Pizza or French Fries',
    allergens: 'Contains dairy',
    ingredients: [
      'Chilled double-shot espresso or strong cold-brew concentrate',
      'Cold full-cream milk (180 ml)',
      'Cane sugar syrup or vanilla base (to taste)',
      'Crystal-clear ice cubes and optional scoop of vanilla ice cream',
      'Optional cocoa drizzle for garnish',
    ],
    requirements: [
      'High-powered commercial bar blender or cocktail shaker',
      'Espresso machine or cold-brew steeping station',
      'Measuring jigger for balanced sweetness',
      'Tall chilled ribbed glass (350 ml) and reusable straw',
    ],
    prepTime: '3–5 min',
    servingNote: 'Served ice-cold immediately after blending or layering over fresh ice.',
  },
  {
    id: 'bev-iced-latte',
    name: 'Iced Latte',
    category: 'Beverages',
    description:
      'Freshly extracted espresso layered over chilled milk and clear ice cubes.',
    price: null,
    servingTemp: 'Chilled',
    dietary: 'Vegetarian',
    flavourProfile: 'Refreshing, lightly sweet, crisp chilled espresso creaminess',
    bestPairedWith: 'Burgers or Nachos',
    allergens: 'Contains dairy (plant milk options available on request)',
    ingredients: [
      'Freshly pulled double shot espresso (slightly cooled)',
      'Chilled milk (180 ml)',
      'Full glass of crystal-clear ice cubes',
      'Optional flavoured syrup (vanilla, caramel, or hazelnut)',
    ],
    requirements: [
      'Espresso machine and grinder',
      'Commercial ice maker producing clean cube ice',
      'Tall chilled serving glass (350 ml) and bar spoon',
    ],
    prepTime: '2–4 min',
    servingNote: 'Poured in layers for a striking visual swirl before stirring.',
  },
  {
    id: 'bev-fresh-lime',
    name: 'Fresh Lime',
    category: 'Beverages',
    description:
      'Bright citrus refreshment served sparkling or still with balanced natural zest.',
    price: null,
    servingTemp: 'Chilled',
    dietary: 'Vegan Option',
    flavourProfile: 'Zesty, crisp, lightly tangy citrus with cooling mint aroma',
    bestPairedWith: 'Margherita Pizza or Pasta',
    allergens: 'Naturally dairy-free and gluten-free',
    ingredients: [
      'Freshly squeezed lime juice (25–30 ml)',
      'Simple sugar syrup or honey (adjust sweet/salted balance)',
      'Pinch of rock salt (black salt) and roasted cumin optional',
      'Chilled sparkling soda or filtered still water',
      'Fresh mint leaves, lime wheel, and ice cubes',
    ],
    requirements: [
      'Manual citrus press and sharp paring knife with cutting board',
      'Muddler for fresh mint leaves',
      'Chilled highball glass and bar stirrer',
    ],
    prepTime: '2–3 min',
    servingNote: 'Served sparkling or still over ice garnished with a lime wheel.',
  },
  {
    id: 'bev-milkshakes',
    name: 'Milkshakes',
    category: 'Beverages',
    description:
      'Creamy classic blended shakes prepared in rotating café favourite flavours.',
    price: null,
    servingTemp: 'Chilled',
    dietary: 'Vegetarian',
    flavourProfile: 'Thick, velvety, dessert-like chilled richness',
    bestPairedWith: 'French Fries or Burgers',
    allergens: 'Contains dairy',
    ingredients: [
      'Chilled whole milk (150–180 ml)',
      'Rich dairy ice cream scoops (vanilla, chocolate, or berry base)',
      'Flavouring syrup, cocoa, or fresh fruit puree',
      'Optional whipped cream crown and crushed garnish',
    ],
    requirements: [
      'Heavy-duty milkshake blender / spindle mixer',
      'Deep freezer held at -18°C for firm ice cream scoops',
      'Tall chilled glass (350 ml), ice cream scoop, and wide straw',
    ],
    prepTime: '4–5 min',
    servingNote: 'Blended briefly to stay thick and velvety without over-melting.',
  },
  {
    id: 'bev-refreshing',
    name: 'Refreshing Drinks',
    category: 'Beverages',
    description:
      'Seasonal iced coolers and botanical infusions curated for relaxed café moments.',
    price: null,
    servingTemp: 'Chilled',
    dietary: 'Vegan Option',
    flavourProfile: 'Light, floral, fruit-forward and sparklingly refreshing',
    bestPairedWith: 'Assorted Café Bites or Sandwiches',
    allergens: 'Confirm fruit or syrup ingredients at the counter',
    ingredients: [
      'Chilled brewed herbal tea or fruit cooler concentrate',
      'Fresh seasonal citrus, berries, cucumber, or mint leaves',
      'Light sweetener or natural honey',
      'Chilled sparkling water and clear ice cubes',
    ],
    requirements: [
      'Tea steeping carafe and fine-mesh strainer',
      'Beverage shaker or stirring spoon',
      'Chilled 350 ml glassware with garnish tongs',
    ],
    prepTime: '3–5 min',
    servingNote: 'Served cold with crisp botanical garnish.',
  },

  // FOOD
  {
    id: 'food-pizza',
    name: 'Margherita Pizza',
    category: 'Food',
    description:
      'Hand-stretched artisan crust finished with tomato sauce, melted cheese, and fresh herbs.',
    image: BRAND_ASSETS.artisanPizza,
    imagePosition: 'object-center',
    imageAlt: 'Freshly baked artisan Margherita pizza on a handcrafted walnut board',
    price: null,
    highlight: true,
    popular: true,
    servingTemp: 'Hot',
    dietary: 'Vegetarian',
    flavourProfile: 'Crisp smoky crust, bright ruby tomato, creamy mozzarella and basil',
    bestPairedWith: 'Cold Coffee or Fresh Lime',
    allergens: 'Contains wheat gluten and dairy cheese',
    ingredients: [
      'Fermented artisan pizza dough ball (220–250g)',
      'Crushed plum tomato sauce seasoned with sea salt and garlic',
      'Fresh mozzarella cheese torn into even pieces',
      'Fresh sweet basil leaves',
      'Extra-virgin olive oil drizzle and dusting semolina',
    ],
    requirements: [
      'High-heat deck or stone pizza oven (250–320°C+)',
      'Dough proofing boxes for slow cold fermentation',
      'Wooden or perforated metal pizza peel',
      'Stainless steel dough bench, sauce ladle, and pizza wheel cutter',
      'Wooden serving board for presentation',
    ],
    prepTime: '12–15 min',
    servingNote: 'Baked until crust blisters golden, finished with fresh basil and olive oil.',
  },
  {
    id: 'food-sandwiches',
    name: 'Sandwiches',
    category: 'Food',
    description:
      'Toasted and fresh-pressed café sandwiches built with balanced savoury fillings.',
    price: null,
    servingTemp: 'Warm',
    dietary: 'Vegetarian',
    flavourProfile: 'Golden crisp bread, herb aroma, balanced savoury crunch',
    bestPairedWith: 'Cafe Latte or Americano',
    allergens: 'Contains gluten; may contain dairy or pesto nuts depending on filling',
    ingredients: [
      'Freshly baked artisan loaf slices, focaccia, or sourdough bread',
      'Herb butter, pesto, or house garlic spread',
      'Layered fillings (roasted vegetables, paneer/cheese, or fresh greens)',
      'Sliced tomatoes, cucumber, crisp lettuce, and black pepper seasoning',
    ],
    requirements: [
      'Commercial panini press or contact grill (180–200°C)',
      'Serrated bread knife and sanitary prep cutting board',
      'Palette spreader for dressings and tongs for plating',
      'Ceramic serving plate lined with crisp parchment',
    ],
    prepTime: '6–8 min',
    servingNote: 'Served warm and crisply pressed, sliced diagonally.',
  },
  {
    id: 'food-burgers',
    name: 'Burgers',
    category: 'Food',
    description:
      'Hearty café-style burgers stacked on soft toasted buns with crisp accompaniments.',
    price: null,
    popular: true,
    servingTemp: 'Hot',
    dietary: 'Vegetarian',
    flavourProfile: 'Toasted buttery bun, savoury seared patty, creamy tangy crunch',
    bestPairedWith: 'French Fries and Iced Latte',
    allergens: 'Contains gluten, dairy, and sesame on bun',
    ingredients: [
      'Soft brioche or sesame burger bun lightly buttered',
      'Seasoned grilled vegetable or signature café patty',
      'Sliced cheddar cheese melted warm over patty',
      'Crisp lettuce, ripe tomato slice, pickled gherkins, and onion rings',
      'House herb mayo or smoky burger dressing',
    ],
    requirements: [
      'Flat-top griddle or commercial grill for even searing',
      'Spatula, melting dome lid, and butter brush',
      'Clean assembly station and bamboo burger picks',
      'Pre-warmed serving platter',
    ],
    prepTime: '8–12 min',
    servingNote: 'Served immediately after toasting buns so edges stay crisp.',
  },
  {
    id: 'food-pasta',
    name: 'Pasta',
    category: 'Food',
    description:
      'Comforting bowls tossed in creamy or classic herb tomato sauces, served warm.',
    price: null,
    servingTemp: 'Hot',
    dietary: 'Vegetarian',
    flavourProfile: 'Rich garlic-herb warmth coating tender al dente pasta',
    bestPairedWith: 'Garlic Bread or Fresh Lime',
    allergens: 'Contains wheat gluten and dairy',
    ingredients: [
      'Quality durum wheat pasta (penne, fettuccine, or fusilli)',
      'Rich cream sauce or slow-simmered garlic tomato sauce',
      'Minced garlic, olive oil, butter, and mixed Italian herbs',
      'Grated aged cheese, fresh parsley, and cracked black pepper',
    ],
    requirements: [
      'Deep boiling pot with salted water and colander strainer',
      'Sauté skillet and gas/induction burner',
      'Kitchen tongs for tossing pasta with reserved starchy water',
      'Pre-warmed wide pasta bowl',
    ],
    prepTime: '12–16 min',
    servingNote: 'Tossed directly in sauce for a glossy coating and served piping hot.',
  },
  {
    id: 'food-specialities',
    name: 'Café Specialities',
    category: 'Food',
    description:
      'Kitchen favourites prepared for unhurried meals and shared table moments.',
    price: null,
    servingTemp: 'Hot',
    dietary: 'Vegetarian',
    flavourProfile: 'Rotating seasonal savoury plates crafted to complement café drinks',
    bestPairedWith: 'Refreshing Drinks or Cafe Latte',
    allergens: 'Varies by seasonal dish — please ask at the café',
    ingredients: [
      'Seasonal fresh produce and quality pantry grains',
      'Artisan breads, herb marinades, and balanced café sauces',
      'Fresh aromatic garnishes, micro-herbs, and cold-pressed oils',
    ],
    requirements: [
      'Well-equipped commercial sauté and oven station',
      'Temperature-controlled cold prep refrigerator (2–4°C)',
      'Standardized recipe portioning tools and clean plating ware',
    ],
    prepTime: '12–18 min',
    servingNote: 'Prepared fresh to order per outlet seasonal menu.',
  },

  // SNACKS
  {
    id: 'snack-fries',
    name: 'French Fries',
    category: 'Snacks',
    description:
      'Golden crisp potato fries seasoned simply for sharing over lively conversation.',
    price: null,
    popular: true,
    servingTemp: 'Hot',
    dietary: 'Vegan Option',
    flavourProfile: 'Light airy interior inside a crisp golden salted shell',
    bestPairedWith: 'Cold Coffee or Milkshakes',
    allergens: 'Confirm fryer oil and dip preferences on request',
    ingredients: [
      'Straight-cut starchy potatoes (uniform baton cut)',
      'Neutral high-smoke-point cooking oil',
      'Fine sea salt (optional peri-peri or herb seasoning blend)',
      'Side accompaniment of tomato ketchup or garlic dip',
    ],
    requirements: [
      'Temperature-controlled deep fryer or air fryer (175–185°C)',
      'Wire strainer basket and absorbent draining rack',
      'Stainless steel tossing bowl for immediate seasoning',
      'Lined snack basket and ramekin for dip',
    ],
    prepTime: '6–8 min',
    servingNote: 'Drained cleanly and tossed in salt while piping hot for crunch.',
  },
  {
    id: 'snack-garlic-bread',
    name: 'Garlic Bread',
    category: 'Snacks',
    description:
      'Warm oven-toasted bread brushed with aromatic garlic butter and garden herbs.',
    price: null,
    servingTemp: 'Hot',
    dietary: 'Vegetarian',
    flavourProfile: 'Fragrant roasted garlic butter with crisp golden herb edges',
    bestPairedWith: 'Pasta or Cappuccino',
    allergens: 'Contains wheat gluten and dairy',
    ingredients: [
      'Fresh baguette or rustic sourdough slices',
      'Softened salted butter blended with minced fresh garlic',
      'Finely chopped parsley, oregano, and mild chili flakes',
      'Optional grated mozzarella topping for cheese garlic bread',
    ],
    requirements: [
      'Baking oven or salamander broiler (190–200°C)',
      'Pastry brush and parchment-lined baking tray',
      'Serrated bread knife and warm wooden serving board',
    ],
    prepTime: '7–10 min',
    servingNote: 'Served golden around the edges while warm and fragrant.',
  },
  {
    id: 'snack-nachos',
    name: 'Nachos',
    category: 'Snacks',
    description:
      'Crisp tortilla chips served warm with savoury toppings and fresh dips.',
    price: null,
    servingTemp: 'Warm',
    dietary: 'Vegetarian',
    flavourProfile: 'Crunchy toasted corn, warm melted cheese, and bright zesty salsa',
    bestPairedWith: 'Iced Latte or Mocha',
    allergens: 'Contains dairy cheese (confirm vegan dip option on request)',
    ingredients: [
      'Crispy golden corn tortilla chips',
      'Warm cheese sauce or grated melting cheddar blend',
      'Fresh chopped tomato salsa, diced onions, and sliced jalapeños',
      'Black olives, fresh coriander, and optional sour cream dip',
    ],
    requirements: [
      'Oven or salamander grill to melt cheese evenly',
      'Oven-safe wide platter or sharing tray',
      'Small ramekins for cold salsa and cream dips',
    ],
    prepTime: '6–8 min',
    servingNote: 'Assembled just before serving so chips stay crisp.',
  },
  {
    id: 'snack-other',
    name: 'Assorted Café Bites',
    category: 'Snacks',
    description:
      'Light shareable plates designed to pair comfortably alongside coffee or coolers.',
    price: null,
    servingTemp: 'Warm',
    dietary: 'Vegetarian',
    flavourProfile: 'Balanced savoury textures curated for easy table sharing',
    bestPairedWith: 'Refreshing Drinks or Americano',
    allergens: 'Ask our team regarding specific seasonal bite selections',
    ingredients: [
      'Savoury pastry shells, crisps, roasted bites, or marinated skewers',
      'Fresh dipping sauces and herb chutneys',
      'Seasonal garden garnish',
    ],
    requirements: [
      'Convection oven or flat griddle for crisping',
      'Multi-section sharing platter and clean serving tongs',
      'Sauce ramekins chilled or warmed per pairing',
    ],
    prepTime: '8–12 min',
    servingNote: 'Ideal for pairing with afternoon coffee or small groups.',
  },

  // DESSERTS
  {
    id: 'dessert-chocolate-cake',
    name: 'Chocolate Cake',
    category: 'Desserts',
    description:
      'Decadent layered dark chocolate sponge finished with glossy ganache and fine cocoa.',
    image: BRAND_ASSETS.chocolateCake,
    imagePosition: 'object-center',
    imageAlt: 'Rich layered dark chocolate truffle cake slice on a matte ivory plate',
    price: null,
    highlight: true,
    popular: true,
    servingTemp: 'Fresh',
    dietary: 'Egg / Veg Option',
    flavourProfile: 'Deep bittersweet dark cocoa, velvety truffle ganache, moist sponge',
    bestPairedWith: 'Cappuccino or Espresso',
    allergens: 'Contains gluten, dairy, and cocoa (confirm eggless availability)',
    ingredients: [
      'Moist Dutch-processed dark cocoa sponge layers',
      'Couverture dark chocolate (55–70% cocoa)',
      'Heavy whipping cream and unsalted butter for ganache',
      'Pure vanilla extract, eggs/eggless binder, and fine cocoa dusting',
    ],
    requirements: [
      'Convection baking oven (175°C) and layered cake tins',
      'Double boiler for gently melting chocolate ganache',
      'Chilled patisserie display case (4–6°C)',
      'Hot offset cake knife for clean slices, ivory plate, and dessert fork',
    ],
    prepTime: '2–3 min (to plate)',
    servingNote: 'Best enjoyed slightly tempered so the ganache softens gracefully.',
  },
  {
    id: 'dessert-brownies',
    name: 'Brownies',
    category: 'Desserts',
    description:
      'Dense, fudgy baked cocoa squares crafted to accompany hot espresso pours.',
    price: null,
    servingTemp: 'Warm',
    dietary: 'Egg / Veg Option',
    flavourProfile: 'Rich fudgy dark chocolate centre with delicate crackled crust',
    bestPairedWith: 'Espresso or Cold Coffee',
    allergens: 'Contains gluten and dairy; may contain walnuts on request',
    ingredients: [
      'Melted dark chocolate and unsalted butter',
      'Fine caster sugar and brown sugar for fudgy crackle',
      'Cocoa powder, sifted flour, pinch of sea salt, and vanilla',
      'Optional toasted walnuts or chocolate chunks',
    ],
    requirements: [
      'Parchment-lined square baking pan and convection oven (170°C)',
      'Mixing bowl and silicone spatula (avoid over-mixing)',
      'Microwave/oven for gentle warming before plating',
      'Dessert plate and optional scoop of vanilla ice cream',
    ],
    prepTime: '2–4 min (to warm & plate)',
    servingNote: 'Served warm for a soft, rich centre.',
  },
  {
    id: 'dessert-cheesecake',
    name: 'Cheesecake',
    category: 'Desserts',
    description:
      'Velvety chilled cheesecake resting atop a crisp buttery biscuit base.',
    price: null,
    servingTemp: 'Chilled',
    dietary: 'Vegetarian',
    flavourProfile: 'Silky tangy cream cheese over sweet toasted biscuit crunch',
    bestPairedWith: 'Espresso or Fresh Lime',
    allergens: 'Contains dairy and wheat gluten',
    ingredients: [
      'Crushed digestive biscuits combined with melted unsalted butter',
      'Full-fat cream cheese brought to room temperature',
      'Heavy cream, icing sugar, vanilla bean extract, and touch of lemon zest',
      'Optional berry compote or salted caramel topping',
    ],
    requirements: [
      'Springform cake pan and electric stand mixer for lump-free filling',
      'Refrigeration unit (2–4°C) for minimum 4–6 hour setting',
      'Warm dipped slicing knife and chilled dessert plate',
    ],
    prepTime: '2–3 min (to plate)',
    servingNote: 'Served chilled straight from the patisserie display.',
  },
  {
    id: 'dessert-pastries',
    name: 'Pastries',
    category: 'Desserts',
    description:
      'Delicate patisserie slices and freshly presented sweet treats rotating daily.',
    price: null,
    servingTemp: 'Fresh',
    dietary: 'Egg / Veg Option',
    flavourProfile: 'Light airy layers with balanced cream and seasonal sweetness',
    bestPairedWith: 'Cafe Latte or Mocha',
    allergens: 'Contains gluten and dairy; confirm daily nut/egg content',
    ingredients: [
      'Laminated butter dough or delicate sponge bases',
      'Whipped pastry cream, fruit curds, or chocolate glaze',
      'Dusting sugar, toasted nuts, or edible seasonal garnish',
    ],
    requirements: [
      'Temperature-controlled pastry refrigeration display',
      'Pastry tongs, cake lifter, and chilled stoneware plates',
      'Daily freshness rotation log',
    ],
    prepTime: '2 min (to plate)',
    servingNote: 'Presented fresh alongside hot coffee or chilled tea.',
  },
];

export const FEATURED_CATEGORY_SHOWCASE = [
  {
    category: 'Coffee' as MenuCategory,
    title: 'Signature Coffee',
    description: 'Espresso-led classics poured with care, aroma, and velvety texture.',
    image: BRAND_ASSETS.heroCafe,
    imagePosition: 'object-[64%_86%]',
    imageAlt: 'Warm cappuccino with latte art and golden croissant on a dark wood table',
  },
  {
    category: 'Beverages' as MenuCategory,
    title: 'Refreshing Beverages',
    description: 'Chilled cold coffees, iced lattes, citrus coolers, and creamy blends.',
    image: BRAND_ASSETS.icedCoffee,
    imagePosition: 'object-center',
    imageAlt: 'Artisanal iced latte swirling over clear ice with a brass straw',
  },
  {
    category: 'Food' as MenuCategory,
    title: 'Café Food',
    description: 'Freshly prepared pizzas, toasted sandwiches, burgers, pasta, and bites.',
    image: BRAND_ASSETS.artisanPizza,
    imagePosition: 'object-center',
    imageAlt: 'Wood-fired artisan Margherita pizza topped with melted mozzarella and fresh basil',
  },
  {
    category: 'Desserts' as MenuCategory,
    title: 'Delicious Desserts',
    description: 'Rich chocolate cakes, fudgy brownies, cheesecakes, and sweet pastries.',
    image: BRAND_ASSETS.chocolateCake,
    imagePosition: 'object-center',
    imageAlt: 'Slice of layered dark chocolate ganache cake beside a brushed gold fork',
  },
];
