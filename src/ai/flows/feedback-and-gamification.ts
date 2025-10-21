'use server';

/**
 * @fileOverview A flow that analyzes driver feedback and ratings to identify top performers.
 *
 * - analyzeDriverPerformance - A function that analyzes driver feedback and ratings and identifies top performers.
 * - AnalyzeDriverPerformanceInput - The input type for the analyzeDriverPerformance function.
 * - AnalyzeDriverPerformanceOutput - The return type for the analyzeDriverPerformance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeDriverPerformanceInputSchema = z.object({
  driverId: z.string().describe('The ID of the driver to analyze.'),
  feedback: z.array(z.string()).describe('An array of feedback comments for the driver.'),
  ratings: z.array(z.number().min(1).max(5)).describe('An array of ratings (1-5 stars) for the driver.'),
  performanceMetrics: z
    .record(z.string(), z.number())
    .optional()
    .describe(
      'A map of performance metrics for the driver, with metric names as keys and numeric values as values (e.g., averageTripDistance, completedTrips).' + ' If not provided, external metrics may be retrieved using the getDriverMetrics tool.'
    ),
});
export type AnalyzeDriverPerformanceInput = z.infer<typeof AnalyzeDriverPerformanceInputSchema>;

const AnalyzeDriverPerformanceOutputSchema = z.object({
  overallSentiment: z
    .string()
    .describe('The overall sentiment towards the driver (e.g., positive, negative, mixed).'),
  keyStrengths: z.array(z.string()).describe('A list of the driver’s key strengths based on feedback.'),
  areasForImprovement: z
    .array(z.string())
    .describe('A list of areas where the driver could improve based on feedback.'),
  isTopPerformer: z
    .boolean()
    .describe('Whether the driver is identified as a top performer based on the analysis.'),
  recommendations: z
    .array(z.string())
    .describe('Suggestions for rewarding or recognizing the driver if they are a top performer.'),
  score: z.number().describe('Aggregated score'),
});
export type AnalyzeDriverPerformanceOutput = z.infer<typeof AnalyzeDriverPerformanceOutputSchema>;

const getDriverMetrics = ai.defineTool({
  name: 'getDriverMetrics',
  description: 'Retrieves external performance metrics for a driver based on their ID.',
  inputSchema: z.object({
    driverId: z.string().describe('The ID of the driver.'),
  }),
  outputSchema: z.record(z.string(), z.number()).describe('A map of driver metrics, with metric names as keys and numeric values as values.'),
});

export async function analyzeDriverPerformance(
  input: AnalyzeDriverPerformanceInput
): Promise<AnalyzeDriverPerformanceOutput> {
  return analyzeDriverPerformanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeDriverPerformancePrompt',
  input: {
    schema: AnalyzeDriverPerformanceInputSchema,
  },
  output: {
    schema: AnalyzeDriverPerformanceOutputSchema,
  },
  tools: [getDriverMetrics],
  prompt: `You are an AI assistant specializing in analyzing driver performance based on feedback, ratings, and performance metrics.

  Analyze the following data for driver ID {{{driverId}}}:

  Feedback: {{#each feedback}}{{{this}}}\n{{/each}}

  Ratings: {{#each ratings}}{{{this}}} {{/each}}

  {{#if performanceMetrics}}
  Performance Metrics:
  {{#each (Object.keys performanceMetrics)}}
    {{@key}}: {{{lookup ../performanceMetrics @key}}}
  {{/each}}
  {{else}}
  The user has not provided performance metrics. If the user asks about performance metrics, or they are needed to evaluate the driver, call the getDriverMetrics tool to retrieve them.
  {{/if}}

  Determine the overall sentiment towards the driver, identify their key strengths and areas for improvement, and assess whether they qualify as a top performer.

  Based on your analysis, generate recommendations for rewarding or recognizing the driver if they are a top performer.

  Consider these key factors for identifying top performers:
  - Consistently high ratings (4.5 stars or above).
  - Positive feedback highlighting excellent service, professionalism, and customer satisfaction.
  - Strong performance metrics (e.g., high trip completion rate, low accident rate).

  Your output should be structured as follows:
  Overall Sentiment: [overall sentiment]
  Key Strengths: [list of key strengths]
  Areas for Improvement: [list of areas for improvement]
  Is Top Performer: [yes/no]
  Recommendations: [list of recommendations]
`,
});

const analyzeDriverPerformanceFlow = ai.defineFlow(
  {
    name: 'analyzeDriverPerformanceFlow',
    inputSchema: AnalyzeDriverPerformanceInputSchema,
    outputSchema: AnalyzeDriverPerformanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
