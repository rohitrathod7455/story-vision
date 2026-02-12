'use server';
/**
 * @fileOverview A Genkit flow for generating a personalized short story based on an image, detected objects, and a selected genre.
 *
 * - generatePersonalizedStory - A function that handles the story generation process.
 * - PersonalizedStoryGenerationInput - The input type for the generatePersonalizedStory function.
 * - PersonalizedStoryGenerationOutput - The return type for the generatePersonalizedStory function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PersonalizedStoryGenerationInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo of a scene, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  detectedObjects: z
    .array(z.string())
    .describe('A list of key objects detected in the image.'),
  genre: z
    .enum(['Horror', 'Fairy Tale', 'Sci-Fi', 'Comedy', 'Mystery', 'Fantasy', 'Romance', 'Adventure'])
    .describe('The desired genre or vibe for the story.'),
});
export type PersonalizedStoryGenerationInput = z.infer<
  typeof PersonalizedStoryGenerationInputSchema
>;

const PersonalizedStoryGenerationOutputSchema = z
  .string()
  .describe('The generated short story.');
export type PersonalizedStoryGenerationOutput = z.infer<
  typeof PersonalizedStoryGenerationOutputSchema
>;

export async function generatePersonalizedStory(
  input: PersonalizedStoryGenerationInput
): Promise<PersonalizedStoryGenerationOutput> {
  return personalizedStoryGenerationFlow(input);
}

const personalizedStoryPrompt = ai.definePrompt({
  name: 'personalizedStoryPrompt',
  input: { schema: PersonalizedStoryGenerationInputSchema },
  output: { schema: PersonalizedStoryGenerationOutputSchema },
  prompt: `You are a highly creative storyteller. Your task is to write a short, engaging story, approximately 150-200 words long. The story MUST be inspired by the provided image, incorporate ALL the listed detected objects, and adhere to the specified genre.

Genre: {{{genre}}}

Detected Objects (MUST be included in the story, even if subtly):
{{#each detectedObjects}}- {{{this}}}
{{/each}}

Image for context: {{media url=imageDataUri}}

Now, craft your story:
`,
});

const personalizedStoryGenerationFlow = ai.defineFlow(
  {
    name: 'personalizedStoryGenerationFlow',
    inputSchema: PersonalizedStoryGenerationInputSchema,
    outputSchema: PersonalizedStoryGenerationOutputSchema,
  },
  async (input) => {
    const { output } = await personalizedStoryPrompt(input);
    return output!;
  }
);
