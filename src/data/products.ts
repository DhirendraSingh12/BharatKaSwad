import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Turmeric Powder',
    description: 'Pure, organic turmeric powder sourced directly from Kerala farms. Rich in curcumin with anti-inflammatory properties.',
    price: 299,
    originalPrice: 349,
    image: 'https://images.pexels.com/photos/6544759/pexels-photo-6544759.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/6544759/pexels-photo-6544759.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/4198019/pexels-photo-4198019.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'turmeric',
    weight: '500g',
    inStock: true,
    rating: 4.8,
    reviewCount: 156,
    features: ['100% Organic', 'High Curcumin Content', 'Farm Fresh', 'No Additives'],
    nutritionalInfo: {
      calories: 312,
      protein: 9.7,
      carbs: 67.1,
      fat: 3.2
    }
  },
  {
    id: '2',
    name: 'Garam Masala Blend',
    description: 'Traditional blend of aromatic spices including cardamom, cinnamon, cloves, and black pepper. Perfect for Indian curries.',
    price: 249,
    originalPrice: 299,
    image: 'https://images.pexels.com/photos/4198390/pexels-photo-4198390.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/4198390/pexels-photo-4198390.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/4198019/pexels-photo-4198019.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'spice-blend',
    weight: '250g',
    inStock: true,
    rating: 4.7,
    reviewCount: 89,
    features: ['Hand Ground', 'Premium Quality', 'Authentic Recipe', 'Fresh Aroma']
  },
  {
    id: '3',
    name: 'Coriander Powder',
    description: 'Freshly ground coriander seeds with a warm, citrusy flavor. Essential for Indian cooking and perfect for everyday use.',
    price: 179,
    image: 'https://images.pexels.com/photos/4198390/pexels-photo-4198390.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/4198390/pexels-photo-4198390.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'single-spice',
    weight: '500g',
    inStock: true,
    rating: 4.6,
    reviewCount: 73,
    features: ['Freshly Ground', 'Rich Aroma', 'Premium Quality', 'No Preservatives']
  },
  {
    id: '4',
    name: 'Red Chili Powder',
    description: 'Fiery red chili powder made from the finest Kashmiri chilies. Adds heat and vibrant color to your dishes.',
    price: 199,
    originalPrice: 229,
    image: 'https://images.pexels.com/photos/4198019/pexels-photo-4198019.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/4198019/pexels-photo-4198019.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'single-spice',
    weight: '250g',
    inStock: true,
    rating: 4.9,
    reviewCount: 124,
    features: ['Kashmiri Variety', 'Rich Color', 'Medium Heat', 'Sun Dried']
  },
  {
    id: '5',
    name: 'Cumin Powder',
    description: 'Aromatic cumin powder with an earthy, warm flavor. Perfect for tempering and seasoning various Indian dishes.',
    price: 189,
    image: 'https://images.pexels.com/photos/6544759/pexels-photo-6544759.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/6544759/pexels-photo-6544759.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'single-spice',
    weight: '250g',
    inStock: true,
    rating: 4.5,
    reviewCount: 67,
    features: ['Premium Quality', 'Fresh Ground', 'Strong Aroma', 'Pure & Natural']
  },
  {
    id: '6',
    name: 'Curry Leaves Powder',
    description: 'Dried and ground curry leaves powder that adds authentic South Indian flavor to your dishes.',
    price: 149,
    image: 'https://images.pexels.com/photos/4198390/pexels-photo-4198390.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/4198390/pexels-photo-4198390.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'single-spice',
    weight: '100g',
    inStock: false,
    rating: 4.4,
    reviewCount: 45,
    features: ['South Indian', 'Sun Dried', 'Aromatic', 'Traditional']
  },
  {
    id: '7',
    name: 'Biryani Masala',
    description: 'Special blend of spices crafted for making authentic biryanis. Contains saffron, star anise, and bay leaves.',
    price: 329,
    originalPrice: 379,
    image: 'https://images.pexels.com/photos/4198019/pexels-photo-4198019.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/4198019/pexels-photo-4198019.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'spice-blend',
    weight: '200g',
    inStock: true,
    rating: 4.8,
    reviewCount: 98,
    features: ['Contains Saffron', 'Restaurant Style', 'Premium Blend', 'Authentic Recipe']
  },
  {
    id: '8',
    name: 'Sambar Masala',
    description: 'Traditional South Indian sambar masala powder with fenugreek, coriander, and red chilies.',
    price: 219,
    image: 'https://images.pexels.com/photos/6544759/pexels-photo-6544759.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/6544759/pexels-photo-6544759.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'spice-blend',
    weight: '250g',
    inStock: true,
    rating: 4.6,
    reviewCount: 72,
    features: ['Authentic Recipe', 'Homemade Style', 'Fresh Ground', 'Traditional Blend']
  }
];

export const categories = [
  { id: 'all', name: 'All Products', count: products.length },
  { id: 'turmeric', name: 'Turmeric', count: products.filter(p => p.category === 'turmeric').length },
  { id: 'spice-blend', name: 'Spice Blends', count: products.filter(p => p.category === 'spice-blend').length },
  { id: 'single-spice', name: 'Single Spices', count: products.filter(p => p.category === 'single-spice').length }
];