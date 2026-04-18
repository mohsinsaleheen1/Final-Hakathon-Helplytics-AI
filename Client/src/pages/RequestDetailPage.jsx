import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

const helpers = [
  { name: 'Jamie', role: 'Product Mentor', score: '92%' },
  { name: 'Priya', role: 'React Specialist', score: '87%' },
  { name: 'Noah', role: 'AI Consultant', score: '81%' },
];

export default function RequestDetailPage() {
  const { id } = useParams();
  const { requests, markSolved } = useData();
  const [message, setMessage] = useState('');
  const request = useMemo(() => requests.find((item) => item.id === id), [requests, id]);

  if (!request) {
    return <p className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 text-slate-300">Request not found.</p>;
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <Card className="space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{request.category}</p>
              <h1 className="text-3xl font-semibold text-white">{request.title}</h1>
            </div>
            <div className="space-y-2 text-right">
              <Badge variant={request.urgency === 'High' ? 'danger' : 'warning'}>{request.urgency}</Badge>
              <p className="text-sm text-slate-400">{request.location}</p>
            </div>
          </div>
          <p className="text-slate-300 leading-7">{request.description}</p>
          <div className="flex flex-wrap gap-2">
            {request.tags.map((tag) => <Badge key={tag}>{tag}</Badge>)}
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
            <span>{request.helpers} helpers interested</span>
            <span>{request.createdAt}</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => setMessage('I can help with this!')}>
              I can help
            </Button>
            <Button variant="secondary" onClick={() => markSolved(request.id)}>Mark as solved</Button>
          </div>
        </Card>
        <Card className="space-y-5">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">AI summary</p>
            <p className="mt-3 text-slate-300">This request needs a skilled helper who can translate design strategy into UI delivery while keeping user onboarding clear.</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Potential helpers</p>
            <div className="mt-4 space-y-3">
              {helpers.map((helper) => (
                <div key={helper.name} className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4">
                  <p className="font-semibold text-white">{helper.name}</p>
                  <p className="text-sm text-slate-400">{helper.role} · {helper.score} match</p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
