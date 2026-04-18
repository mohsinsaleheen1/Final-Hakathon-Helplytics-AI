import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

const stats = [
  { label: 'Communities', value: '8.2K' },
  { label: 'Helpers', value: '1.5K' },
  { label: 'AI Insights', value: '540+' },
];

export default function LandingPage() {
  return (
    <div className="space-y-12 py-10 lg:py-16">
      <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-6">
          <Badge className="bg-brand-500/15 text-brand-200">Community Support</Badge>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-white md:text-5xl">
            Helplytics AI: Your AI-powered peer support platform.
          </h1>
          <p className="max-w-2xl text-slate-300">
            Connect people who need help with experts, mentors, and AI-powered guidance. Fully responsive, modern, and built to support growing communities.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/auth"><Button>Get Started</Button></Link>
            <Link to="/feed"><Button variant="secondary">Explore Requests</Button></Link>
          </div>
        </div>
        <div className="space-y-4">
          <Card className="bg-slate-900/95">
            <div className="space-y-4">
              <div className="rounded-3xl bg-slate-950/80 p-6">
                <h2 className="text-lg font-semibold text-white">Preview experience</h2>
                <p className="text-sm text-slate-400">AI-powered recommendations, request feed, and mission-driven collaboration in one dashboard.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-950/80 p-4">
                  <p className="text-sm text-slate-400">New requests</p>
                  <p className="mt-3 text-3xl font-semibold text-white">142</p>
                </div>
                <div className="rounded-3xl bg-slate-950/80 p-4">
                  <p className="text-sm text-slate-400">AI suggestions</p>
                  <p className="mt-3 text-3xl font-semibold text-white">12</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-brand-500/10 bg-slate-900/95">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{stat.label}</p>
            <p className="mt-4 text-3xl font-semibold text-white">{stat.value}</p>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <Card>
          <h3 className="text-xl font-semibold text-white">Ask for help</h3>
          <p className="mt-3 text-slate-400">Submit requests, choose urgency, and receive faster responses with AI category suggestions.</p>
        </Card>
        <Card>
          <h3 className="text-xl font-semibold text-white">Help others</h3>
          <p className="mt-3 text-slate-400">Browse open requests, filter by skills and location, and join the community as a trusted helper.</p>
        </Card>
        <Card>
          <h3 className="text-xl font-semibold text-white">Grow with AI</h3>
          <p className="mt-3 text-slate-400">Auto-tagging, request summaries, and trend insights help teams stay aligned and engaged.</p>
        </Card>
      </section>
    </div>
  );
}
