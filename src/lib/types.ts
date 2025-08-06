export type ProductCategory = 'hot-coffee' | 'iced-coffee' | 'pastries';

export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: ProductCategory;
  featured?: boolean;
  'data-ai-hint'?: string;
};
