import { useMemo, useState } from 'react';
import { useData } from '../context/DataContext';
import { RequestCard } from '../components/request/RequestCard';
import { RequestFilters } from '../components/request/RequestFilters';
import { Loader } from '../components/ui/Loader';

export default function FeedPage() {
  const { requests, requestsLoading } = useData();
  const [filters, setFilters] = useState({ category: '', urgency: '', skill: '', location: '' });

  const filteredRequests = useMemo(() => {
    return requests.filter((item) => {
      return (
        (!filters.category || item.category === filters.category) &&
        (!filters.urgency || item.urgency === filters.urgency) &&
        (!filters.location || item.location === filters.location) &&
        (!filters.skill || item.tags.includes(filters.skill))
      );
    });
  }, [requests, filters]);

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Explore</p>
          <h1 className="text-3xl font-semibold text-white">Request feed</h1>
          <p className="max-w-2xl text-slate-400">Filter, sort, and discover community questions that match your expertise.</p>
        </div>
        <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">AI prompt</p>
          <p className="mt-3 text-slate-300">Try using advanced filters to surface high-priority help requests faster.</p>
        </div>
      </div>
      <RequestFilters filters={filters} onChange={(field, value) => setFilters((prev) => ({ ...prev, [field]: value }))} />
      {requestsLoading ? (
        <Loader />
      ) : (
        <div className="grid gap-5">
          {filteredRequests.length ? filteredRequests.map((request) => <RequestCard key={request.id} request={request} />) : <p className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 text-slate-400">No requests found for these filters.</p>}
        </div>
      )}
    </div>
  );
}
