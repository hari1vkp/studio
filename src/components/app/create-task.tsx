'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CalendarIcon, PlusCircle } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { useCollection, useUser, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useFirestore, useMemoFirebase } from '@/firebase/provider';
import type { Employee } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export function CreateTask() {
  const [isClient, setIsClient] = useState(false);
  const [isFormDialogOpen, setFormDialogOpen] = useState(false);
  const [isCalendarOpen, setCalendarOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assigneeId, setAssigneeId] = useState<string | undefined>();
  const [dueDate, setDueDate] = useState<Date | undefined>();
  const { toast } = useToast();
  
  const firestore = useFirestore();
  const { user } = useUser();

  const employeesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'employees');
  }, [firestore]);
  const { data: employees } = useCollection<Employee>(employeesQuery);

  const tasksCollectionRef = useMemoFirebase(() => {
    if (!firestore || !user || !assigneeId) return null;
    // Note: This logic assumes you are creating a task for another user.
    // The security rules must allow this.
    return collection(firestore, 'users', assigneeId, 'tasks');
  }, [firestore, user, assigneeId]);

  useEffect(() => {
    setIsClient(true);
  },[]);


  const handleSaveTask = () => {
    if (!title || !assigneeId || !dueDate || !tasksCollectionRef) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please fill out all required fields.',
      });
      return;
    }

    addDocumentNonBlocking(tasksCollectionRef, {
      title,
      description,
      assigneeId,
      dueDate: dueDate.toISOString(),
      status: 'To Do',
    });

    toast({
      title: 'Task Created',
      description: `${title} has been assigned to ${employees?.find(e => e.id === assigneeId)?.name}.`,
    });

    // Reset form
    setTitle('');
    setDescription('');
    setAssigneeId(undefined);
    setDueDate(undefined);
    setFormDialogOpen(false);
  };
  
  if (!isClient) return null;

  return (
    <Dialog open={isFormDialogOpen} onOpenChange={setFormDialogOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Task
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create New Task</DialogTitle>
          <DialogDescription>Fill in the details below to create a new task. Click save when you&apos;re done.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              Title
            </Label>
            <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Finalize Q3 report" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="description" className="text-right pt-2">
              Description
            </Label>
            <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="A brief description of the task." className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="assignee" className="text-right">
              Assignee
            </Label>
            <Select value={assigneeId} onValueChange={setAssigneeId}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select an employee" />
              </SelectTrigger>
              <SelectContent>
                {employees?.map((employee) => (
                  <SelectItem key={employee.id} value={employee.id}>
                    {employee.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="due-date" className="text-right">
              Due Date
            </Label>
            <Dialog open={isCalendarOpen} onOpenChange={setCalendarOpen}>
              <DialogTrigger asChild>
                  <Button
                    variant={'outline'}
                    className={cn('w-full justify-start text-left font-normal col-span-3', !dueDate && 'text-muted-foreground')}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dueDate ? format(dueDate, 'PPP') : <span>Pick a date</span>}
                  </Button>
              </DialogTrigger>
              <DialogContent className="w-auto p-0">
                <DialogHeader>
                  <DialogTitle className="sr-only">Pick a Date</DialogTitle>
                </DialogHeader>
                 <Calendar 
                    mode="single" 
                    selected={dueDate} 
                    onSelect={(date) => {
                      setDueDate(date);
                      setCalendarOpen(false);
                    }}
                    initialFocus 
                  />
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSaveTask}>Save Task</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}