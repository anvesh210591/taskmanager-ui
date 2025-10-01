export interface Task {
  id?: number;   // optional when creating
  title: string;
  description: string;
  completed: boolean;
}