'use server';
/**
 * @fileOverview Personalized course recommendations based on level test results and learning preferences.
 *
 * - personalizedCourseRecommendations - A function that provides personalized course recommendations.
 * - PersonalizedCourseRecommendationsInput - The input type for the personalizedCourseRecommendations function.
 * - PersonalizedCourseRecommendationsOutput - The return type for the personalizedCourseRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedCourseRecommendationsInputSchema = z.object({
  levelTestResult: z
    .string()
    .describe('The result of the English level test (e.g., Beginner, Intermediate, Advanced).'),
  learningPreferences: z
    .string()
    .describe(
      'The users learning preferences (e.g., Online, Presencial, Ao Domicilio, Inglês para Empresas)'
    ),
});
export type PersonalizedCourseRecommendationsInput = z.infer<
  typeof PersonalizedCourseRecommendationsInputSchema
>;

const PersonalizedCourseRecommendationsOutputSchema = z.object({
  recommendedCourse: z.string().describe('The recommended course based on the input.'),
  reason: z.string().describe('The reason for the course recommendation.'),
});
export type PersonalizedCourseRecommendationsOutput = z.infer<
  typeof PersonalizedCourseRecommendationsOutputSchema
>;

export async function personalizedCourseRecommendations(
  input: PersonalizedCourseRecommendationsInput
): Promise<PersonalizedCourseRecommendationsOutput> {
  return personalizedCourseRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedCourseRecommendationsPrompt',
  input: {schema: PersonalizedCourseRecommendationsInputSchema},
  output: {schema: PersonalizedCourseRecommendationsOutputSchema},
  prompt: `Based on the users level test result of {{{levelTestResult}}} and their learning preferences of {{{learningPreferences}}}, recommend a suitable English course from Rich Solutions Academy.

Explain the reason for this recommendation in a way that is easy for the user to understand.`,
});

const personalizedCourseRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedCourseRecommendationsFlow',
    inputSchema: PersonalizedCourseRecommendationsInputSchema,
    outputSchema: PersonalizedCourseRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
