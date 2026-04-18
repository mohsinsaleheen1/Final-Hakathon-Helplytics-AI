import { Link } from 'react-router-dom';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';

export function RequestCard({ request }) {
  return (
    <Card className="group transition hover:-translate-y-1 hover:border-brand-500/40">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">{request.category}</p>
            <h3 className="text-lg font-semibold text-white">{request.title}</h3>
          </div>
          <Badge variant={request.status === 'Solved' ? 'success' : request.urgency === 'High' ? 'danger' : 'warning'}>
            {request.status}
          </Badge>
        </div>
        <p className="text-sm leading-6 text-slate-300">{request.description}</p>
        <div className="flex flex-wrap items-center gap-2">
          {request.tags.map((tag) => (
            <Badge key={tag} variant="secondary">{tag}</Badge>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-400">
          <span>{request.location}</span>
          <span>{request.helpers} helpers</span>
          <span>{request.createdAt}</span>
        </div>
        <Link to={`/requests/${request.id}`} className="text-sm font-semibold text-brand-300 hover:text-brand-100">
          View request →
        </Link>
      </div>
    </Card>
  );
}
