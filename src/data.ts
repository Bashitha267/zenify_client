export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  description: string;
  features: string[];
  details?: Record<string, string>;
  images?: string[];
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export const categories: Category[] = [
  { id: 'electronics', name: 'Electronics', icon: 'Laptop' },
  { id: 'gardening', name: 'Gardening', icon: 'Flower2' },
  { id: 'power-tools', name: 'Power Tools', icon: 'Drill' },
  { id: 'smart-home', name: 'Smart Home', icon: 'Lightbulb' },
  { id: 'fertilizers', name: 'Fertilizers', icon: 'Leaf' },
  { id: 'outdoor-decor', name: 'Outdoor Decor', icon: 'TreePine' },
];

export const products: Product[] = [
  {
    id: 1,
    name: 'Smart Cleaning Robot - WiFi Connected',
    category: 'smart-home',
    price: 229.00,
    originalPrice: 299.00,
    image: 'https://images.pexels.com/photos/7640443/pexels-photo-7640443.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.5,
    reviews: 231,
    description: 'Auto-cleaning robot vacuum with WiFi connectivity. Controlled via smartphone app with scheduling and voice control support.',
    features: [
      'Auto-cleaning robot vacuum with WiFi connectivity',
      'Controlled via smartphone app',
      'Supports scheduling and voice control',
      'Ideal for pet hair, carpets, and hard floors'
    ],
    details: {
      'Battery Life': 'Up to 120 minutes',
      'Charge Time': '3-4 hours',
      'Suction Power': '2000Pa',
      'Dustbin Capacity': '600ml',
      'App Control': 'iOS and Android',
      'Voice Control': 'Amazon Alexa, Google Assistant'
    },
    images: [
      'https://images.pexels.com/photos/7640443/pexels-photo-7640443.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/7641867/pexels-photo-7641867.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/7641868/pexels-photo-7641868.jpeg?auto=compress&cs=tinysrgb&w=600'
    ],
    badge: 'SAVE $70'
  },
  {
    id: 2,
    name: 'Professional Cordless Power Drill',
    category: 'power-tools',
    price: 159.99,
    originalPrice: 199.99,
    image: 'https://images.pexels.com/photos/5691621/pexels-photo-5691621.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.8,
    reviews: 412,
    description: 'High-performance cordless drill with 20V battery and variable speed control.',
    features: [
      '20V lithium-ion battery',
      'Variable speed trigger',
      '24-position clutch',
      'LED work light'
    ],
    details: {
      'Battery': '20V Li-Ion',
      'Chuck Size': '13mm',
      'Max Torque': '50Nm',
      'Weight': '1.2kg'
    },
    badge: '20% OFF'
  },
  {
    id: 3,
    name: 'Smart LED Light Bulbs - 4 Pack',
    category: 'smart-home',
    price: 49.99,
    originalPrice: 69.99,
    image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.6,
    reviews: 856,
    description: 'WiFi-enabled smart bulbs with 16 million colors and voice control compatibility.',
    features: [
      '16 million color options',
      'Voice control compatible',
      'Schedule and timer functions',
      'Energy efficient LED technology'
    ],
    details: {
      'Wattage': '10W (60W equivalent)',
      'Brightness': '800 lumens',
      'Lifespan': '25,000 hours',
      'Connectivity': 'WiFi 2.4GHz'
    }
  },
  {
    id: 4,
    name: 'Premium Garden Tool Set',
    category: 'gardening',
    price: 79.99,
    originalPrice: 99.99,
    image: 'https://images.pexels.com/photos/4505166/pexels-photo-4505166.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.7,
    reviews: 324,
    description: 'Complete 10-piece garden tool set with ergonomic handles and storage bag.',
    features: [
      '10 essential gardening tools',
      'Ergonomic soft-grip handles',
      'Rust-resistant stainless steel',
      'Includes convenient storage bag'
    ],
    details: {
      'Material': 'Stainless Steel',
      'Handle Type': 'Ergonomic Soft Grip',
      'Pieces': '10',
      'Bag': 'Included'
    }
  },
  {
    id: 5,
    name: 'Wireless Security Camera System',
    category: 'electronics',
    price: 299.99,
    originalPrice: 399.99,
    image: 'https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.4,
    reviews: 567,
    description: '4-camera wireless security system with night vision and motion detection.',
    features: [
      '1080p HD video quality',
      'Night vision up to 30ft',
      'Motion detection alerts',
      'Cloud and local storage options'
    ],
    details: {
      'Resolution': '1080p Full HD',
      'Field of View': '110 degrees',
      'Storage': 'Cloud + SD Card',
      'Cameras': '4 included'
    },
    badge: 'POPULAR'
  },
  {
    id: 6,
    name: 'Organic Plant Fertilizer - 5lb',
    category: 'fertilizers',
    price: 24.99,
    image: 'https://images.pexels.com/photos/4505168/pexels-photo-4505168.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.9,
    reviews: 1243,
    description: 'All-natural organic fertilizer for indoor and outdoor plants.',
    features: [
      '100% organic ingredients',
      'Slow-release formula',
      'Safe for vegetables and flowers',
      'Enriched with micronutrients'
    ],
    details: {
      'Weight': '5 pounds',
      'Type': 'Organic',
      'Coverage': 'Up to 500 sq ft',
      'NPK Ratio': '4-4-4'
    }
  },
  {
    id: 7,
    name: 'Smart Thermostat with WiFi',
    category: 'smart-home',
    price: 179.99,
    originalPrice: 249.99,
    image: 'https://images.pexels.com/photos/277559/pexels-photo-277559.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.7,
    reviews: 891,
    description: 'Energy-saving smart thermostat with learning capabilities and remote control.',
    features: [
      'Learns your schedule automatically',
      'Remote control via smartphone',
      'Energy usage reports',
      'Compatible with most HVAC systems'
    ],
    details: {
      'Display': 'Full color touchscreen',
      'Compatibility': 'Most 24V systems',
      'Connectivity': 'WiFi',
      'Sensors': 'Temperature & Humidity'
    },
    badge: 'SAVE $70'
  },
  {
    id: 8,
    name: 'Electric Lawn Mower - Cordless',
    category: 'gardening',
    price: 349.99,
    originalPrice: 449.99,
    image: 'https://images.pexels.com/photos/1453499/pexels-photo-1453499.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.6,
    reviews: 445,
    description: '40V cordless electric lawn mower with 16-inch cutting width.',
    features: [
      '40V lithium-ion battery',
      '16-inch cutting width',
      'Height adjustment 6 levels',
      'Foldable for easy storage'
    ],
    details: {
      'Battery': '40V 4.0Ah',
      'Cutting Width': '16 inches',
      'Runtime': 'Up to 40 minutes',
      'Weight': '15kg'
    }
  },
  {
    id: 9,
    name: 'LED Workbench Light',
    category: 'power-tools',
    price: 39.99,
    originalPrice: 59.99,
    image: 'https://images.pexels.com/photos/416320/pexels-photo-416320.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.5,
    reviews: 234,
    description: 'Bright LED workbench light with adjustable arm and magnetic base.',
    features: [
      'Ultra-bright LED technology',
      'Flexible adjustable arm',
      'Magnetic mounting base',
      'Energy efficient'
    ],
    details: {
      'Brightness': '1200 lumens',
      'Color Temperature': '5000K daylight',
      'Power': '12W',
      'Arm Length': '18 inches'
    }
  },
  {
    id: 10,
    name: 'Outdoor Solar Garden Lights - 8 Pack',
    category: 'outdoor-decor',
    price: 44.99,
    originalPrice: 64.99,
    image: 'https://images.pexels.com/photos/1008740/pexels-photo-1008740.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.4,
    reviews: 678,
    description: 'Solar-powered LED garden pathway lights with automatic on/off.',
    features: [
      'Solar-powered, no wiring needed',
      'Automatic dusk to dawn operation',
      'Weather-resistant design',
      'Easy installation'
    ],
    details: {
      'Quantity': '8 lights',
      'Runtime': '8-10 hours',
      'Material': 'Stainless steel',
      'Height': '15 inches'
    }
  },
  {
    id: 11,
    name: 'Bluetooth Wireless Earbuds',
    category: 'electronics',
    price: 79.99,
    originalPrice: 129.99,
    image: 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.3,
    reviews: 1456,
    description: 'Premium wireless earbuds with active noise cancellation and 24-hour battery life.',
    features: [
      'Active noise cancellation',
      '24-hour battery with case',
      'IPX7 water resistance',
      'Touch controls'
    ],
    details: {
      'Battery Life': '6hrs + 18hrs case',
      'Bluetooth': 'Version 5.2',
      'Water Resistance': 'IPX7',
      'Drivers': '10mm dynamic'
    },
    badge: 'BESTSELLER'
  },
  {
    id: 12,
    name: 'Portable Air Compressor',
    category: 'power-tools',
    price: 89.99,
    image: 'https://images.pexels.com/photos/5691625/pexels-photo-5691625.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.6,
    reviews: 334,
    description: 'Compact portable air compressor for tires, sports equipment, and inflatables.',
    features: [
      'Digital pressure gauge',
      'Auto shut-off function',
      'Built-in LED light',
      'Multiple nozzle attachments'
    ],
    details: {
      'Max Pressure': '150 PSI',
      'Power': '12V DC',
      'Weight': '2.5kg',
      'Cable Length': '3 meters'
    }
  }
];
