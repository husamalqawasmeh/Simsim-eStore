import { Product, FlashDeal, StoreBranch } from '../types';

export const CATEGORIES = [
  { id: 'all', name: 'All Products', icon: 'Sparkles', count: 18 },
  { id: 'smartphones', name: 'Smartphones & Tablets', icon: 'Smartphone', count: 5 },
  { id: 'laptops', name: 'Laptops & Mac', icon: 'Laptop', count: 4 },
  { id: 'audio', name: 'Audio & Hi-Fi', icon: 'Headphones', count: 4 },
  { id: 'gaming', name: 'Gaming & Consoles', icon: 'Gamepad2', count: 3 },
  { id: 'cameras', name: 'Cameras & Drones', icon: 'Camera', count: 2 },
  { id: 'wearables', name: 'Smartwatches & Tech', icon: 'Watch', count: 3 },
] as const;

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Apple iPhone 16 Pro Max 256GB - Desert Titanium',
    brand: 'Apple',
    category: 'smartphones',
    priceAED: 5099,
    originalPriceAED: 5499,
    rating: 4.9,
    reviewCount: 428,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80'
    ],
    tag: 'Bestseller',
    stock: 14,
    isExpressDubaiDelivery: true,
    warranty: '2-Year Official Apple Care UAE Warranty',
    shortSpec: '6.9" Super Retina XDR OLED • Apple A18 Pro • 256GB Storage',
    description: 'The titanium powerhouse with A18 Pro chip, 48MP Fusion camera system with 5x Telephoto zoom, Camera Control button, and unmatched battery endurance.',
    features: [
      'A18 Pro Chip with 6-core GPU',
      '6.9-inch Super Retina XDR ProMotion 120Hz',
      'Grade 5 Titanium Design',
      '4K 120 fps Dolby Vision recording'
    ],
    specs: {
      'Display': '6.9" Super Retina XDR OLED',
      'Storage': '256GB NVMe',
      'Processor': 'Apple A18 Pro (3nm)',
      'Camera': '48MP Main + 48MP Ultra-wide + 12MP 5x Telephoto',
      'Battery': 'Up to 33 hours video playback',
      'SIM': 'Dual eSIM / Nano-SIM UAE Spec'
    },
    colors: [
      { name: 'Desert Titanium', hex: '#bfa897' },
      { name: 'Natural Titanium', hex: '#9e9992' },
      { name: 'Black Titanium', hex: '#2f3032' },
      { name: 'White Titanium', hex: '#f0f0ed' }
    ]
  },
  {
    id: 'prod-2',
    name: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
    brand: 'Sony',
    category: 'audio',
    priceAED: 1199,
    originalPriceAED: 1499,
    rating: 4.8,
    reviewCount: 310,
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'
    ],
    tag: 'Hot Deal',
    stock: 22,
    isExpressDubaiDelivery: true,
    warranty: '1-Year Sony Gulf Official Warranty',
    shortSpec: 'Dual-Processor ANC • 30hr Battery • LDAC Hi-Res Audio',
    isSale: true,
    description: 'Industry-leading noise cancellation powered by two processors and 8 microphones. Exceptional sound engineered with carbon fiber precision.',
    features: [
      'Auto NC Optimizer for altitude & surroundings',
      'Up to 30 hours battery with fast charging (3 min = 3 hours)',
      'Speak-to-Chat smart pause technology',
      'Multipoint connection to 2 Bluetooth devices'
    ],
    specs: {
      'Driver Unit': '30mm Carbon Fiber Composite',
      'Frequency': '4 Hz - 40,000 Hz Hi-Res Audio',
      'Bluetooth': 'v5.2 with LDAC, AAC, SBC',
      'Weight': '250g Ultra-lightweight'
    },
    colors: [
      { name: 'Midnight Black', hex: '#111111' },
      { name: 'Silver Platinum', hex: '#d1cec7' },
      { name: 'Smoky Blue', hex: '#2a3b4c' }
    ]
  },
  {
    id: 'prod-3',
    name: 'MacBook Pro 16" M3 Max 36GB RAM 1TB SSD - Space Black',
    brand: 'Apple',
    category: 'laptops',
    priceAED: 13999,
    originalPriceAED: 14799,
    rating: 5.0,
    reviewCount: 118,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80'
    ],
    tag: 'Exclusive',
    stock: 7,
    isExpressDubaiDelivery: true,
    warranty: '2-Year UAE Apple Official Warranty',
    shortSpec: '16.2" Liquid Retina XDR • M3 Max 14-Core • 36GB RAM • 1TB SSD',
    description: 'Extreme workstation performance for 3D renderers, developers, and music producers in Dubai. Liquid Retina XDR with 1600 nits peak HDR.',
    features: [
      'Apple M3 Max 14-core CPU, 30-core GPU',
      'Liquid Retina XDR display with ProMotion 120Hz',
      'Space Black anodized finish that resists fingerprints',
      'Up to 22 hours continuous battery life'
    ],
    specs: {
      'Screen': '16.2" Liquid Retina XDR (3456 x 2234)',
      'Memory': '36GB Unified Memory',
      'Storage': '1TB Ultra-fast NVMe SSD',
      'Ports': '3x Thunderbolt 4, HDMI, SDXC, MagSafe 3',
      'Weight': '2.16 kg'
    },
    colors: [
      { name: 'Space Black', hex: '#1e1f22' },
      { name: 'Silver', hex: '#e2e3e5' }
    ]
  },
  {
    id: 'prod-4',
    name: 'Sony PlayStation 5 Pro Console (2TB SSD) - UAE Edition',
    brand: 'Sony',
    category: 'gaming',
    priceAED: 3399,
    originalPriceAED: 3599,
    rating: 4.9,
    reviewCount: 284,
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80'
    ],
    tag: 'Hot Deal',
    stock: 9,
    isExpressDubaiDelivery: true,
    warranty: '1-Year Official Jumbo UAE Warranty',
    shortSpec: '2TB High-Speed NVMe SSD • 4K 120Hz PSSR AI Upscaling • Ray Tracing',
    description: 'PlayStation Spectral Super Resolution (PSSR), advanced ray tracing, and 60fps/120fps 4K fidelity for the ultimate gaming experience.',
    features: [
      'PlayStation Spectral Super Resolution AI upscaling',
      '2TB high-speed NVMe internal storage',
      'Wi-Fi 7 ultra-low latency online play',
      'Enhanced Ray Tracing hardware'
    ],
    specs: {
      'GPU': 'Upgraded RDNA Architecture (~16.7 TFLOPs)',
      'Storage': '2TB Custom High-Speed SSD',
      'Video Output': 'HDMI 2.1 4K 120Hz & 8K Support',
      'Audio': 'Tempest 3D AudioTech'
    },
    colors: [
      { name: 'Glacier White', hex: '#ffffff' }
    ]
  },
  {
    id: 'prod-5',
    name: 'Samsung Galaxy S24 Ultra 5G 512GB - Titanium Gray',
    brand: 'Samsung',
    category: 'smartphones',
    priceAED: 4399,
    originalPriceAED: 4999,
    rating: 4.9,
    reviewCount: 356,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80'
    ],
    tag: 'Bestseller',
    stock: 18,
    isExpressDubaiDelivery: true,
    warranty: '1-Year Samsung Gulf Warranty',
    description: 'Unleash Galaxy AI with Circle to Search, Live Translate, 200MP camera sensor, flat 6.8" 2600 nits Dynamic AMOLED display, and built-in S-Pen.',
    features: [
      'Galaxy AI integrated productivity & translation',
      'Built-in precision S-Pen stylus',
      '200MP Quad Telephoto Camera System',
      'Corning Gorilla Armor anti-reflective glass'
    ],
    specs: {
      'Display': '6.8" QHD+ Dynamic AMOLED 2X 120Hz',
      'Processor': 'Snapdragon 8 Gen 3 for Galaxy',
      'RAM & ROM': '12GB RAM / 512GB Storage',
      'Battery': '5000mAh with 45W Fast Charging'
    },
    colors: [
      { name: 'Titanium Gray', hex: '#636569' },
      { name: 'Titanium Black', hex: '#262729' },
      { name: 'Titanium Violet', hex: '#585068' }
    ]
  },
  {
    id: 'prod-6',
    name: 'DJI Mini 4 Pro Fly More Combo Plus (RC 2 Screen Remote)',
    brand: 'DJI',
    category: 'cameras',
    priceAED: 3999,
    originalPriceAED: 4399,
    rating: 4.9,
    reviewCount: 164,
    image: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=800&q=80'
    ],
    tag: 'Dubai Express',
    stock: 8,
    isExpressDubaiDelivery: true,
    warranty: '1-Year DJI Official UAE Warranty',
    description: 'Omnidirectional active obstacle sensing, true vertical shooting for Instagram/TikTok, 4K/60fps HDR video, and up to 45 mins extended flight time.',
    features: [
      'Under 249g ultra-lightweight design',
      'Omnidirectional Active Obstacle Avoidance',
      '4K/60fps HDR & 4K/100fps Slow Motion',
      '20km FHD Video Transmission (DJI O4)'
    ],
    specs: {
      'Camera': '1/1.3-inch CMOS 48MP f/1.7',
      'Flight Time': 'Up to 45 min per Intelligent Battery Plus',
      'Remote': 'DJI RC 2 with built-in 5.5" FHD Display',
      'Weight': '249g (Standard)'
    }
  },
  {
    id: 'prod-7',
    name: 'Apple Watch Ultra 2 GPS + Cellular 49mm Titanium',
    brand: 'Apple',
    category: 'wearables',
    priceAED: 3199,
    originalPriceAED: 3499,
    rating: 4.8,
    reviewCount: 202,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'
    ],
    tag: 'Bestseller',
    stock: 12,
    isExpressDubaiDelivery: true,
    warranty: '2-Year Official Apple Care UAE Warranty',
    shortSpec: '49mm Aerospace Titanium • 3000 nits Sapphire Display • 36hr Battery',
    description: 'Rugged aerospace-grade titanium case, precision dual-frequency GPS, 3000 nits display, 36-hour normal battery life, and 100m water resistance.',
    features: [
      'S9 SiP chip with Double Tap gesture control',
      'Brightest Apple display ever at 3000 nits',
      'Dual-frequency L1 and L5 GPS for pinpoint accuracy',
      'Depth gauge and water temperature sensor'
    ],
    specs: {
      'Case': '49mm Aerospace-grade Titanium',
      'Screen': 'Always-On Retina Sapphire Crystal (3000 nits)',
      'Battery': '36 hours regular / 72 hours Low Power Mode',
      'Water Resistance': '100m / EN13319 Dive Certified'
    },
    colors: [
      { name: 'Natural Titanium / Ocean Band Blue', hex: '#1e3a8a' },
      { name: 'Natural Titanium / Alpine Loop Orange', hex: '#ea580c' },
      { name: 'Black Titanium / Trail Loop Dark', hex: '#1f2937' }
    ]
  },
  {
    id: 'prod-8',
    name: 'ASUS ROG Zephyrus G16 OLED Gaming Laptop (RTX 4080)',
    brand: 'ASUS',
    category: 'laptops',
    priceAED: 9999,
    originalPriceAED: 10899,
    rating: 4.9,
    reviewCount: 89,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80'
    ],
    tag: 'Hot Deal',
    stock: 5,
    isExpressDubaiDelivery: true,
    warranty: '2-Year ASUS Perfect Warranty UAE',
    description: 'Ultra-sleek 1.85kg CNC aluminum chassis, ROG Nebula 2.5K 240Hz OLED display, Intel Core Ultra 9 processor, and NVIDIA GeForce RTX 4080 GPU.',
    features: [
      'Intel Core Ultra 9 185H processor with AI NPU',
      'NVIDIA GeForce RTX 4080 12GB GDDR6',
      '16" 2.5K 240Hz 0.2ms ROG Nebula OLED display',
      'Slash Lighting customizable lid LED array'
    ],
    specs: {
      'Processor': 'Intel Core Ultra 9 185H (16 cores)',
      'Graphics': 'NVIDIA RTX 4080 Laptop GPU 12GB',
      'RAM': '32GB LPDDR5X 7467MHz',
      'Storage': '2TB PCIe 4.0 NVMe SSD',
      'Display': '16.0" 2560x1600 240Hz 0.2ms OLED DCI-P3 100%'
    },
    colors: [
      { name: 'Eclipse Gray', hex: '#2c2d30' },
      { name: 'Platinum White', hex: '#f3f4f6' }
    ]
  },
  {
    id: 'prod-9',
    name: 'Bose QuietComfort Ultra Wireless Earbuds',
    brand: 'Bose',
    category: 'audio',
    priceAED: 999,
    originalPriceAED: 1249,
    rating: 4.7,
    reviewCount: 198,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80'
    ],
    tag: 'Dubai Express',
    stock: 25,
    isExpressDubaiDelivery: true,
    warranty: '1-Year Official Bose UAE Warranty',
    description: 'Breakthrough spatialized audio with Bose Immersive Audio. World-class CustomTune noise cancellation personalized to your ear shape.',
    features: [
      'Bose Immersive Audio 3D spatial soundstage',
      'CustomTune technology calibrates sound to your ears',
      'Quiet, Aware, and Immersion modes',
      'Up to 24 hours total playback with charging case'
    ],
    specs: {
      'Battery': '6 hours earbuds / 24 hours total with case',
      'Microphones': '4 microphones per earbud',
      'IP Rating': 'IPX4 sweat and weather resistant',
      'Bluetooth': 'Bluetooth 5.3 with Snapdragon Sound'
    },
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'White Smoke', hex: '#e5e5e5' },
      { name: 'Lunar Blue', hex: '#1d3557' }
    ]
  },
  {
    id: 'prod-10',
    name: 'Sony Alpha 7 IV Full-Frame Mirrorless Camera (Body Only)',
    brand: 'Sony',
    category: 'cameras',
    priceAED: 7999,
    originalPriceAED: 8899,
    rating: 4.9,
    reviewCount: 94,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80'
    ],
    tag: 'Exclusive',
    stock: 6,
    isExpressDubaiDelivery: true,
    warranty: '2-Year Official Sony MEA Warranty',
    description: '33MP full-frame Exmor R sensor, BIONZ XR processing engine, 4K 60p 10-bit 4:2:2 recording, and real-time Eye AF for humans, animals, and birds.',
    features: [
      '33.0MP Full-frame back-illuminated Exmor R CMOS',
      'BIONZ XR image processor (8x more processing power)',
      '4K 60p 10-bit 4:2:2 video with S-Cinetone',
      '5.5-step 5-axis in-body optical image stabilization'
    ],
    specs: {
      'Sensor': '33.0 MP Full-Frame Exmor R CMOS',
      'ISO Range': '100 - 51,200 (Exp to 50 - 204,800)',
      'Autofocus': '759 phase-detection points (94% coverage)',
      'Viewfinder': '3.68M-dot Quad-VGA OLED'
    }
  },
  {
    id: 'prod-11',
    name: 'Samsung 65" OLED 4K Smart TV S95D (Glare-Free)',
    brand: 'Samsung',
    category: 'smart-home',
    priceAED: 7499,
    originalPriceAED: 8499,
    rating: 4.9,
    reviewCount: 76,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80'
    ],
    tag: 'Hot Deal',
    stock: 4,
    isExpressDubaiDelivery: true,
    warranty: '3-Year Official Samsung UAE Panel Warranty',
    description: 'World-first OLED Glare Free technology reduces reflections in bright Dubai sunlight. NQ4 AI Gen2 Processor and Pantone validated colors.',
    features: [
      'OLED Glare Free matte finish',
      'NQ4 AI Gen2 4K processor upscaling',
      'Motion Xcelerator 144Hz for fluid gaming',
      'Dolby Atmos with Top Channel Speakers'
    ],
    specs: {
      'Display Size': '65 Inch (163 cm)',
      'Resolution': '4K UHD (3840 x 2160) OLED',
      'Refresh Rate': '144Hz VRR / FreeSync Premium Pro',
      'Audio': '70W 4.2.2CH Dolby Atmos'
    }
  },
  {
    id: 'prod-12',
    name: 'Nintendo Switch OLED Model - Neon Blue & Neon Red',
    brand: 'Nintendo',
    category: 'gaming',
    priceAED: 1149,
    originalPriceAED: 1399,
    rating: 4.8,
    reviewCount: 312,
    image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&w=800&q=80'
    ],
    tag: 'Bestseller',
    stock: 30,
    isExpressDubaiDelivery: true,
    warranty: '1-Year Official Middle East Warranty',
    description: 'Vibrant 7-inch OLED screen with deep blacks and vivid colors, wide adjustable stand, enhanced audio, and 64GB internal storage.',
    features: [
      '7.0-inch multi-touch OLED screen',
      'Wired LAN port in dock for stable gaming',
      'Enhanced speakers for tabletop audio',
      'Versatile Handheld, Tabletop, and TV modes'
    ],
    specs: {
      'Screen': '7.0" OLED 720p (1080p in TV Mode)',
      'Storage': '64GB internal (MicroSD expandable)',
      'Battery': '4.5 - 9.0 hours runtime',
      'Weight': '420g with Joy-Con attached'
    }
  },
  {
    id: 'prod-13',
    name: 'Apple iPad Pro 13" M4 Ultra Retina Tandem OLED 256GB - Space Black',
    brand: 'Apple',
    category: 'smartphones',
    priceAED: 4699,
    originalPriceAED: 4999,
    rating: 4.9,
    reviewCount: 145,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=800&q=80'
    ],
    tag: 'Bestseller',
    stock: 15,
    isExpressDubaiDelivery: true,
    warranty: '2-Year Official Apple Care UAE Warranty',
    shortSpec: '13" Ultra Retina Tandem OLED • Apple M4 Chip • 256GB Storage',
    description: 'Impossibly thin 5.1mm design with breakthrough Tandem OLED Ultra Retina XDR display, M4 chip performance, and Apple Pencil Pro support.',
    features: [
      'Breakthrough Tandem OLED Ultra Retina XDR display',
      'Next-generation Apple M4 chip with neural engine',
      'Ultra-thin 5.1 mm unibody aluminum design',
      'Supports Apple Pencil Pro and Magic Keyboard'
    ],
    specs: {
      'Display': '13-inch Ultra Retina Tandem OLED (2752 x 2064)',
      'Chip': 'Apple M4 Chip (9-core CPU / 10-core GPU)',
      'Storage': '256GB NVMe',
      'Thickness': '5.1 mm Ultra-thin'
    },
    colors: [
      { name: 'Space Black', hex: '#1e1f22' },
      { name: 'Silver', hex: '#e2e3e5' }
    ]
  },
  {
    id: 'prod-14',
    name: 'Marshall Emberton II Portable Waterproof Bluetooth Speaker',
    brand: 'Marshall',
    category: 'audio',
    priceAED: 649,
    originalPriceAED: 799,
    rating: 4.8,
    reviewCount: 189,
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80'
    ],
    tag: 'Hot Deal',
    stock: 28,
    isExpressDubaiDelivery: true,
    warranty: '1-Year Official Marshall UAE Warranty',
    shortSpec: '360° True Stereophonic Sound • 30+ Hours Battery • IP67 Waterproof',
    isSale: true,
    description: 'Iconic Marshall vintage aesthetic with 30+ hours of portable playtime, IP67 dust and water resistance, and True Stereophonic multidirectional sound.',
    features: [
      'True Stereophonic 360-degree omnidirectional sound',
      '30+ hours of portable wireless playtime',
      'IP67 dust and water-resistant rugged build',
      'Stack Mode to connect multiple Emberton II speakers'
    ],
    specs: {
      'Play Time': '30+ hours on full charge (3h full charge)',
      'Water Resistance': 'IP67 Dust and Waterproof',
      'Bluetooth': 'Bluetooth 5.1 with Stack Mode',
      'Weight': '0.7 kg'
    },
    colors: [
      { name: 'Black and Brass', hex: '#1a1a1a' },
      { name: 'Cream', hex: '#d9d2c5' }
    ]
  },
  {
    id: 'prod-15',
    name: 'Anker Prime 27,650mAh 250W Multi-Device Fast Power Bank',
    brand: 'Anker',
    category: 'wearables',
    priceAED: 549,
    originalPriceAED: 629,
    rating: 4.9,
    reviewCount: 215,
    image: 'https://images.unsplash.com/photo-1609592426868-60197992c6b4?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1609592426868-60197992c6b4?auto=format&fit=crop&w=800&q=80'
    ],
    tag: 'Dubai Express',
    stock: 35,
    isExpressDubaiDelivery: true,
    warranty: '2-Year Official Anker UAE Warranty',
    shortSpec: '250W Multi-Device Fast Charge • Smart Digital Display • 27,650mAh',
    description: 'Massive 27,650mAh capacity airline-safe power bank with ultra-fast 250W total output capable of fast-charging two MacBooks and a phone simultaneously.',
    features: [
      '250W total multi-device output with PowerIQ 3.0',
      'Ultra-fast 170W USB-C recharge (full in 37 mins)',
      'Smart digital display with real-time wattage output',
      'TSA & Emirates Airline approved 99.54Wh capacity'
    ],
    specs: {
      'Capacity': '27,650mAh (99.54Wh)',
      'Total Output': '250W Max (140W single port)',
      'Ports': '2x USB-C + 1x USB-A',
      'Display': 'Smart TFT Color Display'
    }
  }
];

export const FEATURED_PRODUCTS: Product[] = [
  PRODUCTS[0],  // 1. Smartphone: Apple iPhone 16 Pro Max
  PRODUCTS[2],  // 2. Laptop: MacBook Pro 16" M3 Max
  PRODUCTS[1],  // 3. Wireless Headphones: Sony WH-1000XM5 (has isSale: true, red Sale badge)
  PRODUCTS[6],  // 4. Smartwatch: Apple Watch Ultra 2
  PRODUCTS[12], // 5. Tablet: Apple iPad Pro 13" M4 OLED
  PRODUCTS[13], // 6. Bluetooth Speaker: Marshall Emberton II (has isSale: true, red Sale badge)
  PRODUCTS[3],  // 7. Gaming Console: PlayStation 5 Pro Console
  PRODUCTS[14]  // 8. Power Bank: Anker Prime 27,650mAh 250W Power Bank
];

export const FLASH_DEALS: FlashDeal[] = [
  {
    id: 'deal-1',
    product: PRODUCTS[1], // Sony WH-1000XM5
    discountPercentage: 20,
    soldCount: 38,
    totalStock: 50,
    endsAt: new Date(Date.now() + 18 * 3600 * 1000 + 42 * 60 * 1000).toISOString()
  },
  {
    id: 'deal-2',
    product: PRODUCTS[4], // Galaxy S24 Ultra
    discountPercentage: 12,
    soldCount: 29,
    totalStock: 35,
    endsAt: new Date(Date.now() + 11 * 3600 * 1000 + 15 * 60 * 1000).toISOString()
  },
  {
    id: 'deal-3',
    product: PRODUCTS[8], // Bose Earbuds
    discountPercentage: 20,
    soldCount: 42,
    totalStock: 55,
    endsAt: new Date(Date.now() + 6 * 3600 * 1000 + 20 * 60 * 1000).toISOString()
  },
  {
    id: 'deal-4',
    product: PRODUCTS[11], // Nintendo Switch OLED
    discountPercentage: 18,
    soldCount: 47,
    totalStock: 60,
    endsAt: new Date(Date.now() + 23 * 3600 * 1000 + 50 * 60 * 1000).toISOString()
  }
];

export const STORE_BRANCHES: StoreBranch[] = [
  {
    id: 'branch-1',
    name: 'Dubai Mall Flagship Experience Centre',
    location: 'Level 2, Fashion & Tech Avenue, The Dubai Mall',
    area: 'Downtown Dubai',
    address: 'Financial Center Rd - Downtown Dubai - Dubai',
    timing: '10:00 AM - 12:00 AM Daily (Weekends till 1:00 AM)',
    phone: '+971 4 388 7700',
    isExpressPickupAvailable: true
  },
  {
    id: 'branch-2',
    name: 'Mall of the Emirates Showcase',
    location: 'Ground Floor, Near Metro Link Entrance',
    area: 'Al Barsha 1, Dubai',
    address: 'Sheikh Zayed Rd - Al Barsha 1 - Dubai',
    timing: '10:00 AM - 11:00 PM Daily',
    phone: '+971 4 341 5522',
    isExpressPickupAvailable: true
  },
  {
    id: 'branch-3',
    name: 'Deira Electronics Boulevard Hub',
    location: 'Al Sabkha Rd, Next to Naif Landmark',
    area: 'Deira Tech District, Dubai',
    address: 'Al Sabkha Road - Deira - Dubai',
    timing: '09:00 AM - 11:00 PM Daily',
    phone: '+971 4 226 8899',
    isExpressPickupAvailable: true
  }
];

export const UAE_AREAS = [
  'Dubai - Downtown & Business Bay',
  'Dubai - Marina & JBR',
  'Dubai - Palm Jumeirah',
  'Dubai - Deira & Bur Dubai',
  'Dubai - JVC & Dubai Hills',
  'Abu Dhabi - City Center',
  'Sharjah - Al Majaz & University City',
  'Ajman & Northern Emirates'
];
