import { Outlet, useLocation } from 'react-router-dom';
import { BottomNav } from './BottomNav';
import { MiniPlayer } from './MiniPlayer';
import { ProfileSelectorModal } from './ProfileSelectorModal';
import { TopBar } from './TopBar';

const TITLES: Record<string, string> = {
  '/noticias': 'Notícias',
  '/destemperados': 'Destemperados',
  '/videos': 'Vídeos',
  '/clube': 'Clube de Assinantes',
  '/clictempo': 'ClicTempo',
  '/ia': 'O que importa agora',
  '/games': 'Games & Retenção',
};

export function MainLayout() {
  const location = useLocation();
  const title = TITLES[location.pathname];

  return (
    <div className="mx-auto flex h-dvh max-w-md flex-col bg-paper-50">
      <TopBar title={title} />
      <main className="no-scrollbar flex-1 overflow-y-auto">
        <Outlet />
      </main>
      <MiniPlayer />
      <BottomNav />
      <ProfileSelectorModal />
    </div>
  );
}
