'use server';

/**
 * @fileOverview A drink pairing suggestion AI agent.
 *
 * - suggestDrinkPairing - A function that handles the drink pairing suggestion process.
 */

import {ai} from '@/ai/genkit';
import { SuggestDrinkPairingInputSchema, type SuggestDrinkPairingInput, SuggestDrinkPairingOutputSchema, type SuggestDrinkPairingOutput } from '@/ai/types';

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
