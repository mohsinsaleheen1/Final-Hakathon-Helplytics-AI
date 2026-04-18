import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

const insights = [
  { title: 'Skill demand rising', detail: 'AI prompt experience grew 42% this week.' },
  { title: 'Community health', detail: 'Response time improved by 15% in the last 24h.' },
  { title: 'Trending tags', detail: 'UX, AI, onboarding are the most requested topics.' },
];

export default function AICenterPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-300">AI Center</p>
        <h1 className="text-3xl font-semibold text-white">Insights, trends, and actionable AI guidance</h1>
        <p className="max-w-2xl text-slate-400">A central hub for the latest platform intelligence and what to prioritize next.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {insights.map((item) => (
          <Card key={item.title} className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-semibold text-white">{item.title}</h2>
              <Badge variant="brand">AI</Badge>
            </div>
            <p className="text-slate-300">{item.detail}</p>
          </Card>
        ))}
      </div>
      <Card className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-brand-300">Recommended action</p>
          <h2 className="text-2xl font-semibold text-white">Improve request clarity</h2>
          <p className="text-slate-400">Use the AI rewrite assistant to sharpen titles, add key skills, and reduce response latency.</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Trend alert</p>
          <p className="mt-3 text-slate-300">Requests tagged with both AI and UX receive 23% more engagement from helpers.</p>
        </div>
      </Card>
    </div>
  );
}
