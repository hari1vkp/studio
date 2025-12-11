import { Badge } from '@/components/ui/badge';
import type { Status } from '@/lib/types';
import { cn } from '@/lib/utils';
import { CheckCircle2, Circle, CircleDashed } from 'lucide-react';

type TaskStatusBadgeProps = {
  status: Status;
};

const statusConfig = {
  'To Do': {
    icon: Circle,
    className: 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-600',
  },
  'In Progress': {
    icon: CircleDashed,
    className: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 border-blue-200 dark:border-blue-700',
  },
  'Done': {
    icon: CheckCircle2,
    className: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border-green-200 dark:border-green-700',
  },
};

export function TaskStatusBadge({ status }: TaskStatusBadgeProps) {
  const { icon: Icon, className } = statusConfig[status];

  return (
    <Badge variant="outline" className={cn('gap-1.5 whitespace-nowrap font-normal', className)}>
      <Icon className="h-3 w-3" />
      {status}
    </Badge>
  );
}
