'use server';

/**
 * @fileOverview A drink pairing suggestion AI agent.
 *
 * - suggestDrinkPairing - A function that handles the drink pairing suggestion process.
 * - SuggestDrinkPairingInput - The input type for the suggestDrinkPairing function.
 * - SuggestDrinkPairingOutput - The return type for the suggestDrinkPairing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestDrinkPairingInputSchema = z.object({
  previousOrders: z
    .string()
    .describe('The user previous orders at the cafe.'),
  preferences: z.string().describe('The user preferences for drinks.'),
});
export type SuggestDrinkPairingInput = z.infer<typeof SuggestDrinkPairingInputSchema>;

const SuggestDrinkPairingOutputSchema = z.object({
  suggestedPairing: z.string().describe('The suggested drink pairing.'),
  reason: z.string().describe('The reason for the suggested pairing.'),
});
export type SuggestDrinkPairingOutput = z.infer<typeof SuggestDrinkPairingOutputSchema>;

export async function suggestDrinkPairing(input: SuggestDrinkPairingInput): Promise<SuggestDrinkPairingOutput> {
  return suggestDrinkPairingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDrinkPairingPrompt',
  input: {schema: SuggestDrinkPairingInputSchema},
  output: {schema: SuggestDrinkPairingOutputSchema},
  prompt: `You are an expert barista specializing in suggesting drink pairings.

You will use this information about the user previous orders and preferences to suggest a drink pairing, and the reasons for the pairing.

Previous Orders: {{{previousOrders}}}
Preferences: {{{preferences}}}`,
});

const suggestDrinkPairingFlow = ai.defineFlow(
  {
    name: 'suggestDrinkPairingFlow',
    inputSchema: SuggestDrinkPairingInputSchema,
    outputSchema: SuggestDrinkPairingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
