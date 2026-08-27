import { NavLink } from 'react-router-dom';
import { ClubIcon, ForkIcon, HomeIcon, NewsIcon, VideoIcon } from './icons';

const ITEMS = [
  { to: '/', label: 'Home', Icon: HomeIcon, end: true },
  { to: '/noticias', label: 'Notícias', Icon: NewsIcon, end: false },
  { to: '/destemperados', label: 'Destemperados', Icon: ForkIcon, end: false },
  { to: '/videos', label: 'Vídeos', Icon: VideoIcon, end: false },
  { to: '/clube', label: 'Clube', Icon: ClubIcon, end: false },
];

export function BottomNav() {
  return (
    <nav className="grid grid-cols-5 border-t border-ink-100 bg-paper-0">
      {ITEMS.map(({ to, label, Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            'flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium ' +
            (isActive ? 'text-brand-500' : 'text-ink-500')
          }
        >
          {({ isActive }) => (
            <>
              <Icon width={22} height={22} strokeWidth={isActive ? 2.1 : 1.8} />
              {label}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
