'use server';
/**
 * @fileOverview Generates predictive maintenance alerts based on historical downtime data.
 *
 * - generatePredictiveMaintenanceAlerts - A function that generates predictive maintenance alerts.
 * - GeneratePredictiveMaintenanceAlertsInput - The input type for the generatePredictiveMaintenanceAlerts function.
 * - GeneratePredictiveMaintenanceAlertsOutput - The return type for the generatePredictiveMaintenanceAlerts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePredictiveMaintenanceAlertsInputSchema = z.object({
  historicalDowntimeData: z.string().describe('Historical data of machine downtime incidents, including date, line number, machine type, root cause, and resolution.'),
});
export type GeneratePredictiveMaintenanceAlertsInput = z.infer<typeof GeneratePredictiveMaintenanceAlertsInputSchema>;

const GeneratePredictiveMaintenanceAlertsOutputSchema = z.object({
  alert: z.string().describe('A predictive maintenance alert, including probable causes, parts to replace, and possible resolutions.'),
});
export type GeneratePredictiveMaintenanceAlertsOutput = z.infer<typeof GeneratePredictiveMaintenanceAlertsOutputSchema>;

export async function generatePredictiveMaintenanceAlerts(input: GeneratePredictiveMaintenanceAlertsInput): Promise<GeneratePredictiveMaintenanceAlertsOutput> {
  return generatePredictiveMaintenanceAlertsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePredictiveMaintenanceAlertsPrompt',
  input: {schema: GeneratePredictiveMaintenanceAlertsInputSchema},
  output: {schema: GeneratePredictiveMaintenanceAlertsOutputSchema},
  prompt: `You are an expert maintenance engineer. Based on the historical machine downtime data, generate a predictive maintenance alert, including probable causes, parts to replace, and possible resolutions.

Historical Downtime Data: {{{historicalDowntimeData}}}`,
});

const generatePredictiveMaintenanceAlertsFlow = ai.defineFlow(
  {
    name: 'generatePredictiveMaintenanceAlertsFlow',
    inputSchema: GeneratePredictiveMaintenanceAlertsInputSchema,
    outputSchema: GeneratePredictiveMaintenanceAlertsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
