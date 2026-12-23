export interface Product {
  id: string;
  slug: string;
  name: string;
  malayalamName: string;
  category: string;
  categorySlug: string;
  shortDescription: string;
  longDescription: string;
  image: string;
  benefits: string[];
  storageInstructions: string;
  preparationInstructions: string;
  availableWeights: string[];
  featured: boolean;
  tags: string[];
}

export const categories = [
  { slug: 'all', label: 'All Products' },
  { slug: 'jackfruit', label: 'Jackfruit' },
  { slug: 'banana', label: 'Banana' },
  { slug: 'vegetables', label: 'Vegetables' },
  { slug: 'tubers', label: 'Tubers & Roots' },
  { slug: 'spices', label: 'Spices' },
];

export const products: Product[] = [
  {
    id: '1',
    slug: 'tender-jack',
    name: 'Tender Jack',
    malayalamName: 'ഇടിയൻകക',
    category: 'Jackfruit',
    categorySlug: 'jackfruit',
    shortDescription: 'Fresh tender jackfruit, cleaned and ready to cook.',
    longDescription:
      'Vathani Tender Jack is harvested at the perfect stage of ripeness – young, firm and flavourful. Each pack is carefully cleaned and cut, saving you time in the kitchen. A beloved Kerala staple that transforms into curries, stir-fries and traditional thoran dishes.',
    image: 'https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=800&auto=format&fit=crop',
    benefits: [
      'Rich in dietary fibre',
      'Good source of Vitamin C',
      'Naturally cholesterol-free',
      'High in antioxidants',
    ],
    storageInstructions: 'Keep refrigerated at 2–4°C. Use within 3 days of opening.',
    preparationInstructions: 'Rinse thoroughly. Use directly in curries, stir-fries or boil for 15 minutes.',
    availableWeights: ['250g', '500g', '1kg'],
    featured: true,
    tags: ['jackfruit', 'fresh', 'vegetables'],
  },
  {
    id: '2',
    slug: 'raw-jack',
    name: 'Raw Jack',
    malayalamName: 'പച്ചക',
    category: 'Jackfruit',
    categorySlug: 'jackfruit',
    shortDescription: 'Raw jackfruit bulbs, cleaned and ready for curries.',
    longDescription:
      'Vathani Raw Jack brings the authentic taste of Kerala jackfruit to your kitchen. Packed with the firm, starchy bulbs of raw jackfruit, this product is perfect for traditional Kerala curries and chips.',
    image: 'https://images.unsplash.com/photo-1546548970-71785318a17b?w=800&auto=format&fit=crop',
    benefits: [
      'Excellent source of potassium',
      'Rich in complex carbohydrates',
      'Contains Vitamin B6',
      'Natural energy booster',
    ],
    storageInstructions: 'Store refrigerated. Best used within 2 days of opening.',
    preparationInstructions: 'Rinse well before use. Ideal for Kerala-style curry or chakka varuthathu.',
    availableWeights: ['250g', '500g'],
    featured: true,
    tags: ['jackfruit', 'raw', 'curry'],
  },
  {
    id: '3',
    slug: 'jackfruit-seed',
    name: 'Jackfruit Seed',
    malayalamName: 'ചക്കക്കുരു',
    category: 'Jackfruit',
    categorySlug: 'jackfruit',
    shortDescription: 'Nutritious jackfruit seeds, cleaned and packed fresh.',
    longDescription:
      'Jackfruit seeds are a hidden gem of Kerala cuisine. Vathani Jackfruit Seeds are packed fresh from select jackfruit, ready to boil, roast or add to curries. With 135 kcal per 100g, they are a wholesome and tasty snack.',
    image: 'https://images.unsplash.com/photo-1600410234154-7266b12d7d1b?w=800&auto=format&fit=crop',
    benefits: [
      '135 kcal per 100g',
      'Rich in complex carbohydrates & dietary fibre',
      'Contains Vitamins A, C and B',
      'Good source of calcium, zinc and phosphorous',
      'Contains lignans, isoflavones and saponins',
    ],
    storageInstructions: 'Refrigerate and use within 3 days.',
    preparationInstructions: 'Boil with salt for 20 minutes. Can also be roasted or added to curries.',
    availableWeights: ['200g', '400g'],
    featured: true,
    tags: ['jackfruit', 'seeds', 'nutritious', 'snack'],
  },
  {
    id: '4',
    slug: 'banana-stem',
    name: 'Banana Stem',
    malayalamName: 'വഴയ്ക്കൂമ്പ്',
    category: 'Banana',
    categorySlug: 'banana',
    shortDescription: 'Tender banana stem, cleaned and ready to cook.',
    longDescription:
      'Vathani Banana Stem is sourced from fresh banana plants and carefully cleaned to remove the fibrous outer layers. Known for its cooling and cleansing properties, banana stem is a traditional Kerala ingredient used in curries, stir-fries and juices.',
    image: 'https://images.unsplash.com/photo-1608040977626-e4c7c6b6f7d6?w=800&auto=format&fit=crop',
    benefits: [
      'Supports kidney health',
      'Rich in dietary fibre',
      'Natural detoxifier',
      'Contains iron and potassium',
    ],
    storageInstructions: 'Refrigerate at 2–4°C. Use within 2 days of opening.',
    preparationInstructions: 'Chop and soak in buttermilk for 10 minutes before cooking to prevent browning.',
    availableWeights: ['250g', '500g'],
    featured: true,
    tags: ['banana', 'stem', 'healthy'],
  },
  {
    id: '5',
    slug: 'banana',
    name: 'Banana',
    malayalamName: 'വഴതൊക്കാവ',
    category: 'Banana',
    categorySlug: 'banana',
    shortDescription: 'Fresh Kerala bananas, perfectly ripened.',
    longDescription:
      'Vathani brings you the finest Kerala bananas – sweet, firm and naturally ripened. Kerala is home to dozens of banana varieties and Vathani selects only the choicest fruits from trusted farmers.',
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=800&auto=format&fit=crop',
    benefits: [
      'Instant natural energy',
      'Rich in potassium',
      'Contains Vitamin B6',
      'Good source of dietary fibre',
    ],
    storageInstructions: 'Store at room temperature. Keep away from direct sunlight.',
    preparationInstructions: 'Ready to eat. Can be used in payasam, chips or other Kerala recipes.',
    availableWeights: ['500g', '1kg'],
    featured: false,
    tags: ['banana', 'fresh', 'fruit'],
  },
  {
    id: '6',
    slug: 'banana-flower',
    name: 'Banana Flower',
    malayalamName: 'വഴക്കൂമ്പ്',
    category: 'Banana',
    categorySlug: 'banana',
    shortDescription: 'Fresh banana blossom, cleaned and ready to cook.',
    longDescription:
      'The banana flower, also called banana blossom, is a prized ingredient in Kerala cooking. Vathani brings it to you pre-cleaned and ready for the pot – perfect for vazhaipoo thoran, curries or salads.',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop',
    benefits: [
      'Rich in antioxidants',
      'Supports hormonal balance',
      'High in dietary fibre',
      'Contains iron and potassium',
    ],
    storageInstructions: 'Refrigerate and use within 2 days.',
    preparationInstructions: 'Rinse thoroughly. Remove outer petals and chop finely. Soak in salted water before cooking.',
    availableWeights: ['200g', '400g'],
    featured: false,
    tags: ['banana', 'flower', 'blossom'],
  },
  {
    id: '7',
    slug: 'spinach',
    name: 'Spinach',
    malayalamName: 'ചീര',
    category: 'Vegetables',
    categorySlug: 'vegetables',
    shortDescription: 'Fresh Kerala spinach, hand-picked and cleaned.',
    longDescription:
      'Vathani Spinach is harvested fresh from the fields of Kerala, hand-picked at peak nutrition and gently cleaned before packing. Perfect for cheera thoran, stir-fries, soups and salads.',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=800&auto=format&fit=crop',
    benefits: [
      'Packed with iron and calcium',
      'Rich in Vitamins A, C and K',
      'High in antioxidants',
      'Supports eye health',
    ],
    storageInstructions: 'Refrigerate and use within 2 days of opening.',
    preparationInstructions: 'Rinse thoroughly. Use directly for stir-fries, dals or salads.',
    availableWeights: ['200g', '400g'],
    featured: true,
    tags: ['vegetables', 'greens', 'spinach'],
  },
  {
    id: '8',
    slug: 'green-pepper',
    name: 'Green Pepper',
    malayalamName: 'കുരുമുളക്',
    category: 'Spices',
    categorySlug: 'spices',
    shortDescription: 'Fresh Kerala green pepper on the vine.',
    longDescription:
      'Kerala is the spice capital of India, and green pepper is its most prized treasure. Vathani Green Pepper is sourced from farms in Wayanad and Idukki, delivered fresh on the vine for the most vibrant flavour.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&auto=format&fit=crop',
    benefits: [
      'Improves digestion',
      'Rich in antioxidants',
      'Anti-inflammatory properties',
      'Contains piperine for nutrient absorption',
    ],
    storageInstructions: 'Store in a cool, dry place or refrigerate to retain freshness.',
    preparationInstructions: 'Use whole in curries, marinate with meats, or crush fresh for seasoning.',
    availableWeights: ['100g', '250g', '500g'],
    featured: true,
    tags: ['spices', 'pepper', 'fresh'],
  },
  {
    id: '9',
    slug: 'colcasia',
    name: 'Colcasia',
    malayalamName: 'ചേമ്പ്',
    category: 'Tubers & Roots',
    categorySlug: 'tubers',
    shortDescription: 'Fresh colcasia (taro root), cleaned and trimmed.',
    longDescription:
      'Vathani Colcasia is a cherished Kerala root vegetable with a creamy texture and earthy flavour. Perfect for cheembu curry, puzhukku or chakka erissery.',
    image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=800&auto=format&fit=crop',
    benefits: [
      'Good source of dietary fibre',
      'Contains Vitamins C and B6',
      'Rich in magnesium and potassium',
      'Supports heart health',
    ],
    storageInstructions: 'Store in a cool, dry place. Refrigerate after cutting.',
    preparationInstructions: 'Peel, wash and cut before use. Boil or add to curries.',
    availableWeights: ['250g', '500g', '1kg'],
    featured: false,
    tags: ['tubers', 'taro', 'root vegetables'],
  },
  {
    id: '10',
    slug: 'sweet-potato',
    name: 'Sweet Potato',
    malayalamName: 'ബിതൊക്കൊ',
    category: 'Tubers & Roots',
    categorySlug: 'tubers',
    shortDescription: 'Fresh Kerala sweet potato, full of natural sweetness.',
    longDescription:
      'Vathani Sweet Potato is harvested fresh from Kerala farms, bringing you a naturally sweet and nutritious tuber. Excellent for boiling, roasting or making Kerala-style sweet potato curry.',
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=800&auto=format&fit=crop',
    benefits: [
      'Rich in beta-carotene (Vitamin A)',
      'High in dietary fibre',
      'Natural source of energy',
      'Contains antioxidants',
    ],
    storageInstructions: 'Store in a cool, dry place away from direct sunlight.',
    preparationInstructions: 'Boil, roast or add to curries. Can also be enjoyed baked.',
    availableWeights: ['250g', '500g', '1kg'],
    featured: false,
    tags: ['tubers', 'sweet potato', 'root vegetables'],
  },
  {
    id: '11',
    slug: 'great-yam',
    name: 'Great Yam',
    malayalamName: 'കാച്ചിൽ',
    category: 'Tubers & Roots',
    categorySlug: 'tubers',
    shortDescription: 'Traditional Kerala yam, cleaned and ready to cook.',
    longDescription:
      'The Great Yam or Chena is one of the most beloved tubers of Kerala cuisine. Vathani delivers it fresh-cut and cleaned – ready for the classic kaachil puzhukku or mezhukkupuratti.',
    image: 'https://images.unsplash.com/photo-1612542023963-d79e09769e9b?w=800&auto=format&fit=crop',
    benefits: [
      'Excellent source of complex carbohydrates',
      'Rich in dietary fibre',
      'Contains Vitamin B6',
      'Good source of potassium',
    ],
    storageInstructions: 'Store in a cool, dry place. Refrigerate after cutting.',
    preparationInstructions: 'Peel carefully (use gloves), rinse, and boil or add to curries.',
    availableWeights: ['250g', '500g', '1kg'],
    featured: false,
    tags: ['tubers', 'yam', 'traditional'],
  },
  {
    id: '12',
    slug: 'tapioca',
    name: 'Tapioca',
    malayalamName: 'കപ്പ',
    category: 'Tubers & Roots',
    categorySlug: 'tubers',
    shortDescription: 'Fresh Kerala tapioca – the ultimate comfort food.',
    longDescription:
      'Kappa (tapioca) and fish curry is an iconic Kerala combination. Vathani brings you fresh, peeled and cut tapioca – ready for the pot. A staple of Kerala households and a source of pure comfort.',
    image: 'https://images.unsplash.com/photo-1575450379569-93a92943ae67?w=800&auto=format&fit=crop',
    benefits: [
      'Good source of carbohydrates',
      'Naturally gluten-free',
      'Easy to digest',
      'Rich in resistant starch',
    ],
    storageInstructions: 'Refrigerate and use within 2 days.',
    preparationInstructions: 'Rinse well, boil with salt until tender (25–30 min). Serve with fish curry or coconut chutney.',
    availableWeights: ['250g', '500g', '1kg'],
    featured: true,
    tags: ['tubers', 'tapioca', 'kappa', 'staple'],
  },
];

export const getFeaturedProducts = () => products.filter((p) => p.featured);
export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const getProductsByCategory = (categorySlug: string) =>
  categorySlug === 'all' ? products : products.filter((p) => p.categorySlug === categorySlug);
export const getRelatedProducts = (product: Product, count = 4) =>
  products.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, count);
