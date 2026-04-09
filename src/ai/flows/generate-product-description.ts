'use server';
/**
 * @fileOverview A Genkit flow for generating creative and elegant product descriptions for Sonali Cakes.
 *
 * - generateProductDescription - A function that handles the product description generation process.
 * - GenerateProductDescriptionInput - The input type for the generateProductDescription function.
 * - GenerateProductDescriptionOutput - The return type for the generateProductDescription function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateProductDescriptionInputSchema = z.object({
  name: z.string().describe('The name of the cake or product (e.g., "Strawberry Dream Cake", "Velvet Rose Cupcakes").'),
  flavor: z.string().describe('Key flavors of the product (e.g., "Vanilla bean, strawberry shortcake, chocolate ganache").'),
  ingredients: z.string().describe('Highlight ingredients (e.g., "Fresh strawberries, organic vanilla extract, rich cocoa powder, farm-fresh eggs").'),
  occasion: z.string().describe('Suitable occasions for the product (e.g., "Weddings, birthdays, anniversaries, corporate events").'),
});
export type GenerateProductDescriptionInput = z.infer<typeof GenerateProductDescriptionInputSchema>;

const GenerateProductDescriptionOutputSchema = z.object({
  description: z.string().describe('A creative and elegant product description for the cake or product.'),
});
export type GenerateProductDescriptionOutput = z.infer<typeof GenerateProductDescriptionOutputSchema>;

export async function generateProductDescription(input: GenerateProductDescriptionInput): Promise<GenerateProductDescriptionOutput> {
  return generateProductDescriptionFlow(input);
}

const generateProductDescriptionPrompt = ai.definePrompt({
  name: 'generateProductDescriptionPrompt',
  input: { schema: GenerateProductDescriptionInputSchema },
  output: { schema: GenerateProductDescriptionOutputSchema },
  prompt: `You are a sophisticated marketing copywriter for 'Sonali Cakes', a premium home bakery.
Your task is to craft an elegant, creative, and compelling product description for a new cake or product listing.
The description should highlight the product's unique appeal, premium quality, and suitability for special occasions.
Focus on creating a soft, visually appealing, and delicious impression, reflecting the brand's aesthetic.

Here are the details for the product:
Product Name: {{{name}}}
Key Flavors: {{{flavor}}}
Highlight Ingredients: {{{ingredients}}}
Suitable Occasions: {{{occasion}}}

Craft a description that will entice customers and make them visualize the delightful experience of this 'Sonali Cakes' creation.`,
});

const generateProductDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProductDescriptionFlow',
    inputSchema: GenerateProductDescriptionInputSchema,
    outputSchema: GenerateProductDescriptionOutputSchema,
  },
  async (input) => {
    const { output } = await generateProductDescriptionPrompt(input);
    if (!output) {
      throw new Error('Failed to generate product description.');
    }
    return output;
  }
);
