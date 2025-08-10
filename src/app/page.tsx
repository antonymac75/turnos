import { Clock, Users, AlertTriangle, Calendar as CalendarIcon } from 'lucide-react';
import { schedule, employees } from '@/lib/data';
import type { Shift, Employee } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import PageHeader from '@/components/page-header';
import Image from 'next/image';

function UnfilledShiftsAlert({ count }: { count: number }) {
  if (count === 0) return null;

  return (
    <Alert variant="destructive" className="mb-6">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>Alerta de Turnos Incompletos</AlertTitle>
      <AlertDescription>
        Hay {count} turno{count > 1 ? 's' : ''} que necesita{count > 1 ? 'n' : ''} ser cubierto{count > 1 ? 's' : ''}. Por favor asigne empleados para asegurar una cobertura completa.
      </AlertDescription>
    </Alert>
  );
}

function ShiftCard({ shift }: { shift: Shift }) {
  return (
    <div className="bg-card/50 p-4 rounded-lg border border-border/50 hover:shadow-md transition-shadow duration-200">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2 text-sm font-medium text-primary">
          <Clock className="w-4 h-4" />
          <span>{shift.time}</span>
        </div>
        <div className="flex items-center -space-x-2">
          {shift.assigned.map((employee, index) =>
            employee ? (
              <Avatar key={employee.id} className="w-8 h-8 border-2 border-background">
                <Image src={employee.avatar} alt={employee.name} width={32} height={32} data-ai-hint={employee.hint} />
                <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
              </Avatar>
            ) : (
              <Avatar key={`placeholder-${index}`} className="w-8 h-8 border-2 border-background bg-muted">
                <AvatarFallback>
                  <Users className="w-4 h-4 text-muted-foreground" />
                </AvatarFallback>
              </Avatar>
            )
          )}
        </div>
      </div>
      <div className="space-y-1 text-sm">
        {shift.assigned.map((employee, index) => (
          <div key={employee?.id || `unassigned-${index}`} className="text-muted-foreground">
            {employee ? employee.name : <span className="italic text-destructive">Sin asignar</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const daysOfWeek = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const spanishToEnglishDayMap: { [key: string]: string } = {
    'Lunes': 'Monday',
    'Martes': 'Tuesday',
    'Miércoles': 'Wednesday',
    'Jueves': 'Thursday',
    'Viernes': 'Friday',
    'Sábado': 'Saturday',
    'Domingo': 'Sunday'
  };

  const unfilledShifts = Object.values(schedule)
    .flat()
    .filter(shift => shift.assigned.some(e => e === null));

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <PageHeader title="Panel" description="Visualiza el horario de turnos de esta semana." />
      <UnfilledShiftsAlert count={unfilledShifts.length} />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {daysOfWeek.map(day => (
          <Card key={day} className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <CalendarIcon className="w-5 h-5 text-muted-foreground" />
                {day}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 flex-1">
              {schedule[spanishToEnglishDayMap[day]].map(shift => (
                <ShiftCard key={shift.id} shift={shift} />
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
