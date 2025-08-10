'use server';
/**
 * @fileOverview An AI agent for generating shift schedules.
 *
 * - generateSchedule - A function that generates an optimized shift schedule.
 * - GenerateScheduleInput - The input type for the generateSchedule function.
 * - GenerateScheduleOutput - The return type for the generateSchedule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateScheduleInputSchema = z.object({
  numEmployees: z.number().describe('The total number of employees.'),
  employeesPerShift: z.number().describe('The number of employees required per shift.'),
  shiftHours: z.number().describe('The length of each shift in hours.'),
  startTime: z.number().describe('The start time of the first shift (in 24-hour format).'),
  endTime: z.number().describe('The end time of the last shift (in 24-hour format).'),
  employeeAvailability: z.string().describe('A JSON string representing the availability of each employee.'),
  employeePreferences: z.string().describe('A JSON string representing the shift preferences of each employee.'),
  laborConstraints: z.string().describe('A JSON string representing any labor constraints.'),
});
export type GenerateScheduleInput = z.infer<typeof GenerateScheduleInputSchema>;

const GenerateScheduleOutputSchema = z.object({
  schedule: z.string().describe('A JSON string representing the generated shift schedule.'),
});
export type GenerateScheduleOutput = z.infer<typeof GenerateScheduleOutputSchema>;

export async function generateSchedule(input: GenerateScheduleInput): Promise<GenerateScheduleOutput> {
  return generateScheduleFlow(input);
}

const generateSchedulePrompt = ai.definePrompt({
  name: 'generateSchedulePrompt',
  input: {schema: GenerateScheduleInputSchema},
  output: {schema: GenerateScheduleOutputSchema},
  prompt: `You are an AI assistant specializing in generating optimized shift schedules for businesses.

You will receive the following information:
- The number of employees: {{{numEmployees}}}
- The number of employees required per shift: {{{employeesPerShift}}}
- The length of each shift in hours: {{{shiftHours}}}
- The start time of the first shift (in 24-hour format): {{{startTime}}}
- The end time of the last shift (in 24-hour format): {{{endTime}}}
- Employee availability data (JSON string): {{{employeeAvailability}}}
- Employee shift preferences (JSON string): {{{employeePreferences}}}
- Labor constraints (JSON string): {{{laborConstraints}}}

Based on this information, generate an optimized shift schedule that meets the business needs while respecting employee availability, preferences, and any labor constraints.

Ensure that the schedule adheres to the following:
- Each shift is exactly {{{shiftHours}}} hours long.
- The shifts are scheduled between {{{startTime}}} and {{{endTime}}}.
- Each shift has exactly {{{employeesPerShift}}} employees.
- Employee availability is strictly respected.
- Employee preferences are considered as much as possible.
- All labor constraints are met.

Output the schedule as a JSON string.

Example output format:
{
  "schedule": [
    {
      "shift": "6:00 - 14:00",
      "employees": ["Employee A", "Employee B"]
    },
    {
      "shift": "14:00 - 22:00",
      "employees": ["Employee C", "Employee D"]
    }
  ]
}

Make sure to return a valid JSON string that can be parsed by Javascript.
`, 
});

const generateScheduleFlow = ai.defineFlow(
  {
    name: 'generateScheduleFlow',
    inputSchema: GenerateScheduleInputSchema,
    outputSchema: GenerateScheduleOutputSchema,
  },
  async input => {
    const {output} = await generateSchedulePrompt(input);
    return output!;
  }
);
