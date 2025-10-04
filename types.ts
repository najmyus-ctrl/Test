
export type TaskStatus = 'pending' | 'completed' | 'failed';

export interface Task {
  id: number;
  text: string;
  status: TaskStatus;
}
