import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product-card';
import { getFeaturedProducts } from '@/lib/data';

export default function Home() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <section className="container mx-auto px-4 pt-12 text-center">
        <div className="mx-auto max-w-4xl">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Café AURA
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Discover the warmth of artisanal coffee, crafted with passion and precision.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button asChild>
              <Link href="/menu">Explore Menu</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/profile">My Profile &rarr;</Link>
            </Button>
          </div>
        </div>
        <div className="mt-12 flow-root">
          <div className="-m-2 rounded-xl bg-muted/20 p-2 ring-1 ring-inset ring-border lg:-m-4 lg:rounded-2xl lg:p-4">
            <Image
              src="https://placehold.co/1200x600.png"
              alt="Artisanal coffee with latte art"
              data-ai-hint="coffee latte art"
              width={1200}
              height={600}
              className="rounded-lg shadow-2xl ring-1 ring-border"
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Favorites of the Month
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Curated selections loved by our community.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
