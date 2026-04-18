export function Toast({ title, description, variant = 'default' }) {
  const classes = {
    default: 'bg-slate-900 border-slate-800 text-slate-100',
    success: 'bg-emerald-950 border-emerald-700 text-emerald-200',
    warning: 'bg-amber-950 border-amber-700 text-amber-200',
    danger: 'bg-rose-950 border-rose-700 text-rose-200',
  };

  return (
    <div className={`rounded-3xl border p-4 shadow-soft ${classes[variant]}`}>
      <p className="font-semibold text-white">{title}</p>
      <p className="mt-1 text-sm text-slate-300">{description}</p>
    </div>
  );
}
