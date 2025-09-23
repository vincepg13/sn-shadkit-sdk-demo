import { Eye } from 'lucide-react';
import { useState } from 'react';
import { SnAmbMessage, useRecordWatch } from 'sn-shadcn-kit/amb';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

export function WatcherPage() {
  const [watched, setWatched] = useState<string[]>([]);

  const watcherCallback = (message: SnAmbMessage) => {
    const num = message.data.display_value;
    setWatched(prev => [...prev, num]);
  };

  useRecordWatch('problem', 'active=true', watcherCallback);

  return (
    <div className="flex flex-col gap-4">
      <Alert>
        <AlertTitle className="flex gap-2 items-center justify-between border-b pb-2 mb-1 text-lg">
          <span>
            Record Watching (<b>A</b>ysnchronous <b>M</b>essage <b>B</b>us)
          </span>
          <Eye size={30} className="text-green-500" />
        </AlertTitle>
        <AlertDescription className="text-base">
          <p>
            This page demonstrates the use of the <em className="font-semibold">useRecordWatch</em>, allowing you to
            monitor changes to ServiceNow tables and react to them in real time. The watcher is currently set to monitor
            active problems, so in another tab go to the main instance of ServiceNow, update a problem, then come back
            to this page without refreshing it. What do you see?
          </p>
        </AlertDescription>
      </Alert>
      <div>
        Problems updated: <em>{watched.length ? watched.join(', ') : 'None'}</em>
      </div>
    </div>
  );
}
