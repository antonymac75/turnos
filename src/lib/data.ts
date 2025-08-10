import type { Employee, Schedule } from './types';

export const employees: Employee[] = [
  { id: '1', name: 'Alice Johnson', avatar: 'https://placehold.co/40x40.png', hint: 'woman face' },
  { id: '2', name: 'Bob Williams', avatar: 'https://placehold.co/40x40.png', hint: 'man face' },
  { id: '3', name: 'Charlie Brown', avatar: 'https://placehold.co/40x40.png', hint: 'man smiling' },
  { id: '4', name: 'Diana Miller', avatar: 'https://placehold.co/40x40.png', hint: 'woman smiling' },
  { id: '5', name: 'Ethan Davis', avatar: 'https://placehold.co/40x40.png', hint: 'man portrait' },
  { id: '6', name: 'Fiona Garcia', avatar: 'https://placehold.co/40x40.png', hint: 'woman portrait' },
  { id: '7', name: 'George Rodriguez', avatar: 'https://placehold.co/40x40.png', hint: 'man profile' },
  { id: '8', name: 'Hannah Wilson', avatar: 'https://placehold.co/40x40.png', hint: 'woman profile' },
  { id: '9', name: 'Ian Martinez', avatar: 'https://placehold.co/40x40.png', hint: 'person glasses' },
  { id: '10', name: 'Jane Anderson', avatar: 'https://placehold.co/40x40.png', hint: 'person professional' },
  { id: '11', name: 'Kevin Thomas', avatar: 'https://placehold.co/40x40.png', hint: 'man casual' },
  { id: '12', name: 'Laura Taylor', avatar: 'https://placehold.co/40x40.png', hint: 'woman casual' },
];

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const shiftsTimes = ['06:00 - 14:00', '14:00 - 22:00'];

const initialSchedule: Schedule = {};

let employeeIndex = 0;

daysOfWeek.forEach(day => {
  initialSchedule[day] = shiftsTimes.map((time) => {
    let assigned: (Employee | null)[];

    if (day === 'Wednesday' && time === '14:00 - 22:00') {
      assigned = [employees[4], null]; // Unfilled shift for alert testing
    } else {
       const emp1 = employees[employeeIndex % employees.length];
       const emp2 = employees[(employeeIndex + 1) % employees.length];
       assigned = [emp1, emp2];
       employeeIndex += 2;
    }
    
    return {
      id: `${day}-${time.replace(':', '').replace(' - ', '_')}`,
      day,
      time,
      assigned,
    };
  });
});

export const schedule: Schedule = initialSchedule;
