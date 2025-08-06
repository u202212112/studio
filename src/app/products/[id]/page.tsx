import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getProductById, getProducts } from '@/lib/data';
import { Separator } from '@/components/ui/separator';
import { ProductInteractions } from '@/components/product-interactions';

export async function generateStaticParams() {
  const products = getProducts();
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductDetailPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-5xl py-12">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="rounded-lg overflow-hidden shadow-lg">
          <Image
            src={product.image}
            alt={product.name}
            width={800}
            height={800}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <h1 className="font-headline text-4xl font-bold tracking-tight">{product.name}</h1>
            <p className="text-3xl mt-2 text-primary font-semibold">${product.price.toFixed(2)}</p>
          </div>
          
          <Separator />
          
          <p className="text-lg text-muted-foreground leading-relaxed">
            {product.description}
          </p>

          <ProductInteractions />
        </div>
      </div>
    </div>
  );
}
