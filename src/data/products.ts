import { Product } from '../types/product';

export const categories = [
  'sparklers',
  'flower-pots',
  'ground-chakkars',
  'single-crackers',
  'bijili-crackers',
  'twinkling-stars',
  'multi-colour-shots',
  'suriyakalaa-brand',
  'garlands',
  'atom-bombs',
  'paper-bombs',
  'kids-special',
  'gun-items',
  'music-colour-shots',
  'fancy-colour-single-shots',
  'deluxe-crackers',
  'pencil-items',
  'gift-box'
];

export const allProducts: Product[] = [
  // Sparklers
  {
    id: '1',
    name: '7cm Electric Sparklers',
    category: 'sparklers',
    content: '10 pieces per box',
    actualPrice: 150,
    discountedPrice: 120,
    image: 'https://images.pexels.com/photos/1537008/pexels-photo-1537008.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.5,
    reviews: 127,
    description: 'Premium quality electric sparklers that produce bright golden sparks.',
    features: ['Long burning time', 'Bright golden sparks', 'Safe to use', 'Perfect for celebrations']
  },
  {
    id: '2',
    name: '12cm Color Sparklers',
    category: 'sparklers',
    content: '5 pieces per box',
    actualPrice: 200,
    discountedPrice: 160,
    image: 'https://images.pexels.com/photos/1684187/pexels-photo-1684187.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.3,
    reviews: 89,
    description: 'Colorful sparklers that produce multiple colored sparks.',
    features: ['Multi-color sparks', 'Extended burning time', 'Child-friendly', 'Festival special']
  },
  {
    id: '3',
    name: '15cm Giant Sparklers',
    category: 'sparklers',
    content: '3 pieces per box',
    actualPrice: 300,
    discountedPrice: 240,
    image: 'https://images.pexels.com/photos/1537005/pexels-photo-1537005.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.7,
    reviews: 156,
    description: 'Extra-long sparklers for grand celebrations.',
    features: ['Extra long burning', 'Intense sparks', 'Premium quality', 'Grand celebrations']
  },

  // Flower Pots
  {
    id: '4',
    name: 'Big Flower Pot',
    category: 'flower-pots',
    content: '1 piece',
    actualPrice: 80,
    discountedPrice: 65,
    image: 'https://images.pexels.com/photos/1537004/pexels-photo-1537004.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.4,
    reviews: 203,
    description: 'Beautiful flower-like sparks that create a stunning display.',
    features: ['Flower-like effects', 'Colorful display', 'Long duration', 'Safe for home use']
  },
  {
    id: '5',
    name: 'Special Flower Pot',
    category: 'flower-pots',
    content: '1 piece',
    actualPrice: 120,
    discountedPrice: 95,
    image: 'https://images.pexels.com/photos/1537003/pexels-photo-1537003.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.6,
    reviews: 178,
    description: 'Premium flower pot with enhanced color effects.',
    features: ['Enhanced colors', 'Premium quality', 'Extended show', 'Beautiful patterns']
  },

  // Ground Chakkars
  {
    id: '6',
    name: 'Big Ground Chakkar',
    category: 'ground-chakkars',
    content: '1 piece',
    actualPrice: 100,
    discountedPrice: 80,
    image: 'https://images.pexels.com/photos/1537002/pexels-photo-1537002.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.2,
    reviews: 145,
    description: 'Spinning ground chakkar with colorful sparks.',
    features: ['Fast spinning', 'Colorful sparks', 'Long duration', 'Ground level fun']
  },
  {
    id: '7',
    name: 'Special Ground Chakkar',
    category: 'ground-chakkars',
    content: '1 piece',
    actualPrice: 150,
    discountedPrice: 120,
    image: 'https://images.pexels.com/photos/1537001/pexels-photo-1537001.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.5,
    reviews: 167,
    description: 'Premium ground chakkar with multiple color changes.',
    features: ['Multiple colors', 'Extended spinning', 'Bright effects', 'Premium quality']
  },

  // Kids Special
  {
    id: '8',
    name: 'Pop Pop (Kids Safe)',
    category: 'kids-special',
    content: '20 pieces per box',
    actualPrice: 50,
    discountedPrice: 40,
    image: 'https://images.pexels.com/photos/1684188/pexels-photo-1684188.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.8,
    reviews: 267,
    description: 'Safe crackers specially designed for children.',
    features: ['Child-safe', 'No harmful effects', 'Gentle sound', 'Colorful packaging']
  },
  {
    id: '9',
    name: 'Snake Tablets',
    category: 'kids-special',
    content: '10 pieces per box',
    actualPrice: 30,
    discountedPrice: 25,
    image: 'https://images.pexels.com/photos/1684189/pexels-photo-1684189.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.3,
    reviews: 198,
    description: 'Fun snake-like tablets that create amusing effects.',
    features: ['Snake-like effects', 'Educational fun', 'Safe for kids', 'No loud sounds']
  },

  // Gift Boxes
  {
    id: '10',
    name: 'Deluxe Gift Box',
    category: 'gift-box',
    content: 'Assorted crackers',
    actualPrice: 1500,
    discountedPrice: 1200,
    image: 'https://images.pexels.com/photos/1537006/pexels-photo-1537006.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.9,
    reviews: 89,
    description: 'Premium gift box with assorted crackers for special occasions.',
    features: ['Variety of crackers', 'Beautiful packaging', 'Perfect for gifts', 'Premium selection']
  },

  // Multi Colour Shots
  {
    id: '11',
    name: '5 Shot Multi Color',
    category: 'multi-colour-shots',
    content: '1 piece',
    actualPrice: 200,
    discountedPrice: 160,
    image: 'https://images.pexels.com/photos/1537007/pexels-photo-1537007.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.6,
    reviews: 134,
    description: 'Multi-shot cracker with different colors in each shot.',
    features: ['5 different colors', 'Sequential shots', 'Bright display', 'Professional grade']
  },

  // Single Crackers
  {
    id: '12',
    name: 'Lakshmi Crackers',
    category: 'single-crackers',
    content: '10 pieces per box',
    actualPrice: 100,
    discountedPrice: 85,
    image: 'https://images.pexels.com/photos/1684190/pexels-photo-1684190.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.1,
    reviews: 156,
    description: 'Traditional single crackers for festive celebrations.',
    features: ['Traditional design', 'Loud sound', 'Festival favorite', 'Bulk quantity']
  },

  // More products for other categories
  {
    id: '13',
    name: 'Bijili Cracker',
    category: 'bijili-crackers',
    content: '5 pieces per box',
    actualPrice: 80,
    discountedPrice: 65,
    image: 'https://images.pexels.com/photos/1537009/pexels-photo-1537009.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.2,
    reviews: 112,
    description: 'Electric crackers with bright flashes.',
    features: ['Bright flashes', 'Electric effects', 'Quick succession', 'Exciting display']
  },

  {
    id: '14',
    name: 'Twinkling Stars',
    category: 'twinkling-stars',
    content: '1 piece',
    actualPrice: 150,
    discountedPrice: 125,
    image: 'https://images.pexels.com/photos/1684191/pexels-photo-1684191.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.7,
    reviews: 189,
    description: 'Beautiful twinkling star effects in the sky.',
    features: ['Star-like effects', 'Twinkling lights', 'Sky display', 'Romantic ambiance']
  },

  {
    id: '15',
    name: 'Garland Crackers',
    category: 'garlands',
    content: '100 pieces per string',
    actualPrice: 250,
    discountedPrice: 200,
    image: 'https://images.pexels.com/photos/1537010/pexels-photo-1537010.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.4,
    reviews: 167,
    description: 'String of crackers for continuous celebration.',
    features: ['Continuous firing', '100 pieces', 'Long celebration', 'Easy to use']
  }
];

export const featuredProducts = allProducts.filter(product => 
  ['1', '4', '8', '10', '11', '14', '6', '2'].includes(product.id)
);

export const getProductsByCategory = (category: string): Product[] => {
  return allProducts.filter(product => product.category === category);
};

export const getProductById = (id: string): Product | undefined => {
  return allProducts.find(product => product.id === id);
};