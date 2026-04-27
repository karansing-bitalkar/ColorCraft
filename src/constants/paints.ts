import { Paint } from '../types';

export const PAINT_CATEGORIES = [
  { id: 'interior', name: 'Interior', icon: '🏠' },
  { id: 'exterior', name: 'Exterior', icon: '🏡' },
  { id: 'waterproofing', name: 'Waterproofing', icon: '💧' },
  { id: 'wood', name: 'Wood', icon: '🪵' },
  { id: 'metal', name: 'Metal', icon: '⚙️' },
  { id: 'automotive', name: 'Automotive', icon: '🚗' },
  { id: 'texture', name: 'Texture', icon: '🎨' },
  { id: 'primers', name: 'Primers', icon: '🖌️' },
  { id: 'tools', name: 'Tools', icon: '🛠️' },
];

export const PAINT_FINISHES = ['Matte', 'Eggshell', 'Satin', 'Semi-Gloss', 'Gloss'] as const;

// 100+ Premium Paint Colors
export const PAINT_COLORS = [
  // Whites & Neutrals (15)
  { name: 'Pure White', hex: '#FFFFFF' },
  { name: 'Cloud White', hex: '#F7F7F5' },
  { name: 'Ivory Tower', hex: '#FFF8DC' },
  { name: 'Warm Cream', hex: '#FFFACD' },
  { name: 'Pearl Essence', hex: '#F5F5F0' },
  { name: 'Soft Linen', hex: '#F0EAD6' },
  { name: 'Vanilla Cream', hex: '#F3E5AB' },
  { name: 'Antique White', hex: '#FAEBD7' },
  { name: 'Eggshell', hex: '#F0EDE5' },
  { name: 'Bone White', hex: '#E3DAC9' },
  { name: 'Swiss Coffee', hex: '#E8DCC4' },
  { name: 'Alabaster', hex: '#EDEAE0' },
  { name: 'Linen White', hex: '#EAE6D8' },
  { name: 'Canvas', hex: '#E5DCC3' },
  { name: 'Natural Beige', hex: '#E8D5C4' },
  
  // Grays (15)
  { name: 'Silver Cloud', hex: '#C0C0C0' },
  { name: 'Pale Gray', hex: '#D3D3D3' },
  { name: 'Stone Gray', hex: '#A9A9A9' },
  { name: 'Dolphin Gray', hex: '#828282' },
  { name: 'Slate Gray', hex: '#708090' },
  { name: 'Charcoal', hex: '#36454F' },
  { name: 'Graphite', hex: '#383838' },
  { name: 'Storm Cloud', hex: '#4A5459' },
  { name: 'Pewter', hex: '#8B8680' },
  { name: 'Cool Gray', hex: '#9999A1' },
  { name: 'Warm Gray', hex: '#9E9589' },
  { name: 'Ash Gray', hex: '#B2BEB5' },
  { name: 'Dove Gray', hex: '#929292' },
  { name: 'Cement', hex: '#8D918D' },
  { name: 'Titanium', hex: '#878681' },
  
  // Blues (12)
  { name: 'Sky Blue', hex: '#87CEEB' },
  { name: 'Ocean Breeze', hex: '#4682B4' },
  { name: 'Navy Blue', hex: '#000080' },
  { name: 'Royal Blue', hex: '#4169E1' },
  { name: 'Teal Blue', hex: '#008080' },
  { name: 'Powder Blue', hex: '#B0E0E6' },
  { name: 'Sapphire', hex: '#0F52BA' },
  { name: 'Coastal Blue', hex: '#5F9EA0' },
  { name: 'Denim Blue', hex: '#1560BD' },
  { name: 'Midnight Blue', hex: '#191970' },
  { name: 'Azure', hex: '#007FFF' },
  { name: 'Periwinkle', hex: '#CCCCFF' },
  
  // Greens (12)
  { name: 'Sage Green', hex: '#9DC183' },
  { name: 'Forest Green', hex: '#228B22' },
  { name: 'Mint Fresh', hex: '#98FF98' },
  { name: 'Olive Green', hex: '#808000' },
  { name: 'Emerald', hex: '#50C878' },
  { name: 'Seafoam', hex: '#93E9BE' },
  { name: 'Lime Green', hex: '#32CD32' },
  { name: 'Hunter Green', hex: '#355E3B' },
  { name: 'Moss Green', hex: '#8A9A5B' },
  { name: 'Jade', hex: '#00A86B' },
  { name: 'Pine Green', hex: '#01796F' },
  { name: 'Fern Green', hex: '#4F7942' },
  
  // Yellows & Golds (10)
  { name: 'Sunshine Yellow', hex: '#FFD700' },
  { name: 'Lemon Zest', hex: '#FFF44F' },
  { name: 'Golden Wheat', hex: '#F5DEB3' },
  { name: 'Mustard Yellow', hex: '#FFDB58' },
  { name: 'Butter Yellow', hex: '#FFFACD' },
  { name: 'Honey Gold', hex: '#DAA520' },
  { name: 'Canary Yellow', hex: '#FFEF00' },
  { name: 'Amber', hex: '#FFBF00' },
  { name: 'Marigold', hex: '#EAA221' },
  { name: 'Saffron', hex: '#F4C430' },
  
  // Oranges (8)
  { name: 'Tangerine', hex: '#F28500' },
  { name: 'Coral', hex: '#FF7F50' },
  { name: 'Peach', hex: '#FFE5B4' },
  { name: 'Terracotta', hex: '#E2725B' },
  { name: 'Burnt Orange', hex: '#CC5500' },
  { name: 'Apricot', hex: '#FBCEB1' },
  { name: 'Copper', hex: '#B87333' },
  { name: 'Rust', hex: '#B7410E' },
  
  // Reds & Pinks (10)
  { name: 'Crimson Red', hex: '#DC143C' },
  { name: 'Cherry Red', hex: '#DE3163' },
  { name: 'Burgundy', hex: '#800020' },
  { name: 'Rose Pink', hex: '#FF66CC' },
  { name: 'Blush Pink', hex: '#FFB6C1' },
  { name: 'Coral Pink', hex: '#F88379' },
  { name: 'Magenta', hex: '#FF00FF' },
  { name: 'Wine Red', hex: '#722F37' },
  { name: 'Raspberry', hex: '#E30B5C' },
  { name: 'Salmon', hex: '#FA8072' },
  
  // Purples (8)
  { name: 'Lavender', hex: '#E6E6FA' },
  { name: 'Purple Haze', hex: '#9370DB' },
  { name: 'Plum', hex: '#8E4585' },
  { name: 'Violet', hex: '#8F00FF' },
  { name: 'Lilac', hex: '#C8A2C8' },
  { name: 'Grape', hex: '#6F2DA8' },
  { name: 'Mauve', hex: '#E0B0FF' },
  { name: 'Amethyst', hex: '#9966CC' },
  
  // Browns (8)
  { name: 'Chocolate Brown', hex: '#7B3F00' },
  { name: 'Mocha', hex: '#967969' },
  { name: 'Chestnut', hex: '#954535' },
  { name: 'Walnut', hex: '#773F1A' },
  { name: 'Tan', hex: '#D2B48C' },
  { name: 'Caramel', hex: '#C68E17' },
  { name: 'Espresso', hex: '#4E3A2F' },
  { name: 'Taupe', hex: '#8B7D6B' },
  
  // Specialty Colors (7)
  { name: 'Metallic Silver', hex: '#C9C0BB' },
  { name: 'Metallic Gold', hex: '#D4AF37' },
  { name: 'Metallic Bronze', hex: '#CD7F32' },
  { name: 'Pearl White', hex: '#F8F6F0' },
  { name: 'Gunmetal', hex: '#2C3539' },
  { name: 'Champagne', hex: '#F7E7CE' },
  { name: 'Platinum', hex: '#E5E4E2' },
];

// Generate mock paint products
export const PAINTS: Paint[] = PAINT_COLORS.flatMap((color, colorIndex) => {
  const categories = ['interior', 'exterior'];
  return categories.map((category, catIndex) => ({
    id: `paint-${colorIndex}-${catIndex}`,
    name: `ColorCraft ${color.name}`,
    category,
    color: color.hex,
    colorName: color.name,
    finish: PAINT_FINISHES[Math.floor(Math.random() * PAINT_FINISHES.length)],
    price: Math.floor(Math.random() * 50) + 30,
    coverage: '350-400 sq ft per gallon',
    image: `https://images.unsplash.com/photo-${1562259949000 + colorIndex}?w=600&h=600&fit=crop`,
    description: `Premium ${category} paint in ${color.name}. Provides excellent coverage, durability, and a beautiful finish.`,
    features: [
      'Low VOC Formula',
      'Washable & Scrubbable',
      'Mildew Resistant',
      'One Coat Coverage',
      '10 Year Warranty'
    ],
    rating: 4 + Math.random(),
    reviews: Math.floor(Math.random() * 200) + 50,
    inStock: Math.random() > 0.1,
  }));
});

// Featured paints (first 12)
export const FEATURED_PAINTS = PAINTS.slice(0, 12);
