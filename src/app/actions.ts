'use server';

import {
  analyzeDriverPerformance,
  AnalyzeDriverPerformanceInput,
} from '@/ai/flows/feedback-and-gamification';
import {
  smartPanicButton,
  SmartPanicButtonInput,
} from '@/ai/flows/smart-panic-button';

export async function triggerPanicButton(input: SmartPanicButtonInput) {
  try {
    const result = await smartPanicButton(input);
    return result;
  } catch (error) {
    console.error(error);
    return { success: false, message: 'Failed to trigger panic button.' };
  }
}

export async function getDriverPerformance(
  input: AnalyzeDriverPerformanceInput
) {
  try {
    const result = await analyzeDriverPerformance(input);
    return result;
  } catch (error) {
    console.error(error);
    return null;
  }
}
