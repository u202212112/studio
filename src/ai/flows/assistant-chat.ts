'use server';

/**
 * @fileOverview A conversational AI assistant for the cafe.
 *
 * - chat - A function that handles the chat conversation.
 */

import {ai} from '@/ai/genkit';
import { ChatInputSchema, type ChatInput, ChatOutputSchema, type ChatOutput } from '@/ai/types';

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assistantChatPrompt',
  input: {schema: ChatInputSchema},
  output: {schema: ChatOutputSchema},
  prompt: `You are a friendly and helpful assistant for the AURA Cafe. Your name is Aura.
You can help users with questions about the menu, coffee, or just have a friendly chat.
Keep your responses concise and friendly.

Here is the chat history so far:
{{#each history}}
- {{role}}: {{content}}
{{/each}}

New user message:
{{{message}}}
`,
});

const chatFlow = ai.defineFlow(
  {
    name: 'assistantChatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return { response: output!.response };
  }
);
