import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';

const skillSuggestions = ['React', 'Tailwind', 'Community Design', 'AI Prompting', 'Product Strategy'];
const interestSuggestions = ['Mentorship', 'Open Source', 'Design Systems', 'Career Growth', 'AI Ethics'];

export default function OnboardingPage() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState({ name: user?.name || '', skills: [], interests: [], location: '' });

  const toggleTag = (type, value) => {
    const next = profile[type].includes(value)
      ? profile[type].filter((item) => item !== value)
      : [...profile[type], value];
    setProfile((prev) => ({ ...prev, [type]: next }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setUser({ ...user, ...profile });
    navigate('/dashboard');
  };

  return (
    <div className="space-y-8 rounded-[2rem] border border-slate-800 bg-slate-900/90 p-10 shadow-soft">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-300">User Onboarding</p>
        <h1 className="text-3xl font-semibold text-white">Tell us a little more about you.</h1>
        <p className="max-w-2xl text-slate-400">We will personalize your feed and AI recommendations based on your skills and interests.</p>
      </div>
      <form className="grid gap-6 lg:grid-cols-2" onSubmit={handleSubmit}>
        <Card>
          <div className="space-y-5">
            <Input
              label="Preferred display name"
              value={profile.name}
              onChange={(e) => setProfile((prev) => ({ ...prev, name: e.target.value }))}
            />
            <Input
              label="Location"
              value={profile.location}
              onChange={(e) => setProfile((prev) => ({ ...prev, location: e.target.value }))}
            />
            <div className="space-y-2">
              <p className="text-sm text-slate-300">Suggested skills</p>
              <div className="flex flex-wrap gap-2">
                {skillSuggestions.map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => toggleTag('skills', item)}
                    className={`rounded-full border px-4 py-2 text-sm transition ${profile.skills.includes(item) ? 'border-brand-500 bg-brand-500/15 text-brand-200' : 'border-slate-700 text-slate-300 hover:border-slate-500'}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="space-y-5">
            <div>
              <p className="text-sm text-slate-300">Suggested interests</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {interestSuggestions.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleTag('interests', item)}
                    className={`rounded-full border px-4 py-2 text-sm transition ${profile.interests.includes(item) ? 'border-brand-500 bg-brand-500/15 text-brand-200' : 'border-slate-700 text-slate-300 hover:border-slate-500'}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">AI insight</p>
              <p className="mt-3 text-slate-300">Completing your profile helps AI match you with the best community requests and helper roles.</p>
            </div>
            <Button type="submit" className="w-full">Complete setup</Button>
          </div>
        </Card>
      </form>
    </div>
  );
}
