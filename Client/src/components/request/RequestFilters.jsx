import { Badge } from '../ui/Badge';

const categories = ['Design', 'AI', 'UX', 'Product', 'Engineering'];
const urgencies = ['Low', 'Medium', 'High'];
const skills = ['React', 'Tailwind', 'Backend', 'AI', 'Community'];
const locations = ['Remote', 'Local', 'Worldwide'];

export function RequestFilters({ filters, onChange }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <select
          value={filters.category}
          onChange={(e) => onChange('category', e.target.value)}
          className="rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none"
        >
          <option value="">Category</option>
          {categories.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
        <select
          value={filters.urgency}
          onChange={(e) => onChange('urgency', e.target.value)}
          className="rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none"
        >
          <option value="">Urgency</option>
          {urgencies.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
        <select
          value={filters.skill}
          onChange={(e) => onChange('skill', e.target.value)}
          className="rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none"
        >
          <option value="">Skill</option>
          {skills.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
        <select
          value={filters.location}
          onChange={(e) => onChange('location', e.target.value)}
          className="rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none"
        >
          <option value="">Location</option>
          {locations.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {Object.entries(filters).map(([key, value]) =>
          value ? <Badge key={key}>{`${key}: ${value}`}</Badge> : null
        )}
      </div>
    </div>
  );
}
