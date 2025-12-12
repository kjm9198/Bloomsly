import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { ProgressWithLabel } from '@/components/ui/progress-bar';
import { StatusBadge } from '@/components/ui/status-badge';

interface LessonCardProps {
  icon: string;
  title: string;
  description: string;
  progress: number;
  status: 'available' | 'in-progress' | 'completed' | 'locked';
  lessons?: number;
}

export function LessonCard({
  icon,
  title,
  description,
  progress,
  status,
  lessons,
}: LessonCardProps) {
  const statusLabels = {
    available: 'Available',
    'in-progress': 'In Progress',
    completed: 'Completed',
    locked: 'Locked',
  };

  return (
    <Card className="group cursor-pointer">
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <span className="text-4xl">{icon}</span>
          <StatusBadge status={status} label={statusLabels[status]} />
        </div>
        <CardTitle className="group-hover:text-blue-600 transition-colors duration-200">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">{description}</p>
        {status !== 'locked' && (
          <ProgressWithLabel
            value={progress}
            label="Progress"
            className="mb-4"
            barClassName={
              status === 'completed'
                ? 'bg-emerald-500'
                : status === 'in-progress'
                  ? 'bg-amber-500'
                  : 'bg-blue-500'
            }
          />
        )}
        {lessons && (
          <p className="text-xs text-muted-foreground">
            {lessons === 1 ? `${lessons} lesson` : `${lessons} lessons`}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
