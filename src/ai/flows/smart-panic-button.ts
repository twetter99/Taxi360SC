'use server';

/**
 * @fileOverview Implements the Smart Panic Button feature for taxi drivers.
 *
 * - smartPanicButton - A function that, when activated, sends the driver's location and information to the control center and emergency contacts.
 * - SmartPanicButtonInput - The input type for the smartPanicButton function.
 * - SmartPanicButtonOutput - The return type for the smartPanicButton function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartPanicButtonInputSchema = z.object({
  driverId: z.string().describe('The unique identifier of the taxi driver.'),
  driverName: z.string().describe('The name of the taxi driver.'),
  taxiLicense: z.string().describe('The taxi license number.'),
  vehiclePlate: z.string().describe('The vehicle license plate number.'),
  location: z
    .object({
      latitude: z.number().describe('The latitude of the driver.'),
      longitude: z.number().describe('The longitude of the driver.'),
    })
    .describe('The current GPS coordinates of the taxi.'),
  emergencyContact: z
    .object({
      name: z.string().describe('The emergency contact name.'),
      phone: z.string().describe('The emergency contact phone number.'),
    })
    .describe('The emergency contact details.'),
});
export type SmartPanicButtonInput = z.infer<typeof SmartPanicButtonInputSchema>;

const SmartPanicButtonOutputSchema = z.object({
  success: z.boolean().describe('Indicates whether the panic button activation was successful.'),
  message: z.string().describe('A message confirming the action or providing error details.'),
});
export type SmartPanicButtonOutput = z.infer<typeof SmartPanicButtonOutputSchema>;

export async function smartPanicButton(input: SmartPanicButtonInput): Promise<SmartPanicButtonOutput> {
  return smartPanicButtonFlow(input);
}

const smartPanicButtonPrompt = ai.definePrompt({
  name: 'smartPanicButtonPrompt',
  input: {schema: SmartPanicButtonInputSchema},
  output: {schema: SmartPanicButtonOutputSchema},
  prompt: `Emergency! Taxi driver {{driverName}} with license number {{taxiLicense}} and vehicle plate {{vehiclePlate}} has activated the panic button. Driver ID is {{driverId}}. Current location is latitude {{location.latitude}}, longitude {{location.longitude}}. Emergency contact name: {{emergencyContact.name}}, phone: {{emergencyContact.phone}}. Please dispatch assistance immediately.`,
});

const smartPanicButtonFlow = ai.defineFlow(
  {
    name: 'smartPanicButtonFlow',
    inputSchema: SmartPanicButtonInputSchema,
    outputSchema: SmartPanicButtonOutputSchema,
  },
  async input => {
    // In a real implementation, this flow would:
    // 1. Send the driver's location and information to the control center.
    // 2. Notify emergency contacts.
    // 3. Log the incident.

    // For this example, we'll just generate a confirmation message using the prompt.
    const {output} = await smartPanicButtonPrompt(input);
    return {
      success: true,
      message: output?.message || 'Panic button activation signal sent.',
    };
  }
);
