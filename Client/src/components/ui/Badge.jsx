export function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-slate-800 text-slate-100',
    success: 'bg-emerald-500/15 text-emerald-300',
    warning: 'bg-amber-500/15 text-amber-300',
    danger: 'bg-rose-500/15 text-rose-300',
    brand: 'bg-brand-500/15 text-brand-200',
  };
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${variants[variant]} ${className}`}>{children}</span>;
}
