export function Button({ children, variant = 'primary', className = '', type = 'button', ...props }) {
  const baseClasses = 'inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition duration-200';
  const variants = {
    primary: 'bg-brand-500 text-white hover:bg-brand-600',
    secondary: 'bg-slate-800 text-slate-200 hover:bg-slate-700',
    ghost: 'bg-transparent text-slate-100 hover:bg-slate-800',
    danger: 'bg-rose-500 text-white hover:bg-rose-600',
  };

  return (
    <button type={type} className={`${baseClasses} ${variants[variant] || variants.primary} ${className}`} {...props}>
      {children}
    </button>
  );
}
