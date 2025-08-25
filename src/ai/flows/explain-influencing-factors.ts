'use server';

/**
 * @fileOverview Explains the key influencing factors behind a student's predicted results.
 *
 * - explainInfluencingFactors - A function that explains the key influencing factors.
 * - ExplainInfluencingFactorsInput - The input type for the explainInfluencingFactors function.
 * - ExplainInfluencingFactorsOutput - The return type for the explainInfluencingFactors function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainInfluencingFactorsInputSchema = z.object({
  attendanceRate: z
    .number()
    .describe('The attendance rate of the student (0-100).'),
  gradePointAverage: z
    .number()
    .describe('The grade point average of the student (0.0-4.0).'),
  studyHoursPerWeek: z
    .number()
    .describe('The number of study hours per week the student dedicates.'),
  extracurricularInvolvement: z
    .string()
    .describe(
      'The level of extracurricular involvement of the student (low, medium, high).'  ),
  predictedScore: z
    .number()
    .describe('The predicted score of the student (0-100).'),
});
export type ExplainInfluencingFactorsInput = z.infer<
  typeof ExplainInfluencingFactorsInputSchema
>;

const ExplainInfluencingFactorsOutputSchema = z.object({
  explanation: z
    .string()
    .describe(
      'An explanation of the key influencing factors behind the predicted score.'
    ),
});
export type ExplainInfluencingFactorsOutput = z.infer<
  typeof ExplainInfluencingFactorsOutputSchema
>;

export async function explainInfluencingFactors(
  input: ExplainInfluencingFactorsInput
): Promise<ExplainInfluencingFactorsOutput> {
  return explainInfluencingFactorsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainInfluencingFactorsPrompt',
  input: {schema: ExplainInfluencingFactorsInputSchema},
  output: {schema: ExplainInfluencingFactorsOutputSchema},
  prompt: `You are an AI expert in student performance analysis. Based on the
  student's academic data, explain the key influencing factors behind the
  predicted score.

  Attendance Rate: {{attendanceRate}}%
  Grade Point Average: {{gradePointAverage}}
  Study Hours Per Week: {{studyHoursPerWeek}}
  Extracurricular Involvement: {{extracurricularInvolvement}}
  Predicted Score: {{predictedScore}}

  Explanation:`,
});

const explainInfluencingFactorsFlow = ai.defineFlow(
  {
    name: 'explainInfluencingFactorsFlow',
    inputSchema: ExplainInfluencingFactorsInputSchema,
    outputSchema: ExplainInfluencingFactorsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
