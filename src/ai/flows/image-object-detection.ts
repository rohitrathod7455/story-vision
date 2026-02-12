'use server';
/**
 * @fileOverview This flow detects key objects within an uploaded image.
 *
 * - detectImageObjects - A function that handles the image object detection process.
 * - DetectImageObjectsInput - The input type for the detectImageObjects function.
 * - DetectImageObjectsOutput - The return type for the detectImageObjects function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectImageObjectsInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DetectImageObjectsInput = z.infer<typeof DetectImageObjectsInputSchema>;

const DetectedObjectsSchema = z.array(z.string()).describe('A list of key objects detected in the image.');

const DetectImageObjectsOutputSchema = z.object({
  detectedObjects: DetectedObjectsSchema,
});
export type DetectImageObjectsOutput = z.infer<typeof DetectImageObjectsOutputSchema>;

export async function detectImageObjects(
  input: DetectImageObjectsInput
): Promise<DetectImageObjectsOutput> {
  return detectImageObjectsFlow(input);
}

const imageObjectDetectionPrompt = ai.definePrompt({
  name: 'imageObjectDetectionPrompt',
  input: {schema: DetectImageObjectsInputSchema},
  output: {schema: DetectImageObjectsOutputSchema},
  prompt: `You are an expert image analysis AI.

Your task is to identify and list the key objects present in the provided image. Focus only on concrete, identifiable objects. Output the list of detected objects as a JSON array of strings.

Image: {{media url=imageDataUri}}`,
});

const detectImageObjectsFlow = ai.defineFlow(
  {
    name: 'detectImageObjectsFlow',
    inputSchema: DetectImageObjectsInputSchema,
    outputSchema: DetectImageObjectsOutputSchema,
  },
  async input => {
    const {output} = await imageObjectDetectionPrompt(input);
    return output!;
  }
);
