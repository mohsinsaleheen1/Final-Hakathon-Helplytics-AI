import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export default function LeaderboardPage() {
  const { leaderboard } = useData();

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-300">Leaderboard</p>
        <h1 className="text-3xl font-semibold text-white">Top helpers</h1>
        <p className="max-w-2xl text-slate-400">Recognizing contributors who are making a measurable impact in the community.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {leaderboard.map((member, index) => (
          <Card key={member.id} className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-slate-500">Rank #{index + 1}</p>
                <h2 className="text-2xl font-semibold text-white">{member.name}</h2>
              </div>
              <Badge>{member.badge}</Badge>
            </div>
            <p className="text-slate-300">{member.role}</p>
            <div className="grid gap-2 rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300">
              <div className="flex items-center justify-between">
                <span>Score</span>
                <span>{member.score}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
