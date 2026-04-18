export function Input({ label, error, className = '', ...props }) {
  return (
    <label className="block text-sm text-slate-300">
      <span className="mb-2 block text-xs uppercase tracking-[0.24em] text-slate-500">{label}</span>
      <input
        className={`w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 ${className}`}
        {...props}
      />
      {error && <p className="mt-2 text-xs text-rose-400">{error}</p>}
    </label>
  );
}
