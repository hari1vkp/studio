'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { Task, Employee } from '@/lib/types';
import { TaskStatusBadge } from './task-status-badge';
import { Calendar } from 'lucide-react';
import { format, isPast, differenceInDays, parseISO } from 'date-fns';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';
import { Separator } from '../ui/separator';
import { useState, useEffect } from 'react';
import { useCollection } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useFirestore, useMemoFirebase } from '@/firebase/provider';

type TaskCardProps = {
  task: Task;
};

export function TaskCard({ task }: TaskCardProps) {
  const [isClient, setIsClient] = useState(false);
  const firestore = useFirestore();

  const employeesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'employees');
  }, [firestore]);
  const { data: employees } = useCollection<Employee>(employeesQuery);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const assignee = employees?.find((e) => e.id === task.assigneeId);
  const dueDate = parseISO(task.dueDate);
  const isOverdue = isPast(dueDate) && task.status !== 'Done';
  const daysDifference = differenceInDays(dueDate, new Date());

  const dueDateText = () => {
    if (task.status === 'Done') return 'Completed';
    if (isOverdue) return `${Math.abs(daysDifference)} days overdue`;
    if (daysDifference === 0) return 'Due today';
    return `Due in ${daysDifference} days`;
  };

  if (!isClient) {
    return null;
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Card className="cursor-pointer transition-all hover:shadow-md hover:-translate-y-1">
          <CardHeader>
            <div className="flex justify-between items-start">
              <CardTitle className="text-base font-medium leading-snug pr-4">{task.title}</CardTitle>
              {assignee && (
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={assignee.avatar} alt={assignee.name} />
                        <AvatarFallback>{assignee.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{assignee.name}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <TaskStatusBadge status={task.status} />
              <div className={`flex items-center gap-1.5 text-xs ${isOverdue ? 'text-destructive' : 'text-muted-foreground'}`}>
                <Calendar className="h-3.5 w-3.5" />
                <span>{format(dueDate, 'MMM d')}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="text-2xl">{task.title}</SheetTitle>
          <SheetDescription>{task.id}</SheetDescription>
        </SheetHeader>
        <div className="py-6 space-y-6">
          <Separator />
          <div className="space-y-4">
            <h3 className="font-semibold">Details</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="text-muted-foreground">Status</div>
              <div>
                <TaskStatusBadge status={task.status} />
              </div>
              <div className="text-muted-foreground">Assignee</div>
              <div className="flex items-center gap-2">
                {assignee && (
                  <>
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={assignee.avatar} alt={assignee.name} />
                      <AvatarFallback>{assignee.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span>{assignee.name}</span>
                  </>
                )}
              </div>
              <div className="text-muted-foreground">Due Date</div>
              <div className={`flex items-center gap-2 ${isOverdue ? 'text-destructive' : ''}`}>
                <Calendar className="h-4 w-4" />
                <span>
                  {format(dueDate, 'PPP')} ({dueDateText()})
                </span>
              </div>
            </div>
          </div>
          <Separator />
          <div className="space-y-2">
            <h3 className="font-semibold">Description</h3>
            <p className="text-sm text-muted-foreground">{task.description}</p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
