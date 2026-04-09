import { Instagram, Phone, MapPin, Mail, Cake, Heart } from 'lucide-react';
import Link from 'next/link';

export function Contact() {
  return (
    <footer id="contact" className="bg-secondary/80 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                <Cake className="w-6 h-6" />
              </div>
              <span className="font-headline text-2xl font-bold text-accent">Sonali Cakes</span>
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              Crafting sweet memories with designer cakes and artisanal bouquets. Based in Mumbai, delivering joy.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-accent shadow-sm hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://wa.me/91XXXXXXXXXX" target="_blank" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-accent shadow-sm hover:bg-primary transition-colors">
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-bold text-foreground border-b border-primary/20 pb-2">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Products', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase()}`} className="text-muted-foreground hover:text-accent transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-bold text-foreground border-b border-primary/20 pb-2">Our Services</h4>
            <ul className="space-y-4">
              {['Custom Designer Cakes', 'Flavored Cakes', 'Tiered Wedding Cakes', 'Bento Cakes', 'Gift Bouquets'].map((item) => (
                <li key={item} className="text-muted-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-bold text-foreground border-b border-primary/20 pb-2">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <span>Navi Mumbai, Maharashtra, India</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span>+91 XXXXXXXXXX</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span>hello@sonalicakes.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary/20 pt-8 text-center space-y-4">
          <p className="text-muted-foreground text-sm flex items-center justify-center gap-1">
            Made with <Heart className="w-4 h-4 text-accent fill-accent" /> by Sonali Cakes © {new Date().getFullYear()}
          </p>
          <div className="flex justify-center gap-6 text-xs text-muted-foreground/60">
            <a href="#" className="hover:text-accent">Privacy Policy</a>
            <a href="#" className="hover:text-accent">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
