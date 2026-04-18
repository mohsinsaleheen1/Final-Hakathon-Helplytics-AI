export function Modal({ title, open, children, onClose, footer }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4">
      <div className="w-full max-w-2xl rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-soft">
        <div className="flex items-center justify-between gap-4 pb-4">
          <h2 className="text-xl font-semibold text-white">{title}</h2>
          <button className="rounded-full bg-slate-800 px-3 py-2 text-slate-300 hover:bg-slate-700" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="space-y-4">{children}</div>
        {footer && <div className="mt-6">{footer}</div>}
      </div>
    </div>
  );
}
