import dogFood from '@/assets/dog-food.jpg';
import catFood from '@/assets/cat-food.jpg';
import birdFood from '@/assets/bird-food.jpg';
import fishFood from '@/assets/fish-food.jpg';

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export const products: Product[] = [
  // Dogs - 12 products
  { id: 'd1', name: 'Royal Canin Adult Dog Food', price: 1299, image: dogFood, category: 'dogs' },
  { id: 'd2', name: 'Pedigree Adult Dry Dog Food', price: 899, image: dogFood, category: 'dogs' },
  { id: 'd3', name: 'Drools Chicken & Egg Adult Dog Food', price: 1499, image: dogFood, category: 'dogs' },
  { id: 'd4', name: 'Purepet Chicken & Vegetables', price: 749, image: dogFood, category: 'dogs' },
  { id: 'd5', name: 'Farmina N&D Grain Free', price: 2299, image: dogFood, category: 'dogs' },
  { id: 'd6', name: 'Orijen Original Dog Food', price: 3499, image: dogFood, category: 'dogs' },
  { id: 'd7', name: 'Acana Heritage Dog Food', price: 2899, image: dogFood, category: 'dogs' },
  { id: 'd8', name: 'Canidae All Life Stages', price: 2199, image: dogFood, category: 'dogs' },
  { id: 'd9', name: 'Taste of the Wild High Prairie', price: 2499, image: dogFood, category: 'dogs' },
  { id: 'd10', name: 'Blue Buffalo Life Protection', price: 1899, image: dogFood, category: 'dogs' },
  { id: 'd11', name: 'Wellness CORE Grain-Free', price: 2699, image: dogFood, category: 'dogs' },
  { id: 'd12', name: 'Merrick Grain Free Recipe', price: 2399, image: dogFood, category: 'dogs' },

  // Cats - 12 products
  { id: 'c1', name: 'Whiskas Adult Dry Cat Food', price: 599, image: catFood, category: 'cats' },
  { id: 'c2', name: 'Royal Canin Feline Health', price: 1199, image: catFood, category: 'cats' },
  { id: 'c3', name: 'Meo Persian Adult Cat Food', price: 799, image: catFood, category: 'cats' },
  { id: 'c4', name: 'Purina Pro Plan Adult Cat', price: 1499, image: catFood, category: 'cats' },
  { id: 'c5', name: 'Farmina N&D Feline Grain Free', price: 1899, image: catFood, category: 'cats' },
  { id: 'c6', name: 'Orijen Cat & Kitten Formula', price: 2999, image: catFood, category: 'cats' },
  { id: 'c7', name: 'Acana Regionals Wild Prairie', price: 2499, image: catFood, category: 'cats' },
  { id: 'c8', name: 'Blue Buffalo Wilderness', price: 1799, image: catFood, category: 'cats' },
  { id: 'c9', name: 'Instinct Original Grain-Free', price: 2199, image: catFood, category: 'cats' },
  { id: 'c10', name: 'Wellness CORE Grain-Free Cat', price: 2399, image: catFood, category: 'cats' },
  { id: 'c11', name: 'Taste of the Wild Rocky Mountain', price: 2099, image: catFood, category: 'cats' },
  { id: 'c12', name: 'Merrick Purrfect Bistro', price: 1999, image: catFood, category: 'cats' },

  // Birds - 12 products
  { id: 'b1', name: 'Vitapol Parrot Food Mix', price: 299, image: birdFood, category: 'birds' },
  { id: 'b2', name: 'Taiyo Pluss Discovery Bird Food', price: 399, image: birdFood, category: 'birds' },
  { id: 'b3', name: 'Petslife Premium Cockatiel Food', price: 449, image: birdFood, category: 'birds' },
  { id: 'b4', name: 'Zupreem FruitBlend Parrot Food', price: 899, image: birdFood, category: 'birds' },
  { id: 'b5', name: 'Kaytee Exact Rainbow Parakeet', price: 599, image: birdFood, category: 'birds' },
  { id: 'b6', name: 'Harrisons Adult Lifetime', price: 1299, image: birdFood, category: 'birds' },
  { id: 'b7', name: 'TOP Parrot Food Pellets', price: 1099, image: birdFood, category: 'birds' },
  { id: 'b8', name: 'Roudybush Daily Maintenance', price: 999, image: birdFood, category: 'birds' },
  { id: 'b9', name: 'Lafeber Classic Nutri-Berries', price: 799, image: birdFood, category: 'birds' },
  { id: 'b10', name: 'Pretty Bird Species Food', price: 1199, image: birdFood, category: 'birds' },
  { id: 'b11', name: 'Volkman Avian Science', price: 699, image: birdFood, category: 'birds' },
  { id: 'b12', name: 'Higgins Vita Seed Mix', price: 549, image: birdFood, category: 'birds' },

  // Fish - 12 products
  { id: 'f1', name: 'Taiyo Grow Fish Food', price: 149, image: fishFood, category: 'fish' },
  { id: 'f2', name: 'Tetra Goldfish Flakes', price: 249, image: fishFood, category: 'fish' },
  { id: 'f3', name: 'Hikari Cichlid Gold', price: 399, image: fishFood, category: 'fish' },
  { id: 'f4', name: 'API Tropical Flakes', price: 299, image: fishFood, category: 'fish' },
  { id: 'f5', name: 'Fluval Bug Bites', price: 499, image: fishFood, category: 'fish' },
  { id: 'f6', name: 'Omega One Super Color Flakes', price: 549, image: fishFood, category: 'fish' },
  { id: 'f7', name: 'New Life Spectrum Pellets', price: 699, image: fishFood, category: 'fish' },
  { id: 'f8', name: 'Northfin Community Formula', price: 799, image: fishFood, category: 'fish' },
  { id: 'f9', name: 'Sera Premium Spirulina Tabs', price: 449, image: fishFood, category: 'fish' },
  { id: 'f10', name: 'JBL NovoGranoMix', price: 599, image: fishFood, category: 'fish' },
  { id: 'f11', name: 'Tetra Min Tropical Crisps', price: 349, image: fishFood, category: 'fish' },
  { id: 'f12', name: 'Aqueon Tropical Granules', price: 399, image: fishFood, category: 'fish' },
];

export const getProductsByCategory = (category: string) => {
  return products.filter(product => product.category === category);
};
