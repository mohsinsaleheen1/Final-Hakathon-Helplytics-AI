export function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex items-center justify-center rounded-3xl border border-slate-800 bg-slate-900/90 p-6 text-slate-200 shadow-soft">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-slate-700 border-t-brand-500"></div>
        <span>{label}</span>
      </div>
    </div>
  );
}
