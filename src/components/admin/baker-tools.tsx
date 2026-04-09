"use client";

import { useState } from 'react';
import { generateProductDescription } from '@/ai/flows/generate-product-description';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Wand2, Loader2, Copy, CheckCircle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export function BakerTools() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    flavor: '',
    ingredients: '',
    occasion: '',
  });

  const handleGenerate = async () => {
    if (!formData.name || !formData.flavor) {
      toast({
        title: "Missing Information",
        description: "Please provide at least a name and flavor.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const output = await generateProductDescription(formData);
      setResult(output.description);
    } catch (error) {
      console.error(error);
      toast({
        title: "Generation Failed",
        description: "Something went wrong while generating the description.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    toast({
      title: "Copied!",
      description: "Description copied to clipboard.",
    });
  };

  return (
    <section className="py-24 bg-primary/5">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4 mb-12">
           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-medium text-xs mb-2">
            <Wand2 className="w-3 h-3" />
            AI Baker's Tool
          </div>
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Marketing Assistant</h2>
          <p className="text-muted-foreground">Quickly generate elegant product descriptions for your new creations.</p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="border-none shadow-xl rounded-[2rem] overflow-hidden">
            <CardHeader>
              <CardTitle className="text-xl">Product Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Product Name</Label>
                <Input 
                  placeholder="e.g. Lavender Dream Cake" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label>Flavors</Label>
                <Input 
                  placeholder="e.g. Vanilla, Lavender, Honey" 
                  value={formData.flavor}
                  onChange={(e) => setFormData({...formData, flavor: e.target.value})}
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label>Key Ingredients</Label>
                <Input 
                  placeholder="e.g. Organic honey, dried lavender" 
                  value={formData.ingredients}
                  onChange={(e) => setFormData({...formData, ingredients: e.target.value})}
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label>Suitable Occasions</Label>
                <Input 
                  placeholder="e.g. Birthdays, Tea parties" 
                  value={formData.occasion}
                  onChange={(e) => setFormData({...formData, occasion: e.target.value})}
                  className="rounded-xl"
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                onClick={handleGenerate} 
                className="w-full rounded-xl h-12 shadow-md bg-accent"
                disabled={loading}
              >
                {loading ? <Loader2 className="animate-spin mr-2" /> : <Wand2 className="mr-2" />}
                Generate Description
              </Button>
            </CardFooter>
          </Card>

          <Card className="border-none shadow-xl rounded-[2rem] overflow-hidden bg-white/50 backdrop-blur-sm relative">
            <CardHeader>
              <CardTitle className="text-xl">Result</CardTitle>
            </CardHeader>
            <CardContent>
              {result ? (
                <div className="space-y-4 animate-in fade-in zoom-in duration-300">
                  <div className="p-6 bg-white rounded-2xl border border-primary/20 text-muted-foreground leading-relaxed h-[300px] overflow-auto">
                    {result}
                  </div>
                  <Button variant="outline" onClick={copyToClipboard} className="w-full rounded-xl">
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Text
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-[350px] text-muted-foreground space-y-4">
                  <Wand2 className="w-12 h-12 opacity-20" />
                  <p className="text-center px-8">Fill in the details and click generate to see AI magic.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
