"use server";

import { z } from 'zod';
import { generateSchedule, type GenerateScheduleInput } from '@/ai/flows/generate-schedule';

const formSchema = z.object({
  employeeAvailability: z.string(),
  employeePreferences: z.string(),
  laborConstraints: z.string(),
});

export async function generateScheduleAction(values: z.infer<typeof formSchema>) {
  try {
    // Basic JSON validation
    JSON.parse(values.employeeAvailability);
    JSON.parse(values.employeePreferences);
    JSON.parse(values.laborConstraints);
  } catch (error) {
    return { error: 'Uno de los campos JSON tiene un formato inválido.' };
  }

  const input: GenerateScheduleInput = {
    numEmployees: 12,
    employeesPerShift: 2,
    shiftHours: 8,
    startTime: 6,
    endTime: 22,
    employeeAvailability: values.employeeAvailability,
    employeePreferences: values.employeePreferences,
    laborConstraints: values.laborConstraints,
  };

  try {
    const result = await generateSchedule(input);
    return { schedule: result.schedule };
  } catch (error) {
    console.error("Error generating schedule:", error);
    return { error: 'Se produjo un error inesperado al generar el horario.' };
  }
}
