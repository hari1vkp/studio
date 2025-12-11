'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { OverviewChart } from '@/components/app/overview-chart';
import { isBefore, parseISO, differenceInDays } from 'date-fns';
import { AlertCircle, CheckCircle2, CircleDashed, Users, ClipboardList } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useCollection, useUser } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useFirestore, useMemoFirebase } from '@/firebase/provider';
import type { Employee, Task } from '@/lib/types';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const [isClient, setIsClient] = useState(false);
  const firestore = useFirestore();
  const { user } = useUser();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const employeesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'employees');
  }, [firestore]);
  const { data: employees } = useCollection<Employee>(employeesQuery);

  const tasksQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, 'users', user.uid, 'tasks');
  }, [firestore, user]);
  const { data: tasks } = useCollection<Task>(tasksQuery);

  const totalTasks = tasks?.length || 0;
  const doneTasks = tasks?.filter((task) => task.status === 'Done').length || 0;
  const inProgressTasks = tasks?.filter((task) => task.status === 'In Progress').length || 0;

  const tasksDueSoon =
    tasks
      ?.filter((task) => {
        if (task.status === 'Done' || !task.dueDate) return false;
        const dueDate = parseISO(task.dueDate);
        return isBefore(dueDate, new Date(new Date().getTime() + 3 * 24 * 60 * 60 * 1000));
      })
      .sort((a, b) => parseISO(a.dueDate).getTime() - parseISO(b.dueDate).getTime()) || [];

  const getAssignee = (assigneeId: string) => employees?.find((e) => e.id === assigneeId);

  if (!isClient) {
    return null;
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">An overview of your team&apos;s tasks and progress.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTasks}</div>
            <p className="text-xs text-muted-foreground">All tasks in the system</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{doneTasks}</div>
            <p className="text-xs text-muted-foreground">
              {totalTasks > 0 ? `${Math.round((doneTasks / totalTasks) * 100)}% of all tasks` : '0% of all tasks'}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <CircleDashed className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inProgressTasks}</div>
            <p className="text-xs text-muted-foreground">Currently active tasks</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{employees?.length || 0}</div>
            <p className="text-xs text-muted-foreground">Active employees</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Tasks Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <OverviewChart tasks={tasks || []} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="size-5 text-destructive" />
              Due Soon
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tasksDueSoon.length > 0 ? (
                tasksDueSoon.map((task) => {
                  const assignee = getAssignee(task.assigneeId);
                  const daysLeft = differenceInDays(parseISO(task.dueDate), new Date());
                  return (
                    <div key={task.id} className="flex items-center">
                      {assignee && (
                        <Avatar className="h-9 w-9">
                          <AvatarImage src={assignee.avatar} alt={assignee.name} />
                          <AvatarFallback>{assignee.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      )}
                      <div className="ml-4 space-y-1">
                        <p className="text-sm font-medium leading-none">{task.title}</p>
                        <p className="text-sm text-muted-foreground">{assignee?.name || 'Unassigned'}</p>
                      </div>
                      <div className="ml-auto font-medium text-sm text-destructive">
                        {daysLeft < 0 ? 'Overdue' : daysLeft === 0 ? 'Today' : `in ${daysLeft}d`}
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-sm text-muted-foreground">No tasks are due soon.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
