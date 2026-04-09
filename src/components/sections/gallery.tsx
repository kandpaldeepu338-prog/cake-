
"use client";

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Instagram, Camera } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Gallery() {
  const galleryImages = PlaceHolderImages.filter(img => img.id.startsWith('gallery-'));

  return (
    <section id="gallery" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-accent font-medium tracking-widest uppercase text-sm">Our Portfolio</h2>
            <h3 className="text-4xl md:text-5xl font-headline font-bold text-foreground">Cake Gallery</h3>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            className="flex items-center gap-2 text-accent font-medium hover:underline transition-all"
          >
            <Instagram className="w-6 h-6" />
            Follow us on Instagram @SonaliCakes
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={cn(
                "relative aspect-square rounded-[2rem] overflow-hidden group cursor-pointer bg-white/50 flex items-center justify-center",
                i === 0 ? "md:col-span-2 md:row-span-2" : ""
              )}
            >
              {img.imageUrl ? (
                <>
                  <Image
                    src={img.imageUrl}
                    alt={img.description}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    data-ai-hint={img.imageHint}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Instagram className="text-white w-10 h-10 transform scale-0 group-hover:scale-100 transition-transform duration-500" />
                  </div>
                </>
              ) : (
                <Camera className="w-8 h-8 text-accent/10" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
