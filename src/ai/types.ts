import {z} from 'genkit';

/**
 * @fileOverview Schemas and types for AI flows.
 */

// Schema for assistant-chat flow
export const ChatInputSchema = z.object({
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })),
  message: z.string().describe('The user new message.'),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

export const ChatOutputSchema = z.object({
  response: z.string().describe('The assistant response.'),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;


// Schema for drink-pairing-suggestion flow
export const SuggestDrinkPairingInputSchema = z.object({
  previousOrders: z
    .string()
    .describe('The user previous orders at the cafe.'),
  preferences: z.string().describe('The user preferences for drinks.'),
});
export type SuggestDrinkPairingInput = z.infer<typeof SuggestDrinkPairingInputSchema>;

export const SuggestDrinkPairingOutputSchema = z.object({
  suggestedPairing: z.string().describe('The suggested drink pairing.'),
  reason: z.string().describe('The reason for the suggested pairing.'),
});
export type SuggestDrinkPairingOutput = z.infer<typeof SuggestDrinkPairingOutputSchema>;
