import { useLocation } from 'react-router-dom';

/**
 * Applies an enter transition whenever the route (pathname) changes.
 * Uses a CSS animation keyed on location.pathname so each navigation replays it.
 */
export function PageTransition({ children }) {
  const location = useLocation();
  return (
    <div key={location.pathname} className="page-transition">
      {children}
    </div>
  );
}
