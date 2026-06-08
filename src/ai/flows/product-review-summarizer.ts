'use server';
/**
 * @fileOverview An AI agent that summarizes customer reviews for a product.
 *
 * - productReviewSummarizer - A function that handles the review summarization process.
 * - ProductReviewSummarizerInput - The input type for the productReviewSummarizer function.
 * - ProductReviewSummarizerOutput - The return type for the productReviewSummarizer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductReviewSummarizerInputSchema = z.object({
  reviews: z.array(z.string()).describe('An array of customer reviews for a product.'),
});
export type ProductReviewSummarizerInput = z.infer<typeof ProductReviewSummarizerInputSchema>;

const ProductReviewSummarizerOutputSchema = z.object({
  summary: z.string().describe('A summary of the key themes, common praise, common complaints, and overall sentiment from the provided reviews.'),
});
export type ProductReviewSummarizerOutput = z.infer<typeof ProductReviewSummarizerOutputSchema>;

export async function productReviewSummarizer(input: ProductReviewSummarizerInput): Promise<ProductReviewSummarizerOutput> {
  return productReviewSummarizerFlow(input);
}

const productReviewSummarizerPrompt = ai.definePrompt({
  name: 'productReviewSummarizerPrompt',
  input: {schema: ProductReviewSummarizerInputSchema},
  output: {schema: ProductReviewSummarizerOutputSchema},
  prompt: `You are an expert in analyzing customer feedback and product reviews.
Your task is to summarize the provided customer reviews for a product.
Identify the key themes, common praise, common complaints, and the overall sentiment (positive, negative, or mixed) expressed in these reviews.
Present the summary in a concise and easy-to-read format, suitable for a seller or administrator to quickly grasp the product's performance.

Customer Reviews:
{{#each reviews}}
- {{{this}}}
{{/each}}`,
});

const productReviewSummarizerFlow = ai.defineFlow(
  {
    name: 'productReviewSummarizerFlow',
    inputSchema: ProductReviewSummarizerInputSchema,
    outputSchema: ProductReviewSummarizerOutputSchema,
  },
  async input => {
    const {output} = await productReviewSummarizerPrompt(input);
    return output!;
  }
);
