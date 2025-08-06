import { getProductsByCategory } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductCard } from '@/components/product-card';
import type { ProductCategory } from '@/lib/types';

const categories: { value: ProductCategory, label: string }[] = [
    { value: 'hot-coffee', label: 'Hot Coffee' },
    { value: 'iced-coffee', label: 'Iced Coffee' },
    { value: 'pastries', label: 'Pastries' },
]

export default function MenuPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Our Menu
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Handcrafted beverages and freshly baked goods to delight your senses.
        </p>
      </div>

      <Tabs defaultValue="hot-coffee" className="w-full">
        <TabsList className="grid w-full grid-cols-3 md:w-[400px] mx-auto">
            {categories.map((cat) => (
                <TabsTrigger key={cat.value} value={cat.value}>{cat.label}</TabsTrigger>
            ))}
        </TabsList>
        
        {categories.map((cat) => {
            const products = getProductsByCategory(cat.value);
            return (
                <TabsContent key={cat.value} value={cat.value}>
                    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8 pt-10">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </TabsContent>
            )
        })}
      </Tabs>
    </div>
  );
}
