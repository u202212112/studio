'use client';

import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getProductById } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);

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

          <div className="space-y-4">
            <h3 className="text-lg font-medium">Size</h3>
            <RadioGroup defaultValue="medium" className="flex gap-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="small" id="small" />
                <Label htmlFor="small">Small</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="medium" id="medium" />
                <Label htmlFor="medium">Medium</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="large" id="large" />
                <Label htmlFor="large">Large</Label>
              </div>
            </RadioGroup>
          </div>
          
          <Button size="lg" className="w-full mt-4">Add to Cart</Button>
        </div>
      </div>
    </div>
  );
}
