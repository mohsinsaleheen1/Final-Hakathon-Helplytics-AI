import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';

export function Navbar() {
  const { user, logout, token } = useAuth();
  return (
    <header className="border-b border-slate-800 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-4 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-3 text-lg font-semibold text-white">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-500 text-sm font-bold">H</span>
          Helplytics AI
        </Link>

        <nav className="hidden items-center gap-3 md:flex">
          <NavLink to="/" className={({ isActive }) => isActive ? 'text-brand-400' : 'text-slate-400 hover:text-slate-100'}>Home</NavLink>
          <NavLink to="/feed" className={({ isActive }) => isActive ? 'text-brand-400' : 'text-slate-400 hover:text-slate-100'}>Feed</NavLink>
          <NavLink to="/ai-center" className={({ isActive }) => isActive ? 'text-brand-400' : 'text-slate-400 hover:text-slate-100'}>AI</NavLink>
        </nav>

        <div className="flex items-center gap-3">
          {token ? (
            <>
              <Link to="/notifications" className="text-slate-400 hover:text-slate-100">Notifications</Link>
              <Button variant="secondary" onClick={logout}>Logout</Button>
            </>
          ) : (
            <Link to="/auth">
              <Button>Login / Signup</Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
