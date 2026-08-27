import { NavLink } from 'react-router-dom';

interface KidsNavItem {
  to: string;
  label: string;
  emoji: string;
  end?: boolean;
}

const ITEMS: KidsNavItem[] = [
  { to: '/kids', label: 'Início', emoji: '🏠', end: true },
  { to: '/kids/jogos', label: 'Jogos', emoji: '🎮' },
  { to: '/kids/pais', label: 'Pais', emoji: '🔒' },
];

export function KidsBottomNav() {
  return (
    <nav className="grid grid-cols-3 border-t-4 border-kids-sun-400 bg-white">
      {ITEMS.map(({ to, label, emoji, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            'flex flex-col items-center gap-1 py-3 font-kids text-sm font-semibold ' +
            (isActive ? 'text-kids-sky-600' : 'text-kids-ink/50')
          }
        >
          <span className="text-2xl">{emoji}</span>
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
