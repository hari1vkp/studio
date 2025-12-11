export type Status = 'To Do' | 'In Progress' | 'Done';

export type Employee = {
  id: string;
  name: string;
  email: string;
  avatar: string;
};

export type Task = {
  id: string;
  title: string;
  description: string;
  status: Status;
  assigneeId: string;
  dueDate: string;
};
