import type { Product, ProductCategory } from '@/lib/types';

const products: Product[] = [
  {
    id: 'hc001',
    name: 'Classic Espresso',
    price: 3.5,
    description: 'A rich and aromatic shot of pure coffee bliss. The heart of all our coffee drinks, brewed to perfection.',
    image: 'https://placehold.co/600x600.png',
    'data-ai-hint': 'espresso shot',
    category: 'hot-coffee',
  },
  {
    id: 'hc002',
    name: 'Artisan Latte',
    price: 5.0,
    description: 'Our signature espresso with perfectly steamed milk, topped with a delicate layer of foam and beautiful latte art.',
    image: 'https://placehold.co/600x600.png',
    'data-ai-hint': 'latte art',
    category: 'hot-coffee',
    featured: true,
  },
  {
    id: 'hc003',
    name: 'Cozy Cappuccino',
    price: 4.75,
    description: 'A harmonious blend of espresso, steamed milk, and a thick, airy cap of foam. A timeless classic.',
    image: 'https://placehold.co/600x600.png',
    'data-ai-hint': 'cappuccino foam',
    category: 'hot-coffee',
  },
  {
    id: 'ic001',
    name: 'Iced Americano',
    price: 4.0,
    description: 'Chilled for a crisp and refreshing experience. Rich espresso shots are combined with water and served over ice.',
    image: 'https://placehold.co/600x600.png',
    'data-ai-hint': 'iced americano',
    category: 'iced-coffee',
  },
  {
    id: 'ic002',
    name: 'Cold Brew',
    price: 5.5,
    description: 'Steeped for 12 hours for a smooth, low-acid, and highly caffeinated coffee experience. Served chilled.',
    image: 'https://placehold.co/600x600.png',
    'data-ai-hint': 'cold brew coffee',
    category: 'iced-coffee',
    featured: true,
  },
  {
    id: 'ic003',
    name: 'Iced Caramel Macchiato',
    price: 5.75,
    description: 'A sweet and creamy treat. Layers of vanilla-flavored milk, espresso, and a rich caramel drizzle.',
    image: 'https://placehold.co/600x600.png',
    'data-ai-hint': 'iced caramel coffee',
    category: 'iced-coffee',
  },
  {
    id: 'p001',
    name: 'Almond Croissant',
    price: 4.5,
    description: 'A flaky, buttery croissant filled with a sweet almond paste and topped with toasted almonds.',
    image: 'https://placehold.co/600x600.png',
    'data-ai-hint': 'almond croissant',
    category: 'pastries',
    featured: true,
  },
  {
    id: 'p002',
    name: 'Blueberry Muffin',
    price: 3.75,
    description: 'A soft, moist muffin bursting with fresh blueberries and a hint of lemon zest.',
    image: 'https://placehold.co/600x600.png',
    'data-ai-hint': 'blueberry muffin',
    category: 'pastries',
  },
  {
    id: 'p003',
    name: 'Chocolate Chip Cookie',
    price: 3.0,
    description: 'A classic, warm cookie with generous chunks of rich chocolate. Perfectly chewy and delicious.',
    image: 'https://placehold.co/600x600.png',
    'data-ai-hint': 'chocolate chip cookie',
    category: 'pastries',
  },
];

export function getProducts() {
  return products;
}

export function getProductsByCategory(category: ProductCategory) {
  return products.filter((product) => product.category === category);
}

export function getFeaturedProducts() {
  return products.filter((product) => product.featured);
}

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}
