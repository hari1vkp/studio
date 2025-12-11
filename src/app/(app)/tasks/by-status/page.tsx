'use client';

import { useState, useEffect } from 'react';
import { CreateTask } from '@/components/app/create-task';
import { TaskBoard } from '@/components/app/task-board';
import type { Task } from '@/lib/types';
import { useCollection, useUser } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useFirestore, useMemoFirebase } from '@/firebase/provider';

export default function TasksByStatusPage() {
  const [isClient, setIsClient] = useState(false);
  const firestore = useFirestore();
  const { user } = useUser();

  const tasksQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, 'users', user.uid, 'tasks');
  }, [firestore, user]);
  const { data: tasks } = useCollection<Task>(tasksQuery);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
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
      <TaskBoard tasks={tasks || []} />
    </div>
  );
}
