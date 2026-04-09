
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MessageCircle, ArrowRight, Cake } from 'lucide-react';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-cake');

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decorative Circles */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/30 text-accent font-medium text-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            100% Fresh & Hygienic
          </div>
          
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-headline font-bold leading-tight text-foreground">
              Delicious Designer <span className="text-accent">Cakes</span> Made with Love 🎂
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
              Custom cakes, bouquets & sweet creations for every occasion. We turn your sweet dreams into edible reality.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button size="lg" className="rounded-full h-14 px-8 text-lg bg-green-500 hover:bg-green-600 border-none shadow-lg pastel-shadow group" asChild>
              <a href="https://wa.me/91XXXXXXXXXX" target="_blank">
                <MessageCircle className="w-5 h-5 mr-2" />
                Order on WhatsApp
              </a>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg border-primary/50 text-accent hover:bg-primary/10 group" asChild>
              <a href="#products">
                View Cakes
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>
        </div>

        <div className="relative h-[500px] lg:h-[600px] w-full animate-in zoom-in fade-in duration-1000">
          <div className="absolute inset-0 bg-primary/20 rounded-[3rem] rotate-3 -z-10"></div>
          <div className="relative h-full w-full rounded-[3rem] overflow-hidden shadow-2xl pastel-shadow border-8 border-white bg-white/50 flex items-center justify-center">
            {heroImage?.imageUrl ? (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                priority
                data-ai-hint={heroImage.imageHint}
              />
            ) : (
              <Cake className="w-20 h-20 text-accent/20" />
            )}
          </div>
          
          {/* Floating Element 1 */}
          <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce duration-[3000ms]">
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white">
              <span className="font-bold">5★</span>
            </div>
            <div>
              <p className="text-sm font-bold">Excellent Reviews</p>
              <p className="text-xs text-muted-foreground">From 200+ customers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
