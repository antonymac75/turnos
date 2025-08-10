export interface Employee {
  id: string;
  name: string;
  avatar: string;
  hint: string;
}

export interface Shift {
  id: string;
  day: string;
  time: string;
  assigned: (Employee | null)[];
}

export interface Schedule {
  [day: string]: Shift[];
}
