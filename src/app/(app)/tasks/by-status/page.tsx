import { CreateTask } from '@/components/app/create-task';
import { TaskBoard } from '@/components/app/task-board';
import { tasks } from '@/lib/data';

export default function TasksByStatusPage() {
  return (
    <div className="flex flex-col gap-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tasks by Status</h1>
          <p className="text-muted-foreground">Organize and track tasks in a Kanban-style board.</p>
        </div>
        <CreateTask />
      </div>
      <TaskBoard tasks={tasks} />
    </div>
  );
}
