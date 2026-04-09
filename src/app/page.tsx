import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Products } from '@/components/sections/products';
import { Gallery } from '@/components/sections/gallery';
import { Testimonials } from '@/components/sections/testimonials';
import { OrderCTA } from '@/components/sections/order-cta';
import { Contact } from '@/components/sections/contact';
import { WhatsAppFloat } from '@/components/ui/whatsapp-float';
import { BakerTools } from '@/components/admin/baker-tools';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Products />
      <Gallery />
      <Testimonials />
      <OrderCTA />
      <BakerTools />
      <Contact />
      <WhatsAppFloat />
      <Toaster />
    </main>
  );
}
