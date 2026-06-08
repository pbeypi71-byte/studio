'use server';
/**
 * @fileOverview A GenAI-powered personal stylist that provides personalized fashion item and outfit recommendations.
 *
 * - royalStylistProductRecommendations - A function that generates fashion recommendations.
 * - RoyalStylistProductRecommendationsInput - The input type for the recommendation function.
 * - RoyalStylistProductRecommendationsOutput - The return type for the recommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RoyalStylistProductRecommendationsInputSchema = z.object({
  styleProfile: z
    .string()
    .describe("A detailed description of the customer's style preferences, body type, preferred colors, and any specific fashion needs or occasions."),
});
export type RoyalStylistProductRecommendationsInput = z.infer<
  typeof RoyalStylistProductRecommendationsInputSchema
>;

const RoyalStylistProductRecommendationsOutputSchema = z.object({
  itemRecommendations: z
    .array(
      z.object({
        productName: z.string().describe('The name or type of the recommended fashion item.'),
        category: z.string().describe('The category of the recommended item (e.g., Dress, Shoes, Accessory).'),
        reason: z.string().describe('A brief explanation of why this item is recommended based on the style profile and current trends.'),
      })
    )
    .describe('A list of personalized fashion item recommendations.'),
  outfitSuggestions: z
    .array(
      z.object({
        outfitDescription: z.string().describe('A description of the overall outfit concept.'),
        items: z
          .array(z.string())
          .describe('A list of individual product names or types that complete this outfit.'),
      })
    )
    .describe('A list of curated outfit suggestions.'),
});
export type RoyalStylistProductRecommendationsOutput = z.infer<
  typeof RoyalStylistProductRecommendationsOutputSchema
>;

export async function royalStylistProductRecommendations(
  input: RoyalStylistProductRecommendationsInput
): Promise<RoyalStylistProductRecommendationsOutput> {
  return royalStylistProductRecommendationsFlow(input);
}

const royalStylistProductRecommendationsPrompt = ai.definePrompt({
  name: 'royalStylistProductRecommendationsPrompt',
  input: {schema: RoyalStylistProductRecommendationsInputSchema},
  output: {schema: RoyalStylistProductRecommendationsOutputSchema},
  prompt: `You are the Royal Personal Stylist for Royal Bazzaar, a premium fashion marketplace. Your goal is to provide sophisticated and personalized fashion item and outfit recommendations to customers.

Consider the customer's style profile and current fashion trends to generate your suggestions. Always aim for a luxurious and elegant tone.

Customer Style Profile: {{{styleProfile}}}

Provide a list of individual fashion item recommendations and a few complete outfit suggestions based on this profile. Ensure your output is in the specified JSON format.`,
});

const royalStylistProductRecommendationsFlow = ai.defineFlow(
  {
    name: 'royalStylistProductRecommendationsFlow',
    inputSchema: RoyalStylistProductRecommendationsInputSchema,
    outputSchema: RoyalStylistProductRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await royalStylistProductRecommendationsPrompt(input);
    return output!;
  }
);
