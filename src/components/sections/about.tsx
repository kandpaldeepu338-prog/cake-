
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Heart, Sparkles, Star, User } from 'lucide-react';

export function About() {
  const sonaliImage = PlaceHolderImages.find(img => img.id === 'sonali-portrait');

  const features = [
    { icon: Heart, title: 'Made with Love', desc: 'Every cake is baked with passion and personal care.' },
    { icon: Sparkles, title: 'Designer Artistry', desc: 'Unique, custom designs tailored to your specific theme.' },
    { icon: Star, title: 'Premium Taste', desc: 'High-quality ingredients for an unforgettable flavor experience.' },
  ];

  return (
    <section id="about" className="py-24 bg-secondary/50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/30 rounded-[2rem] -rotate-3 transition-transform group-hover:rotate-0 duration-500"></div>
            <div className="relative h-[600px] rounded-[2rem] overflow-hidden shadow-xl bg-white flex items-center justify-center">
              {sonaliImage?.imageUrl ? (
                <Image
                  src={sonaliImage.imageUrl}
                  alt={sonaliImage.description}
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  data-ai-hint={sonaliImage.imageHint}
                />
              ) : (
                <User className="w-32 h-32 text-accent/10" />
              )}
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-accent font-medium tracking-widest uppercase text-sm">About the Baker</h2>
              <h3 className="text-4xl md:text-5xl font-headline font-bold text-foreground">Meet Sonali</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Passionate home baker creating designer and flavored cakes with love and creativity. What started as a small hobby in my kitchen has blossomed into a journey of sweet creations for your most cherished moments.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed italic">
                "I believe that a cake is more than just dessert; it's the centerpiece of a celebration and a carrier of joy."
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((f, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-2xl bg-white flex items-center justify-center text-accent shadow-sm border border-primary/20">
                    <f.icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-foreground">{f.title}</h4>
                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
