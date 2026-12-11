/**
 * Jay Furniture — Fallback Seed Data with Refined Modular Categories & Gallery
 */

const categories = [
  {
    id: 1,
    name: 'Wardrobes',
    slug: 'wardrobes',
    description: 'Sliding glass door wardrobes, walk-in master closets, and modular storage systems with LED lighting.',
    image_url: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80',
    sort_order: 1,
    is_active: 1
  },
  {
    id: 2,
    name: 'Beds',
    slug: 'beds',
    description: 'King & Queen size designer beds, hydraulic lift storage beds, and winged upholstered headboards.',
    image_url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    sort_order: 2,
    is_active: 1
  },
  {
    id: 3,
    name: 'Dressing Tables',
    slug: 'dressing-tables',
    description: 'Luxury makeup dressers, fluted vanity units with illuminated LED smart mirrors and jewelry drawers.',
    image_url: 'https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=1200&q=80',
    sort_order: 3,
    is_active: 1
  },
  {
    id: 4,
    name: 'Living & Sofas',
    slug: 'sofas',
    description: 'Sculptural modular sofas, L-shaped sectionals, and swivel accent chairs crafted in Italian velvet & bouclé.',
    image_url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
    sort_order: 4,
    is_active: 1
  },
  {
    id: 5,
    name: 'Dining Sets',
    slug: 'dining',
    description: 'Aged Burma teak dining tables, honed Italian marble tops, and curved ergonomic dining chairs.',
    image_url: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80',
    sort_order: 5,
    is_active: 1
  },
  {
    id: 6,
    name: 'TV & Media Units',
    slug: 'tv-units',
    description: 'Floating wall-mounted media consoles, acoustic slatted backdrop walls, and ambient LED consoles.',
    image_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    sort_order: 6,
    is_active: 1
  },
  {
    id: 7,
    name: 'Modular Kitchens',
    slug: 'modular-kitchens',
    description: 'Precision engineered modular kitchens, acrylic handleless shutters, quartz islands, and Blum fittings.',
    image_url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    sort_order: 7,
    is_active: 1
  },
  {
    id: 8,
    name: 'Study & Desks',
    slug: 'study-desks',
    description: 'Executive walnut ergonomic work desks, electric motorized sit-stand desks, and open credenzas.',
    image_url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
    sort_order: 8,
    is_active: 1
  },
  {
    id: 9,
    name: 'Shoe & Entryway Units',
    slug: 'entryway-units',
    description: 'Space-saving rotating shoe organizers, upholstered entryway benches, and coat peg consoles.',
    image_url: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80',
    sort_order: 9,
    is_active: 1
  },
  {
    id: 10,
    name: 'Custom Bespoke Designs',
    slug: 'custom-furniture',
    description: '100% tailor-made furniture built to your room floorplans with 50+ premium finishes.',
    image_url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    sort_order: 10,
    is_active: 1
  }
];

const products = [
  // Wardrobes
  {
    id: 1,
    category_id: 1,
    category_name: 'Wardrobes',
    category_slug: 'wardrobes',
    name: 'Aspen 3-Door Smoked Glass Sliding Wardrobe',
    slug: 'aspen-3-door-glass-sliding-wardrobe',
    sku: 'JF-WRD-001',
    short_description: 'Floor-to-ceiling modular wardrobe with fluted tinted glass, motion sensor LED, and trouser racks.',
    description: 'A grand master wardrobe system featuring anodized champagne aluminum frames, fluted tinted tempered glass doors, automatic proximity LED lighting, and velvet-lined jewelry drawers.',
    material: 'Aluminum, Fluted Glass & Marine Ply',
    color: 'Champagne & Smoked Glass',
    finish: 'Anodized Metallic & Suede Lining',
    dimensions: '270 cm W x 65 cm D x 240 cm H (Custom Sizing Available)',
    stock_status: 'made_to_order',
    featured: 1,
    is_active: 1,
    rating: 4.97,
    review_count: 48,
    images: [
      { id: 1, image_url: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80', alt_text: 'Aspen Wardrobe Main View', is_primary: 1 },
      { id: 2, image_url: 'https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=1200&q=80', alt_text: 'Aspen Wardrobe Organizers', is_primary: 0 }
    ],
    specifications: [
      { specification_name: 'Door Mechanism', specification_value: 'Ultra-Silent Bottom Bearing Sliding System' },
      { specification_name: 'Interior Carcass', specification_value: 'IS 710 Boiling Water Proof Plywood' },
      { specification_name: 'Lighting', specification_value: 'Integrated PIR Proximity Motion Sensor LEDs' },
      { specification_name: 'Warranty', specification_value: '10 Years Hardware & Frame Warranty' }
    ]
  },
  {
    id: 2,
    category_id: 1,
    category_name: 'Wardrobes',
    category_slug: 'wardrobes',
    name: 'Belgrave 4-Door Solid Wood Wardrobe',
    slug: 'belgrave-4-door-solid-wood-wardrobe',
    sku: 'JF-WRD-002',
    short_description: 'Timeless 4-door wardrobe with seasoned Sheesham rosewood doors, brass hardware, and internal mirror.',
    description: 'Handcrafted in seasoned Sheesham rosewood, the Belgrave combines traditional joinery with modern storage accessories including tie rails, internal locker, and heavy-duty hanging rods.',
    material: 'Seasoned Sheesham Rosewood',
    color: 'Natural Honey Rosewood',
    finish: 'Hand-Polished Melamine',
    dimensions: '200 cm W x 60 cm D x 210 cm H',
    stock_status: 'in_stock',
    featured: 1,
    is_active: 1,
    rating: 4.88,
    review_count: 32,
    images: [
      { id: 3, image_url: 'https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=1200&q=80', alt_text: 'Belgrave Solid Wood Wardrobe', is_primary: 1 }
    ],
    specifications: [
      { specification_name: 'Wood Grade', specification_value: '100% Solid Seasoned Sheesham' },
      { specification_name: 'Hardware', specification_value: 'Antiqued Brushed Brass Handles & Soft Latches' },
      { specification_name: 'Warranty', specification_value: '10 Years Structural Warranty' }
    ]
  },
  {
    id: 3,
    category_id: 1,
    category_name: 'Wardrobes',
    category_slug: 'wardrobes',
    name: 'Elysian Walk-In Open Closet Suite',
    slug: 'elysian-walk-in-open-closet',
    sku: 'JF-WRD-003',
    short_description: 'Architectural open walk-in closet with perimeter amber lighting, island dresser, and shoe glass shelves.',
    description: 'Designed for luxury master suites, offering complete 360-degree visibility of your attire with velvet-lined organizers and heavy-duty load-bearing aluminum uprights.',
    material: 'Marine Grade Plywood & Aluminum',
    color: 'Smoked Oak & Charcoal',
    finish: 'Matte Textured Linen Finish',
    dimensions: 'Custom Room Blueprint Layout',
    stock_status: 'custom_size',
    featured: 1,
    is_active: 1,
    rating: 4.95,
    review_count: 29,
    images: [
      { id: 4, image_url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80', alt_text: 'Elysian Walk-in Closet', is_primary: 1 }
    ],
    specifications: [
      { specification_name: 'Layout Scope', specification_value: 'L-Shaped, U-Shaped, or Island Configuration' },
      { specification_name: 'Accessories', specification_value: 'Pull-out trouser racks, watch drawers, glass shoe cases' }
    ]
  },

  // Beds
  {
    id: 4,
    category_id: 2,
    category_name: 'Beds',
    category_slug: 'beds',
    name: 'Windsor Royal Winged King Bed',
    slug: 'windsor-royal-king-bed',
    sku: 'JF-BED-004',
    short_description: 'Grand upholstered platform bed with 145cm winged velvet headboard and solid birch slat system.',
    description: 'The Windsor King Bed commands the bedroom with its 145cm high winged headboard, hand-tufted in premium royal velvet. Built with an acoustic damping birch foundation and heavy-duty corner brackets.',
    material: 'Solid Pine, Plywood & Velvet',
    color: 'Midnight Slate Velvet',
    finish: 'Hand-Tufted Velvet',
    dimensions: '215 cm L x 205 cm W x 145 cm H',
    stock_status: 'in_stock',
    featured: 1,
    is_active: 1,
    rating: 4.94,
    review_count: 63,
    images: [
      { id: 5, image_url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80', alt_text: 'Windsor Royal King Bed Main', is_primary: 1 }
    ],
    specifications: [
      { specification_name: 'Headboard Profile', specification_value: '145 cm Grand Winged Silhouette' },
      { specification_name: 'Slat Base', specification_value: 'Curved Silent Birch Dampening Slats' },
      { specification_name: 'Warranty', specification_value: '10 Years Structural Frame Warranty' }
    ]
  },
  {
    id: 5,
    category_id: 2,
    category_name: 'Beds',
    category_slug: 'beds',
    name: 'Monaco Hydraulic Storage Platform Bed',
    slug: 'monaco-hydraulic-storage-bed',
    sku: 'JF-BED-005',
    short_description: 'Engineered storage bed with heavy-duty German hydraulic lift and integrated headboard ambient LED.',
    description: 'Maximizing floor space without compromising aesthetics, the Monaco features a seamless German hydraulic lift revealing over 900 liters of dust-free under-bed storage, complete with warm indirect LED backlight.',
    material: 'Engineered Hardwood & Leatherette',
    color: 'Rich Walnut & Truffle',
    finish: 'Melamine & Padded Headboard',
    dimensions: '218 cm L x 195 cm W x 120 cm H',
    stock_status: 'in_stock',
    featured: 1,
    is_active: 1,
    rating: 4.86,
    review_count: 42,
    images: [
      { id: 6, image_url: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80', alt_text: 'Monaco Storage Platform Bed', is_primary: 1 }
    ],
    specifications: [
      { specification_name: 'Storage Capacity', specification_value: '950 Litres Heavy-Duty Gas Lift' },
      { specification_name: 'Lighting', specification_value: 'Concealed 3000K Warm Headboard Glow' }
    ]
  },
  {
    id: 6,
    category_id: 2,
    category_name: 'Beds',
    category_slug: 'beds',
    name: 'Kyoto Japandi Low Platform Teak Bed',
    slug: 'kyoto-floating-platform-bed',
    sku: 'JF-BED-006',
    short_description: 'Japanese Zen style low-profile solid teak platform bed with cantilevered floating nightstands.',
    description: 'Inspired by Japandi sensibilities, this low-profile bed creates a calming, grounded retreat. Includes two floating cantilevered nightstands with concealed soft-close push drawers.',
    material: '100% Solid Burma Teak Wood',
    color: 'Natural Honey Teak',
    finish: 'Hand-Rubbed Organic Wax',
    dimensions: '230 cm L x 220 cm W x 70 cm H',
    stock_status: 'made_to_order',
    featured: 1,
    is_active: 1,
    rating: 4.92,
    review_count: 38,
    images: [
      { id: 7, image_url: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80', alt_text: 'Kyoto Low Platform Teak Bed', is_primary: 1 }
    ],
    specifications: [
      { specification_name: 'Primary Timber', specification_value: 'Grade-A Aged Burma Teak' },
      { specification_name: 'Nightstands', specification_value: '2 Integrated Floating Side Tables' }
    ]
  },

  // Dressing Tables
  {
    id: 7,
    category_id: 3,
    category_name: 'Dressing Tables',
    category_slug: 'dressing-tables',
    name: 'Vogue Fluted Vanity Dresser with Smart LED Mirror',
    slug: 'vogue-fluted-vanity-dresser',
    sku: 'JF-DRS-007',
    short_description: 'Contemporary vanity console with CNC fluted drawers, brushed champagne handles, and touch-dimmable LED mirror.',
    description: 'An elegant grooming station featuring multi-compartment velvet organizers for cosmetics and jewelry, Blum undermount slides, and a circular LED backlight mirror with 3 color temperatures.',
    material: 'High-Density Fiberboard & Solid Ash',
    color: 'Chalk White & Champagne Gold',
    finish: 'Matte Lacquer & Brushed Brass',
    dimensions: '120 cm W x 45 cm D x 140 cm H',
    stock_status: 'in_stock',
    featured: 1,
    is_active: 1,
    rating: 4.93,
    review_count: 31,
    images: [
      { id: 8, image_url: 'https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=1200&q=80', alt_text: 'Vogue Fluted Vanity Dresser', is_primary: 1 }
    ],
    specifications: [
      { specification_name: 'Mirror Feature', specification_value: 'Touch Dimmable 3-Tone Smart LED (Warm/Natural/Cool)' },
      { specification_name: 'Drawers', specification_value: 'Velvet Lined Jewelry & Makeup Partitions' }
    ]
  },
  {
    id: 8,
    category_id: 3,
    category_name: 'Dressing Tables',
    category_slug: 'dressing-tables',
    name: 'Celeste Floating Wall Vanity Console',
    slug: 'celeste-floating-wall-vanity',
    sku: 'JF-DRS-008',
    short_description: 'Minimalist wall-mounted dressing table with marble top and concealed drawer charging station.',
    description: 'Floating silhouette keeping bedroom floor space open. Includes built-in AC sockets for hair appliances and an arched copper-free vanity mirror.',
    material: 'Calacatta Quartz & Walnut Veneer',
    color: 'Smoked Walnut & White Stone',
    finish: 'Matte Polyurethane',
    dimensions: '100 cm W x 40 cm D x 30 cm H (Console)',
    stock_status: 'in_stock',
    featured: 0,
    is_active: 1,
    rating: 4.82,
    review_count: 19,
    images: [
      { id: 9, image_url: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=1200&q=80', alt_text: 'Celeste Floating Wall Console', is_primary: 1 }
    ],
    specifications: [
      { specification_name: 'Mounting', specification_value: 'Heavy Duty Floating Wall Cleat' },
      { specification_name: 'Countertop', specification_value: 'Stain-Proof Calacatta Nano Quartz' }
    ]
  },

  // Living & Sofas
  {
    id: 9,
    category_id: 4,
    category_name: 'Living & Sofas',
    category_slug: 'sofas',
    name: 'Milano Modular Velvet Sectional Sofa',
    slug: 'milano-modular-velvet-sectional',
    sku: 'JF-SOF-009',
    short_description: 'Sumptuous modular 4-piece sectional with high-resilience memory foam and brushed brass feet.',
    description: 'The Milano Modular Sectional redefines contemporary comfort. Built on a kiln-dried hardwood frame and upholstered in water-repellent Italian velvet, its modular sections can be reconfigured seamlessly.',
    material: 'Italian Velvet & Kiln-Dried Hardwood',
    color: 'Deep Charcoal',
    finish: 'Matte Fabric & Brass Accents',
    dimensions: '310 cm W x 180 cm D x 82 cm H',
    stock_status: 'in_stock',
    featured: 1,
    is_active: 1,
    rating: 4.95,
    review_count: 54,
    images: [
      { id: 10, image_url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80', alt_text: 'Milano Modular Velvet Sectional', is_primary: 1 }
    ],
    specifications: [
      { specification_name: 'Cushioning', specification_value: '45-Density High Resilience Memory Foam' },
      { specification_name: 'Frame', specification_value: 'Double Doweled Kiln-Dried Hardwood' }
    ]
  },
  {
    id: 10,
    category_id: 4,
    category_name: 'Living & Sofas',
    category_slug: 'sofas',
    name: 'Verona L-Shaped Corner Lounger Sofa',
    slug: 'verona-l-shaped-corner-sofa',
    sku: 'JF-SOF-010',
    short_description: 'Spacious right-facing L-lounge in textured bouclé fabric with deep feather-blend seats.',
    description: 'Designed for expansive living rooms, the Verona Sectional delivers an indulgent lounging experience. Featuring high-gauge sinuous springs, double-doweled joinery, and breathable bouclé fabric.',
    material: 'Bouclé & Solid Teak',
    color: 'Warm Ivory',
    finish: 'Textured Weave',
    dimensions: '280 cm W x 170 cm D x 85 cm H',
    stock_status: 'in_stock',
    featured: 1,
    is_active: 1,
    rating: 4.89,
    review_count: 41,
    images: [
      { id: 11, image_url: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80', alt_text: 'Verona L-Shaped Sofa', is_primary: 1 }
    ],
    specifications: [
      { specification_name: 'Orientation', specification_value: 'Reversible L-Shape (Left or Right Configuration)' }
    ]
  },
  {
    id: 11,
    category_id: 4,
    category_name: 'Living & Sofas',
    category_slug: 'sofas',
    name: 'Aura Sculptural 360° Swivel Armchair',
    slug: 'aura-sculptural-accent-armchair',
    sku: 'JF-CHR-011',
    short_description: 'Organic curved statement accent armchair with silent bearing swivel base and cashmere wool wrap.',
    description: 'A conversational centerpiece featuring flowing organic curves, 360-degree silent bearing swivel mechanism, and a memory foam cushioned shell.',
    material: 'Cashmere Wool & Steel',
    color: 'Terracotta Rust',
    finish: 'Brushed Champagne Base',
    dimensions: '88 cm W x 85 cm D x 76 cm H',
    stock_status: 'in_stock',
    featured: 1,
    is_active: 1,
    rating: 4.96,
    review_count: 62,
    images: [
      { id: 12, image_url: 'https://images.unsplash.com/photo-1580481077195-c3f25c7e11eb?auto=format&fit=crop&w=1200&q=80', alt_text: 'Aura Swivel Armchair', is_primary: 1 }
    ],
    specifications: [
      { specification_name: 'Swivel Mechanism', specification_value: 'Ultra-Smooth Silent 360° Bearing Mechanism' }
    ]
  },

  // Dining Sets
  {
    id: 12,
    category_id: 5,
    category_name: 'Dining Sets',
    category_slug: 'dining',
    name: 'Kyoto Solid Teak 8-Seater Dining Table Suite',
    slug: 'kyoto-solid-teak-dining-table',
    sku: 'JF-DNG-012',
    short_description: 'Monumental 8-seater dining table crafted from 45mm thick aged Burma teak wood with 8 Aria chairs.',
    description: 'Crafted from sustainable Grade-A aged teak timber, this table celebrates natural grain figures. The beveled live-edge design is supported by sculptural matte black geometric cast-iron legs.',
    material: 'Aged Burma Teak & Cast Iron',
    color: 'Warm Honey Teak',
    finish: 'Polyurethane Food-Safe Clear Coat',
    dimensions: '240 cm L x 100 cm W x 76 cm H',
    stock_status: 'in_stock',
    featured: 1,
    is_active: 1,
    rating: 4.98,
    review_count: 45,
    images: [
      { id: 13, image_url: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80', alt_text: 'Kyoto Teak Dining Table', is_primary: 1 }
    ],
    specifications: [
      { specification_name: 'Tabletop Slab', specification_value: '45 mm Heavy Duty Solid Teak' }
    ]
  },
  {
    id: 13,
    category_id: 5,
    category_name: 'Dining Sets',
    category_slug: 'dining',
    name: 'Siena Calacatta Gold Marble Dining Table',
    slug: 'siena-italian-marble-dining-table',
    sku: 'JF-DNG-013',
    short_description: 'Round 6-seater dining table with Laurent black and gold marble slab and champagne pedestal.',
    description: 'The Siena brings drama to dinner parties with its monolithic pedestal wrapped in brushed champagne metal and a 20mm chamfered Nero Laurent marble top.',
    material: 'Calacatta Laurent Marble & Metal',
    color: 'Black & Gold',
    finish: 'Polished Resin Sealed Stone',
    dimensions: '150 cm Diameter x 76 cm H',
    stock_status: 'made_to_order',
    featured: 1,
    is_active: 1,
    rating: 5.00,
    review_count: 24,
    images: [
      { id: 14, image_url: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80', alt_text: 'Siena Marble Dining Table', is_primary: 1 }
    ],
    specifications: [
      { specification_name: 'Marble Sealing', specification_value: 'Nano Oleophobic Stain Guard Protected' }
    ]
  },

  // TV & Media Units
  {
    id: 14,
    category_id: 6,
    category_name: 'TV & Media Units',
    category_slug: 'tv-units',
    name: 'Milano Floating Wall-Mounted TV Console',
    slug: 'milano-floating-tv-console',
    sku: 'JF-TVU-014',
    short_description: 'Sleek 200cm floating media unit with acoustic fabric front, wire ducting, and remote passthrough.',
    description: 'Floating media console engineered for clean living rooms. Features IR-transparent acoustic front panel allowing set-top boxes to function behind closed doors, with heavy-duty French cleat wall mounting.',
    material: 'Engineered Teak & Fabric',
    color: 'Smoked Teak & Charcoal',
    finish: 'Matte Polyurethane',
    dimensions: '200 cm W x 38 cm D x 32 cm H',
    stock_status: 'in_stock',
    featured: 1,
    is_active: 1,
    rating: 4.90,
    review_count: 39,
    images: [
      { id: 15, image_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', alt_text: 'Milano Floating TV Console', is_primary: 1 }
    ],
    specifications: [
      { specification_name: 'Acoustic Fabric', specification_value: 'IR Remote Transparent Front Mesh' }
    ]
  },
  {
    id: 15,
    category_id: 6,
    category_name: 'TV & Media Units',
    category_slug: 'tv-units',
    name: 'Grandeur Media Wall with Acoustic Wood Slats',
    slug: 'grandeur-media-wall-acoustic-slats',
    sku: 'JF-TVU-015',
    short_description: 'Full wall entertainment backdrop with acoustic sound-absorbing walnut slats and stone bottom unit.',
    description: 'A complete luxury media wall package including vertical acoustic PET felt walnut slats (sound dampening) and a floor-standing sintered stone drawer console with ambient backlighting.',
    material: 'Sintered Stone, MDF & Walnut Slats',
    color: 'Matte Black & Walnut',
    finish: 'Natural Wood Veneer & Stone',
    dimensions: '260 cm W x 42 cm D x 220 cm H',
    stock_status: 'custom_size',
    featured: 1,
    is_active: 1,
    rating: 4.99,
    review_count: 36,
    images: [
      { id: 16, image_url: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1200&q=80', alt_text: 'Grandeur Media Wall', is_primary: 1 }
    ],
    specifications: [
      { specification_name: 'Acoustic Treatment', specification_value: 'Sound-dampening PET felt with solid walnut fluting' }
    ]
  },

  // Modular Kitchens
  {
    id: 16,
    category_id: 7,
    category_name: 'Modular Kitchens',
    category_slug: 'modular-kitchens',
    name: 'Opulence Island Modular Kitchen Concept',
    slug: 'opulence-island-kitchen-concept',
    sku: 'JF-KTN-016',
    short_description: 'German-hardware modular kitchen with quartz waterfall island, acrylic shutters, and pantry unit.',
    description: 'State-of-the-art modular kitchen configuration. Features anti-scratch anti-fingerprint acrylic cabinetry, Blumotion soft-close tandem drawers, pull-out tall pantry unit, and seamless quartz waterfall island.',
    material: 'BWP Marine Ply, Acrylic & Quartz',
    color: 'Matte Charcoal & Champagne Gold',
    finish: 'Anti-Fingerprint Super Matte',
    dimensions: 'Custom Modular Layout (12x10 ft Base)',
    stock_status: 'custom_size',
    featured: 1,
    is_active: 1,
    rating: 4.97,
    review_count: 28,
    images: [
      { id: 17, image_url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80', alt_text: 'Opulence Island Kitchen', is_primary: 1 }
    ],
    specifications: [
      { specification_name: 'Hardware Warranty', specification_value: 'Lifetime Warranty on Austrian Blum Systems' }
    ]
  },

  // Study & Desks
  {
    id: 18,
    category_id: 8,
    category_name: 'Study & Desks',
    category_slug: 'study-desks',
    name: 'Executive Walnut Ergonomic Work Desk',
    slug: 'executive-walnut-ergonomic-desk',
    sku: 'JF-DSK-018',
    short_description: 'Premium 180cm executive desk with wireless charging pad, cable spine, and biometric lock drawers.',
    description: 'Designed for modern leaders, the Executive Desk incorporates built-in QI fast wireless charging, invisible brush-grommet cable management, and soft-close storage with fingerprint lock.',
    material: 'American Walnut Veneer & Steel',
    color: 'Rich Walnut & Matte Black',
    finish: 'Anti-Scratch Polyurethane',
    dimensions: '180 cm W x 80 cm D x 76 cm H',
    stock_status: 'in_stock',
    featured: 1,
    is_active: 1,
    rating: 4.92,
    review_count: 53,
    images: [
      { id: 18, image_url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80', alt_text: 'Executive Walnut Work Desk', is_primary: 1 }
    ],
    specifications: [
      { specification_name: 'Wireless Charging', specification_value: 'Integrated 15W Qi Fast Charging Pad' }
    ]
  },

  // Shoe & Entryway Units
  {
    id: 20,
    category_id: 9,
    category_name: 'Shoe & Entryway Units',
    category_slug: 'entryway-units',
    name: 'Modena Modular Rotating Shoe & Entryway Console',
    slug: 'modena-modular-shoe-entryway-cabinet',
    sku: 'JF-SHO-020',
    short_description: 'Space-saving shoe organizer holding 24 pairs with padded dressing bench and upper coat pegs.',
    description: 'An all-in-one entryway solution holding up to 24 pairs of shoes in rotating tilt compartments, paired with a high-density padded bench and upper coat/bag pegs.',
    material: 'Marine Grade Plywood & Fabric',
    color: 'Slate Grey & Oak',
    finish: 'Scratch-Proof Laminate',
    dimensions: '120 cm W x 38 cm D x 190 cm H',
    stock_status: 'in_stock',
    featured: 1,
    is_active: 1,
    rating: 4.81,
    review_count: 26,
    images: [
      { id: 19, image_url: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80', alt_text: 'Modena Shoe Cabinet', is_primary: 1 }
    ],
    specifications: [
      { specification_name: 'Storage Capacity', specification_value: 'Holds up to 24 pairs of adult shoes' }
    ]
  },

  // Custom Bespoke Designs
  {
    id: 21,
    category_id: 10,
    category_name: 'Custom Bespoke Designs',
    category_slug: 'custom-furniture',
    name: 'Bespoke Wall-to-Wall Fitted Wardrobe System',
    slug: 'bespoke-tailor-made-modular-wardrobe',
    sku: 'JF-CST-021',
    short_description: 'Custom floor-to-ceiling fitted wardrobe engineered to your room blueprint with choice of 50+ finishes.',
    description: 'Schedule a consultation with our master designers. We take 3D laser measurements of your space, design internal compartments for your wardrobe needs, and build with factory-precision CNC machining.',
    material: 'Teak, BWP Ply & Fluted Glass',
    color: 'Custom (50+ Shade Options)',
    finish: 'Custom Choice',
    dimensions: 'Custom Built to Blueprint',
    stock_status: 'custom_size',
    featured: 1,
    is_active: 1,
    rating: 5.00,
    review_count: 67,
    images: [
      { id: 20, image_url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80', alt_text: 'Bespoke Wardrobe System', is_primary: 1 }
    ],
    specifications: [
      { specification_name: '3D Preview', specification_value: 'Complimentary Room Visualization & Quote' }
    ]
  },
  {
    id: 22,
    category_id: 10,
    category_name: 'Custom Bespoke Designs',
    category_slug: 'custom-furniture',
    name: 'Architectural Bar Cabinet & Wine Showcase',
    slug: 'architectural-bar-cabinet-wine-display',
    sku: 'JF-CST-022',
    short_description: 'Luxury home bar with stemware racks, tempered glass wine cooler niche, and mirror back.',
    description: 'Showcase your spirits collection in this artisanal bar unit. Features brass lattice doors, pull-out preparation shelf, dimmable amber LED lighting, and lockable storage.',
    material: 'Solid Walnut & Tinted Mirror',
    color: 'Smoked Walnut & Brass',
    finish: 'Hand Waxed Satin',
    dimensions: '110 cm W x 50 cm D x 175 cm H',
    stock_status: 'in_stock',
    featured: 1,
    is_active: 1,
    rating: 4.89,
    review_count: 31,
    images: [
      { id: 21, image_url: 'https://images.unsplash.com/photo-1594671581654-2785e017480a?auto=format&fit=crop&w=1200&q=80', alt_text: 'Architectural Bar Cabinet', is_primary: 1 }
    ],
    specifications: [
      { specification_name: 'Interior', specification_value: 'Tinted Mirror with Dimmable LED Bar' }
    ]
  }
];

const galleryImages = [
  {
    id: 1,
    title: 'Master Suite Smoked Glass Wardrobe Installation',
    category_tag: 'Wardrobes',
    image_url: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80',
    description: 'Custom floor-to-ceiling sliding glass wardrobe with internal LED channel lighting in Mumbai Penthouse.'
  },
  {
    id: 2,
    title: 'Grand Winged Velvet King Bed Setup',
    category_tag: 'Beds',
    image_url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    description: 'Windsor Royal King Bed with fluted bedside tables and acoustic fabric wall paneling.'
  },
  {
    id: 3,
    title: 'Fluted Vanity Dresser & LED Smart Mirror',
    category_tag: 'Dressing Tables',
    image_url: 'https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=1200&q=80',
    description: 'Custom bedroom vanity console with fluted drawer fronts and touch-dimmable circular mirror.'
  },
  {
    id: 4,
    title: 'Milano Modular Velvet Sectional in Living Space',
    category_tag: 'Living & Sofas',
    image_url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
    description: 'Deep charcoal modular seating paired with nesting Calacatta gold marble coffee tables.'
  },
  {
    id: 5,
    title: 'Solid Burma Teak 8-Seater Dining Installation',
    category_tag: 'Dining Sets',
    image_url: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80',
    description: 'Monumental 45mm solid teak dining table with sculptured cast iron base in a villa setting.'
  },
  {
    id: 6,
    title: 'Acoustic Wood Slatted Media Entertainment Wall',
    category_tag: 'TV & Media Units',
    image_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description: 'PET felt acoustic walnut slats with floating sintered stone TV console.'
  },
  {
    id: 7,
    title: 'Opulence Island Kitchen with Quartz Waterfall',
    category_tag: 'Modular Kitchens',
    image_url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    description: 'Handleless acrylic kitchen cabinetry with integrated breakfast bar and Blum motion hardware.'
  },
  {
    id: 8,
    title: 'Executive Walnut Smart Workspace Suite',
    category_tag: 'Study & Desks',
    image_url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
    description: 'Walnut veneer desk with hidden cable trough and ergonomic leather high-back chair.'
  },
  {
    id: 9,
    title: 'Bespoke Walk-in Closet & Master Dressing Room',
    category_tag: 'Custom Bespoke',
    image_url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    description: 'Full master closet architectural layout tailored to room dimensions.'
  }
];

module.exports = {
  categories,
  products,
  galleryImages
};
