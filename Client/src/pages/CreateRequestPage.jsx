import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { validateRequestForm } from '../utils/validators';

const categories = ['Design', 'AI', 'UX', 'Product', 'Engineering'];
const urgencies = ['Low', 'Medium', 'High'];
const suggestedTags = ['React', 'AI', 'User Research', 'Design Systems', 'Team'];

export default function CreateRequestPage() {
  const { addRequest } = useData();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '', category: '', urgency: '', tags: [] });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const handleTag = (tag) => {
    setForm((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag) ? prev.tags.filter((item) => item !== tag) : [...prev.tags, tag],
    }));
  };

  const generateSuggestion = () => {
    if (!form.title) return 'Try adding the primary skill and the business outcome you need.';
    const category = categories.find((category) => form.title.toLowerCase().includes(category.toLowerCase()));
    return `Suggested category: ${category || 'AI'}`;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateRequestForm(form);
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    setSaving(true);
    try {
      const created = await addRequest({ ...form, id: `req-${Date.now()}`, location: 'Remote', helpers: 0, status: 'Open', createdAt: 'Just now', requester: 'You' });
      navigate(`/requests/${created.id}`);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-300">Create request</p>
        <h1 className="text-3xl font-semibold text-white">Submit a new support request</h1>
        <p className="max-w-2xl text-slate-400">Add details so helpers can respond faster and AI can generate better suggestions.</p>
      </div>
      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="space-y-6">
          <Input
            label="Title"
            value={form.title}
            onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
            error={errors.title}
          />
          <div>
            <label className="block text-sm text-slate-300">Description</label>
            <textarea
              rows="6"
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-4 text-sm text-slate-100 outline-none resize-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
            {errors.description && <p className="mt-2 text-xs text-rose-400">{errors.description}</p>}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm text-slate-300">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                className="mt-3 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none"
              >
                <option value="">Pick category</option>
                {categories.map((option) => (<option key={option} value={option}>{option}</option>))}
              </select>
              {errors.category && <p className="mt-2 text-xs text-rose-400">{errors.category}</p>}
            </div>
            <div>
              <label className="block text-sm text-slate-300">Urgency</label>
              <select
                value={form.urgency}
                onChange={(e) => setForm((prev) => ({ ...prev, urgency: e.target.value }))}
                className="mt-3 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none"
              >
                <option value="">Pick urgency</option>
                {urgencies.map((option) => (<option key={option} value={option}>{option}</option>))}
              </select>
              {errors.urgency && <p className="mt-2 text-xs text-rose-400">{errors.urgency}</p>}
            </div>
          </div>
          <div>
            <p className="text-sm text-slate-300">Tags</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {suggestedTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleTag(tag)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${form.tags.includes(tag) ? 'border-brand-500 bg-brand-500/15 text-brand-200' : 'border-slate-700 text-slate-300 hover:border-slate-500'}`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
          <Button type="submit" className="w-full" disabled={saving}>{saving ? 'Saving...' : 'Publish request'}</Button>
        </Card>
        <Card className="space-y-5">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">AI assistant</p>
            <h2 className="mt-3 text-xl font-semibold text-white">Auto category suggestion</h2>
            <p className="mt-3 text-slate-300">{generateSuggestion()}</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Rewrite suggestion</p>
            <p className="mt-3 text-slate-300">Use clear outcomes, state the problem, and mention the skills you need to help responders.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Current tags</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {form.tags.length ? form.tags.map((tag) => <Badge key={tag}>{tag}</Badge>) : <span className="text-sm text-slate-500">No tags yet</span>}
            </div>
          </div>
        </Card>
      </form>
    </div>
  );
}
