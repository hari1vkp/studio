'use client';

import { TaskCard } from './task-card';
import type { Task, Status } from '@/lib/types';
import { TaskStatusBadge } from './task-status-badge';

type TaskBoardProps = {
  tasks: Task[];
};

const columns: Status[] = ['To Do', 'In Progress', 'Done'];

export function TaskBoard({ tasks }: TaskBoardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
      {columns.map((status) => (
        <div key={status} className="bg-muted/50 rounded-lg p-4 h-full">
          <div className="flex items-center gap-2 mb-4">
             <h2 className="font-semibold text-lg">{status}</h2>
             <span className="text-sm font-bold text-muted-foreground bg-background rounded-full size-6 flex items-center justify-center">
                {tasks.filter((task) => task.status === status).length}
             </span>
          </div>
          <div className="space-y-4">
            {tasks
              .filter((task) => task.status === status)
              .map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
