'use client';

import { useState, useEffect } from 'react';
import { CreateTask } from '@/components/app/create-task';
import { TaskBoard } from '@/components/app/task-board';
import { tasks as initialTasks } from '@/lib/data';
import type { Task } from '@/lib/types';

export default function TasksByStatusPage() {
  const [isClient, setIsClient] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    setTasks(initialTasks);
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex justify-between items-center">
                <div>
                <h1 className="text-3xl font-bold tracking-tight">Tasks by Status</h1>
                <p className="text-muted-foreground">Organize and track tasks in a Kanban-style board.</p>
                </div>
            </div>
        </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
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
