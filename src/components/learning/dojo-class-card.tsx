import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { ProgressWithLabel } from '@/components/ui/progress-bar';
import { StatusBadge } from '@/components/ui/status-badge';

interface DojoClassCardProps {
  id: string;
  icon: string;
  name: string;
  teacher: string;
  progress: number;
  status: 'available' | 'in-progress' | 'completed' | 'locked';
  students?: number;
}

export function DojoClassCard({
  id,
  icon,
  name,
  teacher,
  progress,
  status,
  students,
}: DojoClassCardProps) {
  const statusLabels = {
    available: 'Not Started',
    'in-progress': 'On Progress',
    completed: 'Completed',
    locked: 'Locked',
  };

  return (
    <Card className="group cursor-pointer">
      <CardHeader>
        <div className="flex items-start justify-between mb-3">
          <span className="text-4xl">{icon}</span>
          <StatusBadge status={status} label={statusLabels[status]} />
        </div>
        <CardTitle className="group-hover:text-blue-600 transition-colors duration-200">
          {name}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">Taught by {teacher}</p>
        {status !== 'locked' && (
          <ProgressWithLabel
            value={progress}
            label="Progress"
            className="mb-4"
            barClassName={
              status === 'completed'
                ? 'bg-emerald-500'
                : status === 'in-progress'
                  ? 'bg-blue-500'
                  : 'bg-muted'
            }
          />
        )}
        {students && (
          <p className="text-xs text-muted-foreground">
            {students === 1 ? `${students} student` : `${students} students`}
          </p>
        )}
      </CardContent>
      <CardFooter>
        <button className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors duration-200">
          View Details →
        </button>
      </CardFooter>
    </Card>
  );
}
