
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ShoppingBag, Cake } from 'lucide-react';

const categories = [
  { id: 'designer', name: 'Designer Cakes' },
  { id: 'flavored', name: 'Flavored Cakes' },
  { id: 'tier', name: 'Tier Cakes' },
  { id: 'bento', name: 'Bento Cakes' },
  { id: 'bouquets', name: 'Bouquets' },
];

const products = [
  { id: 1, category: 'designer', name: 'Pink Floral Fantasy', desc: 'Hand-piped buttercream flowers on a moist vanilla base.', price: 'Starts ₹1200', img: 'designer-1' },
  { id: 2, category: 'flavored', name: 'Midnight Ganache', desc: 'Dark chocolate sponge layered with silken chocolate ganache.', price: 'Starts ₹800', img: 'flavor-1' },
  { id: 3, category: 'tier', name: 'Grand Celebration', desc: 'Elegant 3-tier cake with gold leaf and fresh orchids.', price: 'Starts ₹4500', img: 'tier-1' },
  { id: 4, category: 'bento', name: 'Love Note Bento', desc: 'Perfect mini-cake for two with personalized messages.', price: 'Starts ₹350', img: 'bento-1' },
  { id: 5, category: 'bouquets', name: 'Choco-Berry Delight', desc: 'Artisanal chocolate dipped strawberries in a bouquet.', price: 'Starts ₹999', img: 'bouquet-1' },
];

export function Products() {
  const [activeTab, setActiveTab] = useState('designer');

  return (
    <section id="products" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-accent font-medium tracking-widest uppercase text-sm">Our Collection</h2>
          <h3 className="text-4xl md:text-5xl font-headline font-bold text-foreground">Signature Creations</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Each of our cakes is a masterpiece designed to bring delight to your palate and beauty to your celebration.
          </p>
        </div>

        <Tabs defaultValue="designer" className="w-full" onValueChange={setActiveTab}>
          <div className="flex justify-center mb-12">
            <TabsList className="bg-white/50 border border-primary/20 h-auto p-2 rounded-full overflow-x-auto max-w-full flex">
              {categories.map((cat) => (
                <TabsTrigger
                  key={cat.id}
                  value={cat.id}
                  className="rounded-full px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-accent text-sm md:text-base transition-all whitespace-nowrap"
                >
                  {cat.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {categories.map((cat) => (
            <TabsContent key={cat.id} value={cat.id} className="animate-in fade-in slide-in-from-bottom-4 duration-500 outline-none">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products
                  .filter((p) => p.category === cat.id)
                  .map((product) => {
                    const imgData = PlaceHolderImages.find(img => img.id === product.img);
                    return (
                      <Card key={product.id} className="group border-none shadow-lg hover:shadow-2xl transition-all duration-500 rounded-[2rem] overflow-hidden bg-white">
                        <CardContent className="p-0">
                          <div className="relative h-72 w-full overflow-hidden bg-primary/5 flex items-center justify-center">
                            {imgData?.imageUrl ? (
                              <Image
                                src={imgData.imageUrl}
                                alt={product.name}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-700"
                                data-ai-hint={imgData.imageHint || 'cake'}
                              />
                            ) : (
                              <Cake className="w-12 h-12 text-accent/10" />
                            )}
                            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-accent font-bold text-sm z-10">
                              {product.price}
                            </div>
                          </div>
                          <div className="p-8 space-y-4">
                            <div className="space-y-2">
                              <h4 className="text-2xl font-headline font-bold text-foreground">{product.name}</h4>
                              <p className="text-muted-foreground text-sm line-clamp-2">{product.desc}</p>
                            </div>
                            <Button className="w-full rounded-full bg-secondary text-accent hover:bg-primary/50 border-none group" asChild>
                              <a href={`https://wa.me/91XXXXXXXXXX?text=Hi, I want to order the ${product.name}. Please share details.`} target="_blank">
                                <ShoppingBag className="w-4 h-4 mr-2" />
                                Order This
                              </a>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
