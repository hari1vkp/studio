import type { Employee, Task } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { addDays, format } from 'date-fns';

const avatars = PlaceHolderImages;

export const employees: Employee[] = [
  { id: '1', name: 'Alisa Hester', email: 'alisa@example.com', avatar: avatars.find(img => img.id === 'avatar-1')?.imageUrl || '' },
  { id: '2', name: 'Milton OSullivan', email: 'milton@example.com', avatar: avatars.find(img => img.id === 'avatar-2')?.imageUrl || '' },
  { id: '3', name: 'Kierran Finch', email: 'kierran@example.com', avatar: avatars.find(img => img.id === 'avatar-3')?.imageUrl || '' },
  { id: '4', name: 'Marcie OConnor', email: 'marcie@example.com', avatar: avatars.find(img => img.id === 'avatar-4')?.imageUrl || '' },
  { id: '5', name: 'Amanpreet Amos', email: 'amanpreet@example.com', avatar: avatars.find(img => img.id === 'avatar-5')?.imageUrl || '' },
];

export const tasks: Task[] = [
  {
    id: 'TASK-1234',
    title: 'Finalize Q3 marketing report',
    description: 'Compile all data from recent campaigns and draft the final Q3 marketing report for the leadership review.',
    status: 'In Progress',
    assigneeId: '2',
    dueDate: format(addDays(new Date(), 2), 'yyyy-MM-dd'),
  },
  {
    id: 'TASK-1235',
    title: 'Design new homepage mockups',
    description: 'Create three distinct design mockups for the new website homepage. Focus on user engagement and modern UI trends.',
    status: 'To Do',
    assigneeId: '1',
    dueDate: format(addDays(new Date(), 7), 'yyyy-MM-dd'),
  },
  {
    id: 'TASK-1236',
    title: 'Develop user authentication feature',
    description: 'Implement the full user authentication flow, including sign-up, login, and password reset functionalities.',
    status: 'To Do',
    assigneeId: '3',
    dueDate: format(addDays(new Date(), 10), 'yyyy-MM-dd'),
  },
  {
    id: 'TASK-1237',
    title: 'Fix API performance issues',
    description: 'Investigate and resolve the performance bottlenecks in the main data API endpoint. Latency should be under 200ms.',
    status: 'In Progress',
    assigneeId: '5',
    dueDate: format(addDays(new Date(), 4), 'yyyy-MM-dd'),
  },
  {
    id: 'TASK-1238',
    title: 'Onboard new marketing intern',
    description: 'Prepare onboarding materials and schedule introduction meetings for the new marketing intern starting next week.',
    status: 'Done',
    assigneeId: '4',
    dueDate: format(addDays(new Date(), -2), 'yyyy-MM-dd'),
  },
  {
    id: 'TASK-1239',
    title: 'Prepare for client presentation',
    description: 'Create a slide deck and talking points for the upcoming presentation with the Acme Corp. client.',
    status: 'Done',
    assigneeId: '2',
    dueDate: format(addDays(new Date(), -5), 'yyyy-MM-dd'),
  },
  {
    id: 'TASK-1240',
    title: 'Update mobile app dependencies',
    description: 'Update all outdated dependencies for the iOS and Android apps and test for regressions.',
    status: 'To Do',
    assigneeId: '5',
    dueDate: format(addDays(new Date(), 14), 'yyyy-MM-dd'),
  },
   {
    id: 'TASK-1241',
    title: 'Write blog post on new feature',
    description: 'Draft a blog post announcing the new AI-powered subtask suggestion feature. Include screenshots and a brief tutorial.',
    status: 'To Do',
    assigneeId: '1',
    dueDate: format(addDays(new Date(), 6), 'yyyy-MM-dd'),
  },
];
