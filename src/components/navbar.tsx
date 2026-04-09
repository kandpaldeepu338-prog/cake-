"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Cake, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Cakes', href: '#products' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 flex items-center justify-between',
        isScrolled ? 'bg-background/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent'
      )}
    >
      <Link href="/" className="flex items-center gap-2 group">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground group-hover:scale-110 transition-transform">
          <Cake className="w-6 h-6" />
        </div>
        <span className="font-headline text-2xl font-bold text-accent tracking-tight">Sonali Cakes</span>
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="text-sm font-medium text-foreground/80 hover:text-accent transition-colors"
          >
            {link.name}
          </Link>
        ))}
        <Button variant="default" className="rounded-full shadow-md" asChild>
          <a href="https://wa.me/91XXXXXXXXXX" target="_blank">Order Now</a>
        </Button>
      </div>

      {/* Mobile Menu Button */}
      <button 
        className="md:hidden text-accent" 
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
      </button>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[64px] bg-background z-40 flex flex-col items-center pt-12 gap-8 md:hidden animate-in fade-in slide-in-from-top-4 duration-300">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-xl font-medium text-foreground"
            >
              {link.name}
            </Link>
          ))}
          <Button size="lg" className="rounded-full px-12" asChild>
            <a href="https://wa.me/91XXXXXXXXXX" target="_blank" onClick={() => setMobileMenuOpen(false)}>Order Now</a>
          </Button>
        </div>
      )}
    </nav>
  );
}
