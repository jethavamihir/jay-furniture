-- =============================================================================
-- JAY FURNITURE — PRODUCTION DATABASE SCHEMA & REFINED CATEGORY CATALOG
-- Compatible with MySQL 8.0+ and MySQL Workbench
-- =============================================================================

CREATE DATABASE IF NOT EXISTS `jay_furniture` 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE `jay_furniture`;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `admins`;
DROP TABLE IF EXISTS `gallery_images`;
DROP TABLE IF EXISTS `enquiry_items`;
DROP TABLE IF EXISTS `enquiries`;
DROP TABLE IF EXISTS `product_specifications`;
DROP TABLE IF EXISTS `product_images`;
DROP TABLE IF EXISTS `products`;
DROP TABLE IF EXISTS `categories`;
SET FOREIGN_KEY_CHECKS = 1;

-- =============================================================================
-- TABLE 0: admins
-- =============================================================================
CREATE TABLE `admins` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(60) NOT NULL UNIQUE,
  `email` VARCHAR(150) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` VARCHAR(30) NOT NULL DEFAULT 'superadmin',
  `last_login` TIMESTAMP NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_admins_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Default Admin Seed (Password: Admin@123)
INSERT INTO `admins` (`id`, `username`, `email`, `password_hash`, `role`) VALUES
(1, 'admin', 'admin@jayfurniture.com', '$2b$10$Xnqq7yGpb9dzFvo/jYSOB.QAhBzlmPF8NOvtNoqMVoVBvMkDExmLa', 'superadmin');

-- =============================================================================
-- TABLE 1: categories
-- =============================================================================
CREATE TABLE `categories` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `slug` VARCHAR(120) NOT NULL UNIQUE,
  `description` TEXT NULL,
  `image_url` VARCHAR(500) NOT NULL,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `sort_order` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_categories_slug` (`slug`),
  INDEX `idx_categories_active` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- TABLE 2: products
-- =============================================================================
CREATE TABLE `products` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `category_id` INT UNSIGNED NOT NULL,
  `name` VARCHAR(200) NOT NULL,
  `slug` VARCHAR(250) NOT NULL UNIQUE,
  `sku` VARCHAR(60) NOT NULL UNIQUE,
  `short_description` VARCHAR(300) NOT NULL,
  `description` LONGTEXT NOT NULL,
  `price` DECIMAL(10, 2) NULL DEFAULT 0.00,
  `discount_price` DECIMAL(10, 2) NULL,
  `material` VARCHAR(150) NOT NULL,
  `color` VARCHAR(100) NOT NULL,
  `finish` VARCHAR(100) NOT NULL,
  `dimensions` VARCHAR(150) NOT NULL,
  `stock_status` ENUM('in_stock', 'made_to_order', 'custom_size', 'low_stock') NOT NULL DEFAULT 'made_to_order',
  `featured` TINYINT(1) NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `rating` DECIMAL(3, 2) NOT NULL DEFAULT 4.90,
  `review_count` INT UNSIGNED NOT NULL DEFAULT 36,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_products_category`
    FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  INDEX `idx_products_category_id` (`category_id`),
  INDEX `idx_products_slug` (`slug`),
  INDEX `idx_products_sku` (`sku`),
  INDEX `idx_products_featured` (`featured`),
  INDEX `idx_products_active` (`is_active`),
  INDEX `idx_products_stock_status` (`stock_status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- TABLE 3: product_images
-- =============================================================================
CREATE TABLE `product_images` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `product_id` INT UNSIGNED NOT NULL,
  `image_url` VARCHAR(500) NOT NULL,
  `alt_text` VARCHAR(255) NOT NULL,
  `is_primary` TINYINT(1) NOT NULL DEFAULT 0,
  `sort_order` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_product_images_product`
    FOREIGN KEY (`product_id`) REFERENCES `products` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_product_images_product_id` (`product_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- TABLE 4: product_specifications
-- =============================================================================
CREATE TABLE `product_specifications` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `product_id` INT UNSIGNED NOT NULL,
  `specification_name` VARCHAR(100) NOT NULL,
  `specification_value` VARCHAR(255) NOT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_product_specifications_product`
    FOREIGN KEY (`product_id`) REFERENCES `products` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_product_specifications_product_id` (`product_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- TABLE 5: enquiries
-- =============================================================================
CREATE TABLE `enquiries` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `customer_name` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(20) NOT NULL,
  `email` VARCHAR(150) NULL,
  `city` VARCHAR(100) NULL,
  `address` TEXT NULL,
  `message` TEXT NULL,
  `total_amount` DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
  `enquiry_type` ENUM('whatsapp_order', 'general_contact', 'custom_design') NOT NULL DEFAULT 'whatsapp_order',
  `status` ENUM('new', 'contacted', 'quote_sent', 'completed', 'cancelled') NOT NULL DEFAULT 'new',
  `ip_address` VARCHAR(45) NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_enquiries_phone` (`phone`),
  INDEX `idx_enquiries_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- TABLE 6: enquiry_items
-- =============================================================================
CREATE TABLE `enquiry_items` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `enquiry_id` INT UNSIGNED NOT NULL,
  `product_id` INT UNSIGNED NULL,
  `product_name` VARCHAR(200) NOT NULL,
  `sku` VARCHAR(60) NOT NULL,
  `quantity` INT UNSIGNED NOT NULL DEFAULT 1,
  `price` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  `variant_info` VARCHAR(255) NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_enquiry_items_enquiry`
    FOREIGN KEY (`enquiry_id`) REFERENCES `enquiries` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_enquiry_items_product`
    FOREIGN KEY (`product_id`) REFERENCES `products` (`id`)
    ON DELETE SET NULL ON UPDATE CASCADE,
  INDEX `idx_enquiry_items_enquiry_id` (`enquiry_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- TABLE 7: gallery_images (Showroom & Installation Showcase)
-- =============================================================================
CREATE TABLE `gallery_images` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(200) NOT NULL,
  `category_tag` VARCHAR(100) NOT NULL,
  `image_url` VARCHAR(500) NOT NULL,
  `description` VARCHAR(300) NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_gallery_category` (`category_tag`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- SEED DATA: Specific Furniture Categories
-- =============================================================================
INSERT INTO `categories` (`id`, `name`, `slug`, `description`, `image_url`, `sort_order`, `is_active`) VALUES
(1, 'Wardrobes', 'wardrobes', 'Sliding glass door wardrobes, walk-in master closets, and modular storage systems with LED lighting.', 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80', 1, 1),
(2, 'Beds', 'beds', 'King & Queen size designer beds, hydraulic lift storage beds, and winged upholstered headboards.', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80', 2, 1),
(3, 'Dressing Tables', 'dressing-tables', 'Luxury makeup dressers, fluted vanity units with illuminated LED smart mirrors and jewelry drawers.', 'https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=1200&q=80', 3, 1),
(4, 'Living & Sofas', 'sofas', 'Sculptural modular sofas, L-shaped sectionals, and swivel accent chairs crafted in Italian velvet & bouclé.', 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80', 4, 1),
(5, 'Dining Sets', 'dining', 'Aged Burma teak dining tables, honed Italian marble tops, and curved ergonomic dining chairs.', 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80', 5, 1),
(6, 'TV & Media Units', 'tv-units', 'Floating wall-mounted media consoles, acoustic slatted backdrop walls, and ambient LED consoles.', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', 6, 1),
(7, 'Modular Kitchens', 'modular-kitchens', 'Precision engineered modular kitchens, acrylic handleless shutters, quartz islands, and Blum fittings.', 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80', 7, 1),
(8, 'Study & Desks', 'study-desks', 'Executive walnut ergonomic work desks, electric motorized sit-stand desks, and open credenzas.', 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80', 8, 1),
(9, 'Shoe & Entryway Units', 'entryway-units', 'Space-saving rotating shoe organizers, upholstered entryway benches, and coat peg consoles.', 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80', 9, 1),
(10, 'Custom Bespoke Designs', 'custom-furniture', '100% tailor-made furniture built to your room floorplans with 50+ premium finishes.', 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80', 10, 1);

-- =============================================================================
-- SEED DATA: Specific Furniture Products (Without rigid price requirement)
-- =============================================================================
INSERT INTO `products` (`id`, `category_id`, `name`, `slug`, `sku`, `short_description`, `description`, `material`, `color`, `finish`, `dimensions`, `stock_status`, `featured`, `is_active`, `rating`, `review_count`) VALUES
-- Wardrobes
(1, 1, 'Aspen 3-Door Smoked Glass Sliding Wardrobe', 'aspen-3-door-glass-sliding-wardrobe', 'JF-WRD-001', 'Floor-to-ceiling modular wardrobe with fluted tinted glass, motion sensor LED, and trouser racks.', 'A grand master wardrobe system featuring anodized champagne aluminum frames, fluted tinted tempered glass doors, automatic proximity LED lighting, and velvet-lined jewelry drawers.', 'Aluminum, Fluted Glass & Marine Ply', 'Champagne & Smoked Glass', 'Anodized Metallic & Suede Lining', '270 cm W x 65 cm D x 240 cm H (Customizable)', 'made_to_order', 1, 1, 4.97, 48),
(2, 1, 'Belgrave 4-Door Solid Wood Wardrobe', 'belgrave-4-door-solid-wood-wardrobe', 'JF-WRD-002', 'Timeless 4-door wardrobe with seasoned Sheesham rosewood doors, brass hardware, and internal mirror.', 'Handcrafted in seasoned Sheesham rosewood, the Belgrave combines traditional joinery with modern storage accessories including tie rails, internal locker, and heavy-duty hanging rods.', 'Seasoned Sheesham Rosewood', 'Natural Honey Rosewood', 'Hand-Polished Melamine', '200 cm W x 60 cm D x 210 cm H', 'in_stock', 1, 1, 4.88, 32),
(3, 1, 'Elysian Walk-In Open Closet Suite', 'elysian-walk-in-open-closet', 'JF-WRD-003', 'Architectural open walk-in closet with perimeter amber lighting, island dresser, and shoe glass shelves.', 'Designed for luxury master suites, offering complete 360-degree visibility of your attire with velvet-lined organizers and heavy-duty load-bearing aluminum uprights.', 'Marine Grade Plywood & Aluminum', 'Smoked Oak & Charcoal', 'Matte Textured Linen Finish', 'Custom Room Blueprint Layout', 'custom_size', 1, 1, 4.95, 29),

-- Beds
(4, 2, 'Windsor Royal Winged King Bed', 'windsor-royal-king-bed', 'JF-BED-004', 'Grand upholstered platform bed with 145cm winged velvet headboard and solid birch slat system.', 'The Windsor King Bed commands the bedroom with its 145cm high winged headboard, hand-tufted in premium royal velvet. Built with an acoustic damping birch foundation and heavy-duty corner brackets.', 'Solid Pine, Plywood & Velvet', 'Midnight Slate Velvet', 'Hand-Tufted Velvet', '215 cm L x 205 cm W x 145 cm H', 'in_stock', 1, 1, 4.94, 63),
(5, 2, 'Monaco Hydraulic Storage Platform Bed', 'monaco-hydraulic-storage-bed', 'JF-BED-005', 'Engineered storage bed with heavy-duty German hydraulic lift and integrated headboard ambient LED.', 'Maximizing floor space without compromising aesthetics, the Monaco features a seamless German hydraulic lift revealing over 900 liters of dust-free under-bed storage, complete with warm indirect LED backlight.', 'Engineered Hardwood & Leatherette', 'Rich Walnut & Truffle', 'Melamine & Padded Headboard', '218 cm L x 195 cm W x 120 cm H', 'in_stock', 1, 1, 4.86, 42),
(6, 2, 'Kyoto Japandi Low Platform Teak Bed', 'kyoto-floating-platform-bed', 'JF-BED-006', 'Japanese Zen style low-profile solid teak platform bed with cantilevered floating nightstands.', 'Inspired by Japandi sensibilities, this low-profile bed creates a calming, grounded retreat. Includes two floating cantilevered nightstands with concealed soft-close push drawers.', '100% Solid Burma Teak Wood', 'Natural Honey Teak', 'Hand-Rubbed Organic Wax', '230 cm L x 220 cm W x 70 cm H', 'made_to_order', 1, 1, 4.92, 38),

-- Dressing Tables
(7, 3, 'Vogue Fluted Vanity Dresser with Smart LED Mirror', 'vogue-fluted-vanity-dresser', 'JF-DRS-007', 'Contemporary vanity console with CNC fluted drawers, brushed champagne handles, and touch-dimmable LED mirror.', 'An elegant grooming station featuring multi-compartment velvet organizers for cosmetics and jewelry, Blum undermount slides, and a circular LED backlight mirror with 3 color temperatures.', 'High-Density Fiberboard & Solid Ash', 'Chalk White & Champagne Gold', 'Matte Lacquer & Brushed Brass', '120 cm W x 45 cm D x 140 cm H', 'in_stock', 1, 1, 4.93, 31),
(8, 3, 'Celeste Floating Wall Vanity Console', 'celeste-floating-wall-vanity', 'JF-DRS-008', 'Minimalist wall-mounted dressing table with marble top and concealed drawer charging station.', 'Floating silhouette keeping bedroom floor space open. Includes built-in AC sockets for hair appliances and an arched copper-free vanity mirror.', 'Calacatta Quartz & Walnut Veneer', 'Smoked Walnut & White Stone', 'Matte Polyurethane', '100 cm W x 40 cm D x 30 cm H (Console)', 'in_stock', 0, 1, 4.82, 19),

-- Living & Sofas
(9, 4, 'Milano Modular Velvet Sectional Sofa', 'milano-modular-velvet-sectional', 'JF-SOF-009', 'Sumptuous modular 4-piece sectional with high-resilience memory foam and brushed brass feet.', 'The Milano Modular Sectional redefines contemporary comfort. Built on a kiln-dried hardwood frame and upholstered in water-repellent Italian velvet, its modular sections can be reconfigured seamlessly.', 'Italian Velvet & Kiln-Dried Hardwood', 'Deep Charcoal', 'Matte Fabric & Brass Accents', '310 cm W x 180 cm D x 82 cm H', 'in_stock', 1, 1, 4.95, 54),
(10, 4, 'Verona L-Shaped Corner Lounger Sofa', 'verona-l-shaped-corner-sofa', 'JF-SOF-010', 'Spacious right-facing L-lounge in textured bouclé fabric with deep feather-blend seats.', 'Designed for expansive living rooms, the Verona Sectional delivers an indulgent lounging experience. Featuring high-gauge sinuous springs, double-doweled joinery, and breathable bouclé fabric.', 'Bouclé & Solid Teak', 'Warm Ivory', 'Textured Weave', '280 cm W x 170 cm D x 85 cm H', 'in_stock', 1, 1, 4.89, 41),
(11, 4, 'Aura Sculptural 360° Swivel Armchair', 'aura-sculptural-accent-armchair', 'JF-CHR-011', 'Organic curved statement accent armchair with silent bearing swivel base and cashmere wool wrap.', 'A conversational centerpiece featuring flowing organic curves, 360-degree silent bearing swivel mechanism, and a memory foam cushioned shell.', 'Cashmere Wool & Steel', 'Terracotta Rust', 'Brushed Champagne Base', '88 cm W x 85 cm D x 76 cm H', 'in_stock', 1, 1, 4.96, 62),

-- Dining Sets
(12, 5, 'Kyoto Solid Teak 8-Seater Dining Table Suite', 'kyoto-solid-teak-dining-table', 'JF-DNG-012', 'Monumental 8-seater dining table crafted from 45mm thick aged Burma teak wood with 8 Aria chairs.', 'Crafted from sustainable Grade-A aged teak timber, this table celebrates natural grain figures. The beveled live-edge design is supported by sculptural matte black geometric cast-iron legs.', 'Aged Burma Teak & Cast Iron', 'Warm Honey Teak', 'Polyurethane Food-Safe Clear Coat', '240 cm L x 100 cm W x 76 cm H', 'in_stock', 1, 1, 4.98, 45),
(13, 5, 'Siena Calacatta Gold Marble Dining Table', 'siena-italian-marble-dining-table', 'JF-DNG-013', 'Round 6-seater dining table with Laurent black and gold marble slab and champagne pedestal.', 'The Siena brings drama to dinner parties with its monolithic pedestal wrapped in brushed champagne metal and a 20mm chamfered Nero Laurent marble top.', 'Calacatta Laurent Marble & Metal', 'Black & Gold', 'Polished Resin Sealed Stone', '150 cm Diameter x 76 cm H', 'made_to_order', 1, 1, 5.00, 24),

-- TV & Media Units
(14, 6, 'Milano Floating Wall-Mounted TV Console', 'milano-floating-tv-console', 'JF-TVU-014', 'Sleek 200cm floating media unit with acoustic fabric front, wire ducting, and remote passthrough.', 'Floating media console engineered for clean living rooms. Features IR-transparent acoustic front panel allowing set-top boxes to function behind closed doors, with heavy-duty French cleat wall mounting.', 'Engineered Teak & Fabric', 'Smoked Teak & Charcoal', 'Matte Polyurethane', '200 cm W x 38 cm D x 32 cm H', 'in_stock', 1, 1, 4.90, 39),
(15, 6, 'Grandeur Media Wall with Acoustic Wood Slats', 'grandeur-media-wall-acoustic-slats', 'JF-TVU-015', 'Full wall entertainment backdrop with acoustic sound-absorbing walnut slats and stone bottom unit.', 'A complete luxury media wall package including vertical acoustic PET felt walnut slats (sound dampening) and a floor-standing sintered stone drawer console with ambient backlighting.', 'Sintered Stone, MDF & Walnut Slats', 'Matte Black & Walnut', 'Natural Wood Veneer & Stone', '260 cm W x 42 cm D x 220 cm H', 'custom_size', 1, 1, 4.99, 36),

-- Modular Kitchens
(16, 7, 'Opulence Island Modular Kitchen Concept', 'opulence-island-kitchen-concept', 'JF-KTN-016', 'German-hardware modular kitchen with quartz waterfall island, acrylic shutters, and pantry unit.', 'State-of-the-art modular kitchen configuration. Features anti-scratch anti-fingerprint acrylic cabinetry, Blumotion soft-close tandem drawers, pull-out tall pantry unit, and seamless quartz waterfall island.', 'BWP Marine Ply, Acrylic & Quartz', 'Matte Charcoal & Champagne Gold', 'Anti-Fingerprint Super Matte', 'Custom Modular Layout (12x10 ft Base)', 'custom_size', 1, 1, 4.97, 28),
(17, 7, 'Nordic L-Shaped Modular Kitchen', 'nordic-l-shaped-modular-kitchen', 'JF-KTN-017', 'Contemporary L-shaped kitchen with fluted glass overheads, spice pullouts, and Hafele fittings.', 'Smart L-shaped layout optimized for modern apartments. Features hydraulic lift-up overhead cabinets, corner carousel organizer, built-in microwave niche, and 710-grade boiling waterproof plywood.', '710 BWP Plywood & PU Paint', 'Sage Green & Warm White', 'Matte PU Lacquer', 'Custom L-Shape (10x8 ft)', 'custom_size', 0, 1, 4.88, 21),

-- Study & Desks
(18, 8, 'Executive Walnut Ergonomic Work Desk', 'executive-walnut-ergonomic-desk', 'JF-DSK-018', 'Premium 180cm executive desk with wireless charging pad, cable spine, and biometric lock drawers.', 'Designed for modern leaders, the Executive Desk incorporates built-in QI fast wireless charging, invisible brush-grommet cable management, and soft-close storage with fingerprint lock.', 'American Walnut Veneer & Steel', 'Rich Walnut & Matte Black', 'Anti-Scratch Polyurethane', '180 cm W x 80 cm D x 76 cm H', 'in_stock', 1, 1, 4.92, 53),
(19, 8, 'Atelier Dual-Motor Sit-Stand Smart Desk', 'atelier-dual-motor-sit-stand-desk', 'JF-DSK-019', 'Electric motorized height adjustable standing desk with 4 preset memory and solid oak desktop.', 'Ultra-quiet dual motor system with anti-collision sensors, 4 programmable height presets (65cm to 125cm), and a massive solid European oak desktop.', 'Solid Oak & Heavy Duty Steel', 'Natural Oak & White Frame', 'UV Cured Matte Coating', '160 cm W x 75 cm D x 65-125 cm H', 'in_stock', 0, 1, 4.90, 34),

-- Shoe & Entryway Units
(20, 9, 'Modena Modular Rotating Shoe & Entryway Console', 'modena-modular-shoe-entryway-cabinet', 'JF-SHO-020', 'Space-saving shoe organizer holding 24 pairs with padded dressing bench and upper coat pegs.', 'An all-in-one entryway solution holding up to 24 pairs of shoes in rotating tilt compartments, paired with a high-density padded bench and upper coat/bag pegs.', 'Marine Grade Plywood & Fabric', 'Slate Grey & Oak', 'Scratch-Proof Laminate', '120 cm W x 38 cm D x 190 cm H', 'in_stock', 1, 1, 4.81, 26),

-- Custom Bespoke Designs
(21, 10, 'Bespoke Wall-to-Wall Fitted Wardrobe System', 'bespoke-tailor-made-modular-wardrobe', 'JF-CST-021', 'Custom floor-to-ceiling fitted wardrobe engineered to your room blueprint with choice of 50+ finishes.', 'Schedule a consultation with our master designers. We take 3D laser measurements of your space, design internal compartments for your wardrobe needs, and build with factory-precision CNC machining.', 'Teak, BWP Ply & Fluted Glass', 'Custom (50+ Shade Options)', 'Custom Choice', 'Custom Built to Blueprint', 'custom_size', 1, 1, 5.00, 67),
(22, 10, 'Architectural Bar Cabinet & Wine Showcase', 'architectural-bar-cabinet-wine-display', 'JF-CST-022', 'Luxury home bar with stemware racks, tempered glass wine cooler niche, and mirror back.', 'Showcase your spirits collection in this artisanal bar unit. Features brass lattice doors, pull-out preparation shelf, dimmable amber LED lighting, and lockable storage.', 'Solid Walnut & Tinted Mirror', 'Smoked Walnut & Brass', 'Hand Waxed Satin', '110 cm W x 50 cm D x 175 cm H', 'in_stock', 1, 1, 4.89, 31);

-- =============================================================================
-- SEED DATA: Gallery Images
-- =============================================================================
INSERT INTO `gallery_images` (`id`, `title`, `category_tag`, `image_url`, `description`, `sort_order`) VALUES
(1, 'Master Suite Smoked Glass Wardrobe Installation', 'Wardrobes', 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80', 'Custom floor-to-ceiling sliding glass wardrobe with internal LED channel lighting in Mumbai Penthouse.', 1),
(2, 'Grand Winged Velvet King Bed Setup', 'Beds', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80', 'Windsor Royal King Bed with fluted bedside tables and acoustic fabric wall paneling.', 2),
(3, 'Fluted Vanity Dresser & LED Smart Mirror', 'Dressing Tables', 'https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=1200&q=80', 'Custom bedroom vanity console with fluted drawer fronts and touch-dimmable circular mirror.', 3),
(4, 'Milano Modular Velvet Sectional in Living Space', 'Living & Sofas', 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80', 'Deep charcoal modular seating paired with nesting Calacatta gold marble coffee tables.', 4),
(5, 'Solid Burma Teak 8-Seater Dining Installation', 'Dining Sets', 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80', 'Monumental 45mm solid teak dining table with sculptured cast iron base in a villa setting.', 5),
(6, 'Acoustic Wood Slatted Media Entertainment Wall', 'TV & Media Units', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', 'PET felt acoustic walnut slats with floating sintered stone TV console.', 6),
(7, 'Opulence Island Kitchen with Quartz Waterfall', 'Modular Kitchens', 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80', 'Handleless acrylic kitchen cabinetry with integrated breakfast bar and Blum motion hardware.', 7),
(8, 'Executive Walnut Smart Workspace Suite', 'Study & Desks', 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80', 'Walnut veneer desk with hidden cable trough and ergonomic leather high-back chair.', 8),
(9, 'Bespoke Walk-in Closet & Master Dressing Room', 'Custom Bespoke', 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80', 'Full master closet architectural layout tailored to room dimensions.', 9);

-- Product Images mapping
INSERT INTO `product_images` (`product_id`, `image_url`, `alt_text`, `is_primary`, `sort_order`) VALUES
(1, 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80', 'Aspen Wardrobe Main View', 1, 1),
(2, 'https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=1200&q=80', 'Belgrave Solid Wood Wardrobe', 1, 1),
(3, 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80', 'Elysian Walk-in Closet', 1, 1),
(4, 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80', 'Windsor Royal King Bed Main', 1, 1),
(5, 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80', 'Monaco Storage Platform Bed', 1, 1),
(6, 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80', 'Kyoto Low Platform Teak Bed', 1, 1),
(7, 'https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=1200&q=80', 'Vogue Fluted Vanity Dresser', 1, 1),
(8, 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=1200&q=80', 'Celeste Floating Wall Console', 1, 1),
(9, 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80', 'Milano Modular Velvet Sectional', 1, 1),
(10, 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80', 'Verona L-Shaped Sofa', 1, 1),
(11, 'https://images.unsplash.com/photo-1580481077195-c3f25c7e11eb?auto=format&fit=crop&w=1200&q=80', 'Aura Swivel Armchair', 1, 1),
(12, 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80', 'Kyoto Teak Dining Table', 1, 1),
(13, 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80', 'Siena Marble Dining Table', 1, 1),
(14, 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', 'Milano Floating TV Console', 1, 1),
(15, 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1200&q=80', 'Grandeur Media Wall', 1, 1),
(16, 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80', 'Opulence Island Kitchen', 1, 1),
(17, 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80', 'Nordic L-Shaped Kitchen', 1, 1),
(18, 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80', 'Executive Walnut Work Desk', 1, 1),
(19, 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=1200&q=80', 'Atelier Sit Stand Desk', 1, 1),
(20, 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80', 'Modena Shoe Cabinet', 1, 1),
(21, 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80', 'Bespoke Wardrobe System', 1, 1),
(22, 'https://images.unsplash.com/photo-1594671581654-2785e017480a?auto=format&fit=crop&w=1200&q=80', 'Architectural Bar Cabinet', 1, 1);
