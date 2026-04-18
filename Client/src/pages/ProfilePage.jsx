import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-300">Profile</p>
        <h1 className="text-3xl font-semibold text-white">{user?.name || 'Your profile'}</h1>
        <p className="max-w-2xl text-slate-400">Review your contributions, trust score, and community badges.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <Card className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500">Role</p>
              <h2 className="text-2xl font-semibold text-white">{user?.role || 'Community Member'}</h2>
            </div>
            <div className="rounded-3xl bg-slate-950/80 px-4 py-3 text-brand-200">Trust score</div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
              <p className="text-sm text-slate-500">Contributions</p>
              <p className="mt-2 text-2xl font-semibold text-white">34</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
              <p className="text-sm text-slate-500">Completed requests</p>
              <p className="mt-2 text-2xl font-semibold text-white">17</p>
            </div>
          </div>
          <div>
            <p className="text-sm text-slate-500">Skills</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {(user?.skills || ['React', 'Product', 'Strategy']).map((skill) => (
                <Badge key={skill}>{skill}</Badge>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm text-slate-500">Interests</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {(user?.interests || ['AI', 'UX', 'Community']).map((interest) => (
                <Badge key={interest}>{interest}</Badge>
              ))}
            </div>
          </div>
        </Card>
        <Card className="space-y-5">
          <div className="space-y-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Badges</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Earning your trust</h2>
            </div>
            <div className="grid gap-3">
              <Badge>Community Builder</Badge>
              <Badge>AI Partner</Badge>
              <Badge>Trusted Helper</Badge>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Location</p>
            <p className="mt-3 text-white">{user?.location || 'Remote'}</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
