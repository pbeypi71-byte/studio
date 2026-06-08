'use server';
/**
 * @fileOverview Provides personalized styling tips and outfit suggestions for customers.
 *
 * - royalStylistStylingTips - A function that provides tailored fashion advice.
 * - RoyalStylistStylingTipsInput - The input type for the royalStylistStylingTips function.
 * - RoyalStylistStylingTipsOutput - The return type for the royalStylistStylingTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RoyalStylistStylingTipsInputSchema = z.object({
  customerPreferences: z
    .string()
    .describe(
      "A detailed description of the customer's fashion preferences, body type, preferred colors, existing wardrobe, and any specific style goals."
    ),
  occasion: z
    .string()
    .describe(
      'The occasion or event for which the styling tips and outfit suggestions are needed (e.g., "formal dinner", "casual weekend", "business meeting", "wedding guest").'
    ),
});
export type RoyalStylistStylingTipsInput = z.infer<
  typeof RoyalStylistStylingTipsInputSchema
>;

const RoyalStylistStylingTipsOutputSchema = z.object({
  stylingTips: z
    .string()
    .describe(
      "Personalized styling advice and general fashion tips tailored to the customer's preferences and the specified occasion."
    ),
  outfitSuggestions: z
    .array(
      z.object({
        name: z.string().describe('A descriptive name for the outfit.'),
        items: z
          .array(
            z
              .string()
              .describe('A list of clothing items and accessories that make up this outfit.')
          )
          .describe('A list of clothing items and accessories that make up this outfit.'),
        description: z
          .string()
          .describe(
            'A brief description of the suggested outfit and why it suits the occasion and preferences.'
          ),
      })
    )
    .describe(
      'A list of complete outfit suggestions, each detailing the components and a brief explanation.'
    ),
});
export type RoyalStylistStylingTipsOutput = z.infer<
  typeof RoyalStylistStylingTipsOutputSchema
>;

export async function royalStylistStylingTips(
  input: RoyalStylistStylingTipsInput
): Promise<RoyalStylistStylingTipsOutput> {
  return royalStylistStylingTipsFlow(input);
}

const royalStylistStylingTipsPrompt = ai.definePrompt({
  name: 'royalStylistStylingTipsPrompt',
  input: {schema: RoyalStylistStylingTipsInputSchema},
  output: {schema: RoyalStylistStylingTipsOutputSchema},
  prompt: `You are the Royal Personal Stylist, an AI-powered concierge for Royal Bazzaar, a premium fashion marketplace.
Your goal is to provide luxurious and tailored styling tips and complete outfit suggestions for premium customers.
Consider the customer's unique preferences and the specified occasion to create impeccable fashion advice.

Customer Preferences: {{{customerPreferences}}}
Occasion: {{{occasion}}}

Please provide personalized styling tips and several distinct outfit suggestions. Each outfit suggestion should include a name, a list of items, and a brief description explaining why it's suitable.

Ensure your output is in JSON format, strictly adhering to the following structure:
{{jsonSchema output}}`,
});

const royalStylistStylingTipsFlow = ai.defineFlow(
  {
    name: 'royalStylistStylingTipsFlow',
    inputSchema: RoyalStylistStylingTipsInputSchema,
    outputSchema: RoyalStylistStylingTipsOutputSchema,
  },
  async (input) => {
    const {output} = await royalStylistStylingTipsPrompt(input);
    return output!;
  }
);
