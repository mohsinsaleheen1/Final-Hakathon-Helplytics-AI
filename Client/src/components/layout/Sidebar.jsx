import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Badge } from '../ui/Badge';

export function Sidebar() {
  const { user, token } = useAuth();
  if (!token) return null;

  const links = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/feed', label: 'Explore' },
    { to: '/requests/new', label: 'Create Request' },
    { to: '/messages', label: 'Messages' },
    { to: '/leaderboard', label: 'Leaderboard' },
    { to: '/ai-center', label: 'AI Center' },
    { to: '/notifications', label: 'Notifications' },
    { to: '/profile', label: 'Profile' },
  ];

  return (
    <aside className="hidden w-80 flex-shrink-0 flex-col gap-5 lg:flex">
      <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Workspace</p>
        <h2 className="mt-4 text-2xl font-semibold text-white">Community Hub</h2>
        <div className="mt-5 flex items-center gap-3 rounded-3xl bg-slate-950/80 p-4">
          <div className="h-12 w-12 rounded-2xl bg-brand-500/15 text-brand-200 flex items-center justify-center text-lg font-semibold">{user?.name?.[0] || 'U'}</div>
          <div>
            <p className="text-sm text-slate-300">Signed in as</p>
            <p className="font-semibold text-white">{user?.name || 'User'}</p>
            <Badge variant="brand">{user?.role || 'Community'}</Badge>
          </div>
        </div>
      </div>

      <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Navigation</p>
        <div className="mt-5 space-y-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `block rounded-3xl px-4 py-3 text-sm transition ${
                  isActive ? 'bg-brand-500/10 text-brand-100' : 'text-slate-300 hover:bg-slate-800/80'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </aside>
  );
}
