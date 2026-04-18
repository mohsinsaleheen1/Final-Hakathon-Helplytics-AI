import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="mx-auto mt-20 max-w-2xl rounded-[2rem] border border-slate-800 bg-slate-900/90 p-16 text-center shadow-soft">
      <p className="text-sm uppercase tracking-[0.3em] text-brand-300">404 error</p>
      <h1 className="mt-6 text-5xl font-semibold text-white">Page not found</h1>
      <p className="mt-4 text-slate-400">The page you’re looking for doesn’t exist yet, but the community is ready to help.</p>
      <div className="mt-8 flex justify-center">
        <Link to="/">
          <Button>Return home</Button>
        </Link>
      </div>
    </div>
  );
}
