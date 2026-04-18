import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export default function DashboardPage() {
  const { requests, requestsLoading } = useData();

  const openRequests = requests.filter((item) => item.status !== 'Solved');

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Total requests</p>
          <p className="text-4xl font-semibold text-white">{openRequests.length}</p>
          <p className="text-slate-400">Requests currently active in your feed.</p>
        </Card>
        <Card className="space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">AI insights</p>
          <p className="text-4xl font-semibold text-white">97%</p>
          <p className="text-slate-400">Confidence in recommendations for your next question.</p>
        </Card>
        <Card className="space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Community helpers</p>
          <p className="text-4xl font-semibold text-white">1.4K</p>
          <p className="text-slate-400">Available people ready to help right now.</p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Recent requests</p>
              <h2 className="text-2xl font-semibold text-white">Live feed snapshot</h2>
            </div>
            <Button variant="secondary">View all</Button>
          </div>
          <div className="space-y-4">
            {requestsLoading ? (
              <p className="text-slate-400">Loading requests...</p>
            ) : (
              openRequests.slice(0, 3).map((request) => (
                <div key={request.id} className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-400">{request.category}</p>
                      <h3 className="text-lg font-semibold text-white">{request.title}</h3>
                    </div>
                    <Badge variant={request.urgency === 'High' ? 'danger' : 'warning'}>{request.urgency}</Badge>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{request.description}</p>
                </div>
              ))
            )}
          </div>
        </Card>

        <Card className="space-y-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">AI insights</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Smart actions</h2>
          </div>
          <div className="space-y-4">
            <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
              <p className="text-sm text-slate-400">Suggestion</p>
              <p className="mt-2 text-white">Draft your next request with clear urgency and specific skills to improve response speed.</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
              <p className="text-sm text-slate-400">Trend</p>
              <p className="mt-2 text-white">Community demand is growing in AI, UX research, and onboarding workflows.</p>
            </div>
            <Button className="w-full">Create new request</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
