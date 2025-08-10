import PageHeader from '@/components/page-header';
import { GenerateForm } from '@/components/generate/generate-form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Bot } from 'lucide-react';

export default function GenerateSchedulePage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <PageHeader
        title="Generador de Horarios con IA"
        description="Define los parámetros para generar un horario de turnos optimizado."
      />
      <Alert className="bg-primary/5 border-primary/20">
        <Bot className="h-4 w-4 text-primary" />
        <AlertTitle className="text-primary">Cómo funciona</AlertTitle>
        <AlertDescription>
          El generador de horarios utiliza IA para crear un cronograma justo y eficiente. Completa los campos a continuación con las restricciones y preferencias de tu equipo. La IA analizará las entradas para producir el mejor horario posible.
        </AlertDescription>
      </Alert>
      <GenerateForm />
    </div>
  );
}
