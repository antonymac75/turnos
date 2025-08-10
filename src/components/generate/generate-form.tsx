"use client";

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { generateScheduleAction } from '@/actions/generate-schedule';
import { Loader2, Sparkles } from 'lucide-react';

const formSchema = z.object({
  employeeAvailability: z.string().min(1, 'La disponibilidad de los empleados es requerida.'),
  employeePreferences: z.string().min(1, 'Las preferencias de los empleados son requeridas.'),
  laborConstraints: z.string().min(1, 'Las restricciones laborales son requeridas.'),
});

type GeneratedSchedule = {
  schedule: {
    shift: string;
    employees: string[];
  }[];
}

const availabilityPlaceholder = JSON.stringify({ "1": ["morning"], "2": ["afternoon"], "3": ["any"], "...": "..." }, null, 2);
const preferencesPlaceholder = JSON.stringify({ "1": "prefers not to close", "2": "prefers working with employee 5", "...": "..." }, null, 2);
const constraintsPlaceholder = JSON.stringify({ "maxHoursPerWeek": 40, "minRestBetweenShifts": 8 }, null, 2);

export function GenerateForm() {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const [generatedSchedule, setGeneratedSchedule] = useState<GeneratedSchedule | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      employeeAvailability: availabilityPlaceholder,
      employeePreferences: preferencesPlaceholder,
      laborConstraints: constraintsPlaceholder,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setGeneratedSchedule(null);
    startTransition(async () => {
      const result = await generateScheduleAction(values);
      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Error al generar el horario',
          description: result.error,
        });
      } else if (result.schedule) {
        try {
          const parsedSchedule = JSON.parse(result.schedule);
          setGeneratedSchedule(parsedSchedule);
          toast({
            title: 'Horario generado exitosamente',
            description: 'El nuevo horario optimizado está listo para ser revisado.',
          });
        } catch (e) {
            toast({
                variant: 'destructive',
                title: 'Error al procesar el horario',
                description: 'El formato del horario recibido no es válido.',
            });
        }
      }
    });
  }

  return (
    <>
      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="employeeAvailability"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Disponibilidad de Empleados (JSON)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder='Ej: { "1": ["morning"], "2": ["afternoon"] }'
                        className="min-h-[120px] font-mono text-xs"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Proporciona la disponibilidad de cada empleado en formato JSON.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="employeePreferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Preferencias de Empleados (JSON)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder='Ej: { "1": "prefers weekends off" }'
                        className="min-h-[120px] font-mono text-xs"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Indica las preferencias de turno de los empleados.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="laborConstraints"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Restricciones Laborales (JSON)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder='Ej: { "maxHoursPerWeek": 40 }'
                        className="min-h-[120px] font-mono text-xs"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Define cualquier restricción laboral o regulatoria.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending}>
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generando...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generar Horario
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {generatedSchedule && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Horario Generado</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {generatedSchedule.schedule.map((item, index) => (
                <div key={index} className="p-4 rounded-lg border">
                  <p className="font-semibold text-primary">{item.shift}</p>
                  <ul className="list-disc list-inside text-muted-foreground">
                    {item.employees.map((emp, i) => (
                      <li key={i}>{emp}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
