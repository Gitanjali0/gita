// Implemented by Gemini.
'use server';

/**
 * @fileOverview Predicts student results based on input data.
 *
 * - predictStudentResults - A function that predicts student results.
 * - PredictStudentResultsInput - The input type for the predictStudentResults function.
 * - PredictStudentResultsOutput - The return type for the predictStudentResults function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictStudentResultsInputSchema = z.object({
  attendance: z
    .number()
    .describe('Student attendance percentage (e.g., 95 for 95%).'),
  grades: z.number().describe('Student average grade (e.g., 85 for 85%).'),
  studyHours: z
    .number()
    .describe('Average weekly study hours (e.g., 20 for 20 hours).'),
  studyHabits: z
    .string()
    .describe(
      'Description of student study habits, including study environment, resources used, and preferred methods.'
    ),
});
export type PredictStudentResultsInput = z.infer<
  typeof PredictStudentResultsInputSchema
>;

const PredictStudentResultsOutputSchema = z.object({
  predictedResult: z
    .string()
    .describe(
      'Predicted student results, including the overall expected outcome and key influencing factors.'
    ),
  areasForImprovement: z
    .string()
    .describe(
      'Specific areas for improvement based on the input data, offering actionable advice to the student.'
    ),
});
export type PredictStudentResultsOutput = z.infer<
  typeof PredictStudentResultsOutputSchema
>;

export async function predictStudentResults(
  input: PredictStudentResultsInput
): Promise<PredictStudentResultsOutput> {
  return predictStudentResultsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictStudentResultsPrompt',
  input: {schema: PredictStudentResultsInputSchema},
  output: {schema: PredictStudentResultsOutputSchema},
  prompt: `You are an AI-powered academic advisor specializing in predicting student results and providing personalized advice.

  Based on the student's academic data, predict the student's future results and identify areas for improvement. Provide actionable advice to the student.

  Attendance: {{{attendance}}}%
  Grades: {{{grades}}}%
  Study Hours: {{{studyHours}}} hours/week
  Study Habits: {{{studyHabits}}}

  Consider all of these factors in your response. Focus on translating these factors into an estimated outcome, and clear suggestions for the student.
  `,
});

const predictStudentResultsFlow = ai.defineFlow(
  {
    name: 'predictStudentResultsFlow',
    inputSchema: PredictStudentResultsInputSchema,
    outputSchema: PredictStudentResultsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
