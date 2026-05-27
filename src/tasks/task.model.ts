export enum TaskStatus {
  OPEN = 'OPEN',
  DONE = 'DONE',
}
export enum TaskPriority {
  LOW = 'LOW',
  HIGH = 'HIGH',
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee: string;
}
