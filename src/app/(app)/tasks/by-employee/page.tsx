'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { TaskCard } from '@/components/app/task-card';
import { CreateTask } from '@/components/app/create-task';
import { useState, useEffect } from 'react';
import { useCollection } from '@/firebase';
import { collection, collectionGroup } from 'firebase/firestore';
import { useFirestore, useMemoFirebase } from '@/firebase/provider';
import type { Employee, Task } from '@/lib/types';

export default function TasksByEmployeePage() {
  const [isClient, setIsClient] = useState(false);
  const firestore = useFirestore();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const employeesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'employees');
  }, [firestore]);
  const { data: employees } = useCollection<Employee>(employeesQuery);

  const tasksQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    // Query the 'tasks' collection group across all users
    return collectionGroup(firestore, 'tasks');
  }, [firestore]);
  const { data: tasks } = useCollection<Task>(tasksQuery);

  const tasksByEmployee = employees?.map((employee) => ({
    ...employee,
    tasks: tasks?.filter((task) => task.assigneeId === employee.id) || [],
  }));

  if (!isClient) {
    return null;
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">Tasks by Employee</h1>
          <p className="text-muted-foreground">View all tasks assigned to each team member.</p>
        </div>
        <CreateTask />
      </div>
      <Accordion type="single" collapsible className="w-full space-y-4">
        {tasksByEmployee?.map((employee) => (
          <AccordionItem key={employee.id} value={`item-${employee.id}`} className="border-b-0">
            <AccordionTrigger className="bg-card hover:no-underline rounded-lg px-6 py-4 shadow-sm data-[state=open]:rounded-b-none">
              <div className="flex items-center gap-4">
                <Avatar>
                  <AvatarImage src={employee.avatar} alt={employee.name} />
                  <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold">{employee.name}</h3>
                  <p className="text-sm text-muted-foreground">{employee.tasks.length} tasks assigned</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="bg-card rounded-b-lg p-6 pt-0">
              {employee.tasks.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {employee.tasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-4">No tasks assigned to this employee.</p>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
