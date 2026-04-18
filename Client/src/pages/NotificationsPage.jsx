import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export default function NotificationsPage() {
  const { notifications } = useData();

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-300">Notifications</p>
        <h1 className="text-3xl font-semibold text-white">Recent activity</h1>
        <p className="max-w-2xl text-slate-400">Alerts, status updates, and AI recommendations for your community activity.</p>
      </div>
      <div className="grid gap-4">
        {notifications.map((notification) => (
          <Card key={notification.id} className="flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-white">{notification.title}</p>
              <p className="mt-1 text-sm text-slate-400">{notification.subtitle}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500">{notification.time}</p>
              {!notification.read && <Badge className="mt-2">New</Badge>}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
