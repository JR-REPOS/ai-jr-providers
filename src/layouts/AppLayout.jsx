import { NavLink, Outlet } from 'react-router-dom';
import { Home, Server, MessageSquare, Settings } from 'lucide-react';

const NAV = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/providers', label: 'Providers', icon: Server },
  { to: '/chat', label: 'Chat', icon: MessageSquare },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function AppLayout() {
  return (
    <>
      <div className="app-shell">
        <Outlet />
      </div>
      <nav className="bottom-nav">
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.end}>
            <n.icon size={20} />
            {n.label}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
