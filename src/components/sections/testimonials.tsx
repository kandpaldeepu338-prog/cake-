import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
  {
    name: 'Anjali Sharma',
    role: 'Birthday Celebration',
    content: 'The cake was absolutely stunning and tasted like a dream! Everyone at the party was asking where we got it. Sonali really put so much love into the details.',
    stars: 5,
    img: 'https://picsum.photos/seed/user1/100/100'
  },
  {
    name: 'Rohan Mehta',
    role: 'Anniversary Gift',
    content: 'I ordered a chocolate bouquet for my wife and she loved it. The quality of chocolate and the arrangement was premium. Highly recommend!',
    stars: 5,
    img: 'https://picsum.photos/seed/user2/100/100'
  },
  {
    name: 'Priya Verma',
    role: 'Corporate Event',
    content: 'Professional, timely, and delicious. The tiered cake was the star of our launch event. Thank you Sonali for the amazing service!',
    stars: 5,
    img: 'https://picsum.photos/seed/user3/100/100'
  }
];

export function Testimonials() {
  return (
    <section className="py-24 overflow-hidden relative">
      <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl -z-10"></div>
      
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-accent font-medium tracking-widest uppercase text-sm">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-headline font-bold text-foreground">What Our Clients Say</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <Card key={i} className="border-none shadow-lg rounded-[2.5rem] bg-white group hover:-translate-y-2 transition-transform duration-500">
              <CardContent className="p-10 space-y-6 relative">
                <Quote className="w-10 h-10 text-primary/30 absolute top-8 right-8" />
                <div className="flex gap-1">
                  {[...Array(t.stars)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed italic relative z-10">
                  "{t.content}"
                </p>
                <div className="flex items-center gap-4 pt-4 border-t border-primary/10">
                  <Avatar className="w-12 h-12 border-2 border-primary">
                    <AvatarImage src={t.img} />
                    <AvatarFallback>{t.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-bold text-foreground">{t.name}</h4>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
