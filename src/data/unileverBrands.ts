import { BrandReference, ProductCategory } from '../types';

export const UNILEVER_CATEGORIES: ProductCategory[] = [
  'Foods & Nutrition',
  'Ice Cream',
  'Home Care',
  'Personal Care',
  'Hair Care',
  'Premium / Wellness'
];

export const UNILEVER_BRANDS: BrandReference[] = [
  // --- FOODS & NUTRITION ---
  {
    id: 'knorr',
    name: 'Knorr',
    category: 'Foods & Nutrition',
    subCategories: ['Sauces', 'Soups', 'Stock Cubes', 'Seasoning'],
    tagline: 'Flavour that brings people together',
    geographicFootprint: 'Global, strong in India, Europe, Latin America, North America',
    primaryMarkets: ['India', 'United Kingdom', 'Germany', 'United States', 'Brazil', 'South Africa'],
    keyStrengths: 'Culinary enhancement, accessible meal hacks, rich savory bases, authentic global flavors',
    toneDescription: 'Warm, culinary, encouraging, family-centric, appetizing, everyday gourmet'
  },
  {
    id: 'hellmanns',
    name: "Hellmann's",
    category: 'Foods & Nutrition',
    subCategories: ['Mayonnaise', 'Ketchup', 'Dressings'],
    tagline: 'Bring out the best',
    geographicFootprint: 'Global (US, UK, Europe, Latin America) — world’s best-selling mayonnaise',
    primaryMarkets: ['United States', 'United Kingdom', 'Canada', 'Brazil', 'Argentina', 'Germany'],
    keyStrengths: 'Creamy texture, food waste reduction ("Make Taste Not Waste"), BBQ and sandwich hero',
    toneDescription: 'Upbeat, delicious, resourceful, conversational, foodie-forward'
  },
  {
    id: 'horlicks',
    name: 'Horlicks',
    category: 'Foods & Nutrition',
    subCategories: ['Malted Milk Drink', 'Nutritional Powders'],
    tagline: 'Taller, Stronger, Sharper',
    geographicFootprint: 'Major in India, South Asia, global ex-UK',
    primaryMarkets: ['India', 'Bangladesh', 'Sri Lanka', 'Malaysia'],
    keyStrengths: 'Child growth, maternal nutrition, academic stamina, trusted generational wellness',
    toneDescription: 'Nurturing, scientifically grounded, encouraging, empowering parental trust'
  },
  {
    id: 'kissan',
    name: 'Kissan',
    category: 'Foods & Nutrition',
    subCategories: ['Ketchup', 'Squash', 'Jam'],
    tagline: 'Real fruit and tomato goodness',
    geographicFootprint: 'India-specific, large domestic player',
    primaryMarkets: ['India'],
    keyStrengths: 'School lunchboxes, crispy snacks accompaniment, sweet jams, nostalgic fruit squashes',
    toneDescription: 'Playful, joyful, family snack-time, colorful, comforting Indian staple'
  },
  {
    id: 'bru',
    name: 'Bru',
    category: 'Foods & Nutrition',
    subCategories: ['Instant Coffee', 'Filter Coffee'],
    tagline: 'A great day starts with Bru',
    geographicFootprint: 'India domestic market leader in coffee',
    primaryMarkets: ['India'],
    keyStrengths: 'Aromatic chicory blends, South Indian filter coffee heritage, instant warm bonding',
    toneDescription: 'Cozy, aromatic, relatable, conversation starter, morning ritual'
  },
  {
    id: 'brooke_bond',
    name: 'Brooke Bond (Red Label / Taj Mahal)',
    category: 'Foods & Nutrition',
    subCategories: ['Tea', 'Chai blends'],
    tagline: 'Swad Apnepann Ka (Togetherness in every sip)',
    geographicFootprint: 'India, Nepal, Indonesia',
    primaryMarkets: ['India', 'Nepal', 'Indonesia'],
    keyStrengths: 'Social harmony, heartfelt conversations, warm hospitality, robust CTC tea blends',
    toneDescription: 'Deeply emotional, unifying, warm, traditional yet progressive, communal'
  },

  // --- ICE CREAM (HEARTBRAND FAMILY) ---
  {
    id: 'walls_kwality',
    name: "Wall's / Kwality Wall's",
    category: 'Ice Cream',
    subCategories: ['Ice Cream', 'Frozen Desserts', 'Cornetto', 'Paddle Pop / Feast'],
    tagline: 'Goodbye serious, hello joy',
    geographicFootprint: 'India (as Kwality Wall’s) plus 40+ countries under Heartbrand family names',
    primaryMarkets: ['India', 'United Kingdom', 'Indonesia', 'Turkey', 'Thailand', 'Italy'],
    keyStrengths: 'Impulse street treats, sharing tubs, spontaneous smiles, youthful romance (Cornetto)',
    toneDescription: 'Joyful, vibrant, refreshing, cheeky, spontaneous, mood-lifting'
  },
  {
    id: 'magnum',
    name: 'Magnum',
    category: 'Ice Cream',
    subCategories: ['Premium Ice Cream Bars', 'Tubs', 'Pralines'],
    tagline: 'True to pleasure',
    geographicFootprint: 'Global, ~1 billion units sold annually',
    primaryMarkets: ['United States', 'United Kingdom', 'Germany', 'France', 'India', 'Australia', 'Brazil'],
    keyStrengths: 'Crackling Belgian chocolate shell, velvety ice cream, decadent adult indulgence',
    toneDescription: 'Sophisticated, sensual, luxurious, unapologetically indulgent, high fashion'
  },
  {
    id: 'ben_and_jerrys',
    name: "Ben & Jerry's",
    category: 'Ice Cream',
    subCategories: ['Super Premium Pints', 'Non-Dairy Pints', 'Scoop Shops'],
    tagline: 'Peace, Love & Ice Cream',
    geographicFootprint: 'US-leading, sold in 33 countries (strong in US, UK, Europe; weak in India)',
    primaryMarkets: ['United States', 'United Kingdom', 'Netherlands', 'Germany', 'Canada', 'Australia'],
    keyStrengths: 'Chunky euphoric mix-ins, social activism, quirky naming, values-led storytelling',
    toneDescription: 'Irreverent, quirky, socially conscious, bold, humorous, community-first'
  },

  // --- HOME CARE ---
  {
    id: 'surf_excel',
    name: 'Surf / Surf Excel',
    category: 'Home Care',
    subCategories: ['Laundry Detergent', 'Stain Eraser Liquids', 'Matic Powders'],
    tagline: 'Dirt Is Good / Daag Acche Hain (Smells that good)',
    geographicFootprint: 'Global; Surf Excel is dominant in India, Pakistan, Bangladesh, Sri Lanka',
    primaryMarkets: ['India', 'United Kingdom', 'Pakistan', 'Bangladesh', 'Sri Lanka'],
    keyStrengths: 'Tough stain removal in 1 wash, values-driven kindness storytelling, laundry efficacy',
    toneDescription: 'Heartwarming, empathetic, empowering child curiosity, reassuring, optimistic'
  },
  {
    id: 'omo',
    name: 'OMO',
    category: 'Home Care',
    subCategories: ['Laundry Detergents', 'Liquid Capsules'],
    tagline: 'Dirt Is Good',
    geographicFootprint: 'Major in Brazil, South Africa, Turkey, Chile, Australia, Southeast Asia, Netherlands, Nordics',
    primaryMarkets: ['Brazil', 'South Africa', 'Australia', 'Turkey', 'Chile', 'Netherlands', 'Indonesia'],
    keyStrengths: 'Play-based learning, active outdoor freedom, advanced enzyme stain technology',
    toneDescription: 'Active, liberating, family empowerment, environmentally progressive, punchy'
  },
  {
    id: 'sunlight',
    name: 'Sunlight',
    category: 'Home Care',
    subCategories: ['Dishwashing Liquid', 'Laundry Soap Bars'],
    tagline: 'Made for more',
    geographicFootprint: 'Global, one of Unilever’s €1 billion brands',
    primaryMarkets: ['South Africa', 'Indonesia', 'Sri Lanka', 'Vietnam', 'Canada'],
    keyStrengths: 'Real lime power, degreasing speed, economical household trust',
    toneDescription: 'Hardworking, cheerful, zesty, clean, everyday household hero'
  },
  {
    id: 'radiant_rin',
    name: 'Radiant / Rin',
    category: 'Home Care',
    subCategories: ['Laundry Detergent', 'Fabric Whitener'],
    tagline: 'A bolt of brilliance can start with everyday laundry',
    geographicFootprint: 'Rin is major in India; Radiant in Australia, New Zealand',
    primaryMarkets: ['India', 'Australia', 'New Zealand'],
    keyStrengths: 'Dazzling whites, crisp workplace confidence, affordable brightness',
    toneDescription: 'Aspirational, crisp, sharp, confidence-boosting, determined'
  },
  {
    id: 'wheel',
    name: 'Wheel',
    category: 'Home Care',
    subCategories: ['Detergent Powder', 'Laundry Bars'],
    tagline: 'Mass-market freshness and lemon cleanliness',
    geographicFootprint: 'India, Bangladesh — large-volume mass-market brand',
    primaryMarkets: ['India', 'Bangladesh'],
    keyStrengths: 'Economical volume laundry, lemon & flower freshness for rural/semi-urban households',
    toneDescription: 'Grounded, friendly, value-centric, household harmony'
  },
  {
    id: 'domestos_vim',
    name: 'Domestos / Vim',
    category: 'Home Care',
    subCategories: ['Bleach', 'Surface Cleaner', 'Dishwash Liquid / Bar', 'Toilet Disinfectant'],
    tagline: 'Unstoppable / Vim 100 Lemon Power',
    geographicFootprint: 'World’s #1 disinfectant (45+ countries); sold as Vim in India (dish & surface)',
    primaryMarkets: ['United Kingdom', 'India', 'South Africa', 'Poland', 'Russia', 'Netherlands'],
    keyStrengths: 'Germ kill, stubborn burnt grease removal, total hygiene barrier',
    toneDescription: 'Definitive, powerful, reassuringly germ-free, relentless against grime'
  },
  {
    id: 'comfort',
    name: 'Comfort',
    category: 'Home Care',
    subCategories: ['Fabric Softener', 'Conditioner', 'Scent Boosters'],
    tagline: 'Next level fresh',
    geographicFootprint: 'Global footprint across Europe, Asia, Latin America',
    primaryMarkets: ['United Kingdom', 'India', 'China', 'Indonesia', 'Brazil', 'Vietnam'],
    keyStrengths: 'All-day botanical fragrance, clothing softness, fiber defense',
    toneDescription: 'Sensory, gentle, luxurious, comforting, uplifting fabric care'
  },
  {
    id: 'cif',
    name: 'Cif',
    category: 'Home Care',
    subCategories: ['Cream Surface Cleaner', 'Multipurpose Sprays'],
    tagline: 'More than just clean',
    geographicFootprint: 'Global presence across 50+ countries',
    primaryMarkets: ['United Kingdom', 'France', 'Italy', 'Brazil', 'Turkey', 'Middle East'],
    keyStrengths: 'Micro-crystal cleaning, restoring surfaces to showroom shine, kitchen & bath renewal',
    toneDescription: 'Satisfying, transformative, aesthetic cleanliness, modern home-proud'
  },

  // --- PERSONAL CARE ---
  {
    id: 'rexona_degree_sure',
    name: 'Rexona / Degree / Sure',
    category: 'Personal Care',
    subCategories: ['Antiperspirant', 'Deodorant Sprays', 'Roll-ons', 'Sticks'],
    tagline: 'It won’t let you down',
    geographicFootprint: 'World’s best-selling antiperspirant brand (€2B+ turnover); Degree in US/CA, Sure in UK/IE/IN, Rexona in LATAM/EU/APAC',
    primaryMarkets: ['Brazil', 'United States', 'United Kingdom', 'India', 'Australia', 'Germany', 'Indonesia'],
    keyStrengths: 'Motion-activated sweat & odor protection, high athletic performance, endurance',
    toneDescription: 'Energetic, confident, athletic, reliable under pressure, dynamic'
  },
  {
    id: 'axe_lynx',
    name: 'Axe / Lynx',
    category: 'Personal Care',
    subCategories: ['Body Spray', 'Deodorant', 'Shower Gel', 'Fragrance'],
    tagline: 'The power of a fragrance',
    geographicFootprint: 'World’s #1 men’s fragrance brand (90+ countries; Lynx in UK/IE/AU)',
    primaryMarkets: ['United States', 'United Kingdom', 'Germany', 'Brazil', 'India', 'Australia', 'Mexico'],
    keyStrengths: 'Bold long-lasting scents, modern masculinity, attraction, viral humor',
    toneDescription: 'Edgy, witty, confident, magnetic, playful, Gen-Z attuned'
  },
  {
    id: 'dove',
    name: 'Dove',
    category: 'Personal Care',
    subCategories: ['Beauty Bars', 'Body Wash', 'Hair Care', 'Deodorant', 'Body Lotions'],
    tagline: 'Change beauty into a positive experience',
    geographicFootprint: 'Global (€6B+ revenue), #1 dermatologist-recommended in US & Canada',
    primaryMarkets: ['United States', 'India', 'United Kingdom', 'Brazil', 'Germany', 'China', 'Canada'],
    keyStrengths: '1/4 moisturizing cream, Real Beauty advocacy, self-esteem projects, gentle nourishment',
    toneDescription: 'Authentic, compassionate, uplifting, gentle, body-positive, scientific yet caring'
  },
  {
    id: 'dove_men',
    name: 'Dove Men+Care',
    category: 'Personal Care',
    subCategories: ['Men Body Wash', 'Antiperspirant', 'Face Care'],
    tagline: 'Care makes all the difference',
    geographicFootprint: 'Global, strong in North America, Europe, Latin America',
    primaryMarkets: ['United States', 'United Kingdom', 'Brazil', 'Germany', 'Canada'],
    keyStrengths: 'Skin comfort without irritation, paternal care, championing modern caring men',
    toneDescription: 'Modern, empathetic, mature, grounded, caring, strong'
  },
  {
    id: 'lifebuoy',
    name: 'Lifebuoy',
    category: 'Personal Care',
    subCategories: ['Hygiene Soap', 'Handwash', 'Sanitizer', 'Body Wash'],
    tagline: 'We help parents ensure their kids fall ill less often',
    geographicFootprint: 'World’s #1 hygiene soap brand (100+ countries, deep India heritage)',
    primaryMarkets: ['India', 'Indonesia', 'Pakistan', 'Bangladesh', 'Vietnam', 'South Africa'],
    keyStrengths: '100% germ protection in 10 seconds, public health handwashing education',
    toneDescription: 'Vigilant, proactive, protective, parental, health-focused, community guardian'
  },
  {
    id: 'lux',
    name: 'LUX',
    category: 'Personal Care',
    subCategories: ['Beauty Bars', 'Fragrance Body Washes'],
    tagline: 'Empowering women to find strength in their beauty',
    geographicFootprint: 'Global, major India and Southeast Asia presence',
    primaryMarkets: ['India', 'Indonesia', 'Brazil', 'China', 'Thailand', 'Middle East'],
    keyStrengths: 'Fine floral perfume oils, glamorous lather, affordable everyday luxury',
    toneDescription: 'Glamorous, alluring, feminine, celebratory, sensorial'
  },
  {
    id: 'pepsodent',
    name: 'Pepsodent',
    category: 'Personal Care',
    subCategories: ['Toothpaste', 'Toothbrushes'],
    tagline: 'Your family’s ultimate oral care protector',
    geographicFootprint: 'Global ex-US, strong India & Southeast Asia presence',
    primaryMarkets: ['India', 'Indonesia', 'Vietnam', 'Chile'],
    keyStrengths: 'Germicheck 12-hour anti-germ barrier, gum health, family cavity defense',
    toneDescription: 'Clinical, protective, family-friendly, reassuring, dependable'
  },
  {
    id: 'closeup',
    name: 'Closeup',
    category: 'Personal Care',
    subCategories: ['Gel Toothpaste', 'Mouthwash'],
    tagline: 'Giving people the confidence to get close',
    geographicFootprint: 'Global ex-US, strong India, Southeast Asia & Latin America presence',
    primaryMarkets: ['India', 'Brazil', 'Indonesia', 'Nigeria', 'Philippines'],
    keyStrengths: 'Red hot clove & zinc freshness, sparkling gel, romantic proximity',
    toneDescription: 'Bold, electric, youthful, romantic, confident, fresh'
  },
  {
    id: 'vaseline',
    name: 'Vaseline',
    category: 'Personal Care',
    subCategories: ['Petroleum Jelly', 'Body Lotions', 'Lip Therapy', 'Gluta-Hya Serums'],
    tagline: 'Everyone, everywhere deserves healthy, beautiful skin',
    geographicFootprint: 'Global iconic multi-category brand (US, India, UK, Southeast Asia, Middle East)',
    primaryMarkets: ['India', 'United States', 'Thailand', 'United Kingdom', 'South Africa', 'Indonesia'],
    keyStrengths: 'Skin barrier repair, deep moisture restoration, slugging skincare trends, sun defense',
    toneDescription: 'Healing, restorative, inclusive, dermatological, comforting, universal'
  },
  {
    id: 'glow_and_lovely',
    name: 'Glow & Lovely',
    category: 'Personal Care',
    subCategories: ['Face Creams', 'Face Washes', 'Sun Protection'],
    tagline: 'Glow and career empowerment',
    geographicFootprint: 'India, Malaysia, Indonesia, Singapore — major South/Southeast Asia brand',
    primaryMarkets: ['India', 'Bangladesh', 'Indonesia', 'Malaysia', 'Singapore'],
    keyStrengths: 'Multivitamin skin glow, even tone, career scholarship programs for women',
    toneDescription: 'Aspirational, empowering, radiant, supportive of personal achievement'
  },
  {
    id: 'lakme',
    name: 'Lakmé',
    category: 'Personal Care',
    subCategories: ['Color Cosmetics', 'Skin Care', 'Fashion Week Salon Services'],
    tagline: 'Reinventing Indian beauty',
    geographicFootprint: 'India — major domestic beauty brand, undisputed market leader',
    primaryMarkets: ['India'],
    keyStrengths: 'Fashion Week runway trends, makeup curated for diverse Indian skin tones',
    toneDescription: 'Chic, trendsetting, bold, fashionable, proudly Indian yet cosmopolitan'
  },

  // --- HAIR CARE ---
  {
    id: 'tresemme',
    name: 'TRESemmé',
    category: 'Hair Care',
    subCategories: ['Shampoo', 'Conditioner', 'Keratin Smooth Serums', 'Heat Protectants'],
    tagline: 'Used by professionals',
    geographicFootprint: '20+ countries including India, US, UK, Brazil, Australia',
    primaryMarkets: ['United States', 'United Kingdom', 'India', 'Brazil', 'Australia', 'Mexico'],
    keyStrengths: 'Salon quality at home, runway sleek hair, heat defense, keratin infusion',
    toneDescription: 'Polished, authoritative, stylish, professional, empowering effortless glam'
  },
  {
    id: 'sunsilk',
    name: 'Sunsilk',
    category: 'Hair Care',
    subCategories: ['Shampoo', 'Conditioners', 'Leave-on Creams'],
    tagline: 'Opening up possibilities for girls everywhere',
    geographicFootprint: 'World’s #2 shampoo brand, #1 in conditioning. Strong in Asia (incl. India), LATAM, Middle East. NOT sold in US/Canada.',
    primaryMarkets: ['India', 'Indonesia', 'Brazil', 'Thailand', 'Philippines', 'Saudi Arabia'],
    keyStrengths: 'Thick & long hair, lustrous shine, vibrant colorful packaging, co-creations with hair experts',
    toneDescription: 'Vibrant, optimistic, sisterly, cheerful, energetic, youthful'
  },
  {
    id: 'clear',
    name: 'Clear',
    category: 'Hair Care',
    subCategories: ['Anti-Dandruff Shampoo', 'Scalp Care Solutions'],
    tagline: 'Keep a clear head',
    geographicFootprint: 'World’s best-selling men’s shampoo, #1 anti-dandruff in Southeast Asia, Brazil, Turkey; present in India.',
    primaryMarkets: ['Indonesia', 'Brazil', 'Turkey', 'China', 'India', 'Vietnam'],
    keyStrengths: 'Triple anti-dandruff technology, menthol freshness, scalp barrier defense, athlete sponsorships',
    toneDescription: 'Laser-focused, resilient, high-performance, fresh, unshakeable confidence'
  },
  {
    id: 'nexxus',
    name: 'Nexxus',
    category: 'Hair Care',
    subCategories: ['Protein Infusion Hair Masks', 'Serum Shampoos'],
    tagline: 'Salon-crafted protein science',
    geographicFootprint: 'US-led, premium positioning in North America & select prestige retailers',
    primaryMarkets: ['United States', 'Canada', 'United Kingdom'],
    keyStrengths: 'Proteomics science, molecular hair recovery, salon luxury',
    toneDescription: 'Prestige, scientific, elevated, bespoke, quiet luxury'
  },
  {
    id: 'nutrafol',
    name: 'Nutrafol',
    category: 'Hair Care',
    subCategories: ['Hair Growth Supplements', 'Scalp Serums'],
    tagline: 'Target the root causes of thinning hair',
    geographicFootprint: 'US — #1 dermatologist-recommended hair growth brand; wellness-adjacent',
    primaryMarkets: ['United States'],
    keyStrengths: 'Physician-formulated nutraceuticals, stress & hormonal root cause targeting',
    toneDescription: 'Clinical, holistic, research-backed, high-efficacy wellness'
  },

  // --- PREMIUM / WELLNESS ---
  {
    id: 'ponds',
    name: "Pond's",
    category: 'Premium / Wellness',
    subCategories: ['Super Light Gel', 'Cold Cream', 'Brightening Serums', 'Age Miracle'],
    tagline: 'Miracles happen',
    geographicFootprint: '50+ countries, major India and Southeast Asia presence',
    primaryMarkets: ['India', 'Indonesia', 'Thailand', 'Philippines', 'United States', 'Mexico'],
    keyStrengths: 'Hyaluronic acid hydration, lightweight gels, generational skincare legacy',
    toneDescription: 'Gentle, miraculous, radiant, accessible premium, skin-loving'
  },
  {
    id: 'dermalogica',
    name: 'Dermalogica',
    category: 'Premium / Wellness',
    subCategories: ['Professional Exfoliants (Daily Microfoliant)', 'Cleansing Oils', 'Retinol Serums'],
    tagline: 'Professional-grade skin care since 1986',
    geographicFootprint: 'Used by 100,000+ therapists across 100 countries; premium/professional angle',
    primaryMarkets: ['United States', 'United Kingdom', 'Australia', 'Canada', 'Germany', 'India (Salons)'],
    keyStrengths: 'Custom professional skin mapping, microfoliation, zero artificial fragrances',
    toneDescription: 'Expert, prescriptive, clean, clinical authority, therapist-trusted'
  },
  {
    id: 'paulas_choice',
    name: "Paula's Choice",
    category: 'Premium / Wellness',
    subCategories: ['2% BHA Liquid Exfoliant', 'Niacinamide Boosters', 'Clinical Treatments'],
    tagline: 'Beauty begins with truth',
    geographicFootprint: 'Global (US-led), science-forward positioning across US, Europe, Asia',
    primaryMarkets: ['United States', 'United Kingdom', 'Germany', 'Australia', 'South Korea'],
    keyStrengths: 'Transparent active ingredient percentages, pore-clearing salicylic acid, anti-myth science',
    toneDescription: 'Transparent, candid, hyper-factual, myth-busting, skin-smart'
  },
  {
    id: 'liquid_iv',
    name: 'Liquid I.V.',
    category: 'Premium / Wellness',
    subCategories: ['Hydration Multiplier Packets', 'Energy Multipliers', 'Sleep Multipliers'],
    tagline: 'Hydration multiplier / Fueling life’s adventures',
    geographicFootprint: 'US-led, rapid global expansion; strong fit for sports, heat, wellness, travel-context trends',
    primaryMarkets: ['United States', 'Canada', 'United Kingdom', 'Australia'],
    keyStrengths: 'Cellular Transport Technology (CTT), 2-3x faster hydration than water alone',
    toneDescription: 'High-energy, functional, adventurous, wellness-driven, crisp'
  }
];
