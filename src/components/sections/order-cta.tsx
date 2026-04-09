import { Button } from '@/components/ui/button';
import { MessageCircle, Gift } from 'lucide-react';

export function OrderCTA() {
  return (
    <section className="py-24 bg-accent relative overflow-hidden rounded-[3rem] mx-6 my-12">
      <div className="absolute top-0 right-0 p-12 opacity-10">
        <Gift className="w-64 h-64 text-white rotate-12" />
      </div>
      
      <div className="container mx-auto px-6 text-center space-y-8 relative z-10">
        <h2 className="text-4xl md:text-6xl font-headline font-bold text-white">Order Your Cake Now 🎉</h2>
        <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto">
          Planning a celebration? Let us make it special with a custom creation just for you.
        </p>
        <div className="pt-4">
          <Button size="lg" className="rounded-full h-16 px-12 text-xl bg-white text-accent hover:bg-white/90 shadow-2xl border-none transition-transform hover:scale-105" asChild>
            <a href="https://wa.me/91XXXXXXXXXX?text=Hi, I want to order a cake. Please share details." target="_blank">
              <MessageCircle className="w-6 h-6 mr-3 text-green-500" />
              Order on WhatsApp
            </a>
          </Button>
        </div>
        <p className="text-white/60 text-sm">
          Response time: Typically within 30 minutes
        </p>
      </div>
    </section>
  );
}
