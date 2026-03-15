'use server';
/**
 * @fileOverview An AI assistant flow that can summarize HEVA's scientific publications or answer specific questions about their content.
 *
 * - publicationAssistant - A function that handles summarizing publications or answering questions.
 * - PublicationAssistantInput - The input type for the publicationAssistant function.
 * - PublicationAssistantOutput - The return type for the publicationAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PublicationAssistantInputSchema = z.object({
  publicationText: z.string().describe('The full text content of the scientific publication.'),
  question: z.string().optional().describe('An optional question to be answered about the publication content.'),
});
export type PublicationAssistantInput = z.infer<typeof PublicationAssistantInputSchema>;

const PublicationAssistantOutputSchema = z.object({
  answer: z.string().describe('The summary of the publication or the answer to the specific question.'),
});
export type PublicationAssistantOutput = z.infer<typeof PublicationAssistantOutputSchema>;

export async function publicationAssistant(input: PublicationAssistantInput): Promise<PublicationAssistantOutput> {
  return publicationAssistantFlow(input);
}

const publicationAssistantPrompt = ai.definePrompt({
  name: 'publicationAssistantPrompt',
  input: {schema: PublicationAssistantInputSchema},
  output: {schema: PublicationAssistantOutputSchema},
  prompt: `
{{#if question}}
  Based on the following scientific publication, please provide a concise and factual answer to the question: "{{{question}}}".
  If the information required to answer the question is not explicitly present in the provided publication text, state that you cannot find the answer within the given content.
  Do not make up information.

  Scientific Publication Text:
  """{{{publicationText}}}"""
{{else}}
  Please provide a comprehensive yet concise summary of the following scientific publication. Focus on key findings, methodologies, and overall relevance.

  Scientific Publication Text:
  """{{{publicationText}}}"""
{{/if}}
`,
});

const publicationAssistantFlow = ai.defineFlow(
  {
    name: 'publicationAssistantFlow',
    inputSchema: PublicationAssistantInputSchema,
    outputSchema: PublicationAssistantOutputSchema,
  },
  async input => {
    const {output} = await publicationAssistantPrompt(input);
    return output!;
  }
);
