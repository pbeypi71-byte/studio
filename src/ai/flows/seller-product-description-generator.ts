'use server';
/**
 * @fileOverview A Genkit flow to generate compelling and SEO-friendly product descriptions.
 *
 * - sellerProductDescriptionGenerator - A function that handles the product description generation process.
 * - SellerProductDescriptionGeneratorInput - The input type for the sellerProductDescriptionGenerator function.
 * - SellerProductDescriptionGeneratorOutput - The return type for the sellerProductDescriptionGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SellerProductDescriptionGeneratorInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  category: z.string().describe('The category the product belongs to (e.g., "Men\'s Fashion", "Electronics").'),
  brand: z.string().describe('The brand of the product.'),
  price: z.number().optional().describe('The price of the product, if applicable.'),
  discount: z.number().optional().describe('The discount percentage, if any.'),
  size: z.string().optional().describe('Available sizes for the product (e.g., "S, M, L" or "UK 8, 10").'),
  color: z.string().optional().describe('Available colors for the product.'),
  keywords: z.string().optional().describe('Comma-separated keywords to include for SEO.'),
  additionalDetails: z.string().optional().describe('Any other specific features or selling points of the product.'),
});
export type SellerProductDescriptionGeneratorInput = z.infer<typeof SellerProductDescriptionGeneratorInputSchema>;

const SellerProductDescriptionGeneratorOutputSchema = z.object({
  description: z.string().describe('A compelling and SEO-friendly product description.'),
});
export type SellerProductDescriptionGeneratorOutput = z.infer<typeof SellerProductDescriptionGeneratorOutputSchema>;

export async function sellerProductDescriptionGenerator(input: SellerProductDescriptionGeneratorInput): Promise<SellerProductDescriptionGeneratorOutput> {
  return sellerProductDescriptionGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'sellerProductDescriptionPrompt',
  input: {schema: SellerProductDescriptionGeneratorInputSchema},
  output: {schema: SellerProductDescriptionGeneratorOutputSchema},
  prompt: `You are an expert copywriter specializing in creating compelling and SEO-friendly product descriptions for a premium fashion and multi-seller marketplace called 'Royal Bazzaar'.

Your task is to generate a product description based on the provided product details. The description should be engaging, highlight key features, and include relevant keywords to improve search engine visibility.

Product Name: {{{productName}}}
Category: {{{category}}}
Brand: {{{brand}}}
{{#if price}}Price: ₹{{{price}}}{{/if}}
{{#if discount}}Discount: {{{discount}}}%{{/if}}
{{#if size}}Sizes: {{{size}}}{{/if}}
{{#if color}}Colors: {{{color}}}{{/if}}
{{#if keywords}}Keywords: {{{keywords}}}{{/if}}
{{#if additionalDetails}}Additional Details: {{{additionalDetails}}}{{/if}}

Generate a detailed and attractive product description that is suitable for a premium marketplace. Focus on quality, style, and benefits for the customer. The description should be at least 150 words.
`,
});

const sellerProductDescriptionGeneratorFlow = ai.defineFlow(
  {
    name: 'sellerProductDescriptionGeneratorFlow',
    inputSchema: SellerProductDescriptionGeneratorInputSchema,
    outputSchema: SellerProductDescriptionGeneratorOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
