import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { validateEmail, required } from '../utils/validators';

const roles = ['Need Help', 'Can Help', 'Both'];

export default function AuthPage() {
  const { login, signup, loading, error } = useAuth();
  const [activeTab, setActiveTab] = useState('login');
  const [form, setForm] = useState({ email: '', password: '', name: '', role: 'Need Help' });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const next = {};
    if (!validateEmail(form.email)) next.email = 'Enter a valid email.';
    if (!required(form.password)) next.password = 'Password is required.';
    if (activeTab === 'signup' && !required(form.name)) next.name = 'Full name is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    const payload = { email: form.email, password: form.password, role: form.role, name: form.name };
    const success = activeTab === 'login' ? await login(payload) : await signup(payload);
    if (success) {
      navigate('/onboarding');
    }
  };

  return (
    <div className="mx-auto max-w-3xl rounded-[2rem] border border-slate-800 bg-slate-900/90 p-10 shadow-soft">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-brand-300">Secure login</p>
          <h1 className="mt-3 text-3xl font-semibold text-white">Join Helplytics AI</h1>
          <p className="mt-2 text-slate-400">Create an account and start asking or helping in minutes.</p>
        </div>
        <div className="flex gap-2 rounded-full bg-slate-950 p-1 text-sm">
          <button
            className={`rounded-full px-4 py-2 ${activeTab === 'login' ? 'bg-brand-500 text-white' : 'text-slate-400'}`}
            onClick={() => setActiveTab('login')}
          >
            Login
          </button>
          <button
            className={`rounded-full px-4 py-2 ${activeTab === 'signup' ? 'bg-brand-500 text-white' : 'text-slate-400'}`}
            onClick={() => setActiveTab('signup')}
          >
            Signup
          </button>
        </div>
      </div>
      <form className="space-y-5" onSubmit={handleSubmit}>
        {activeTab === 'signup' && (
          <Input
            label="Full name"
            name="name"
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            error={errors.name}
          />
        )}
        <Input
          label="Email address"
          name="email"
          type="email"
          value={form.email}
          onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          error={errors.email}
        />
        <Input
          label="Password"
          name="password"
          type="password"
          value={form.password}
          onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
          error={errors.password}
        />
        <div>
          <label className="block text-sm text-slate-300">Role</label>
          <select
            className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none"
            value={form.role}
            onChange={(e) => setForm((prev) => ({ ...prev, role: e.target.value }))}
          >
            {roles.map((role) => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>
        </div>
        {error && <p className="text-center text-sm text-rose-400">{error}</p>}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? 'Processing...' : activeTab === 'login' ? 'Login to Helplytics' : 'Create account'}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">
        New to Helplytics? <span className="text-white">{activeTab === 'login' ? 'Sign in to continue.' : 'Create your account.'}</span>
      </p>
      <div className="mt-6 text-center text-xs uppercase tracking-[0.3em] text-slate-500">Fast, secure, and AI-assisted onboarding.</div>
    </div>
  );
}
