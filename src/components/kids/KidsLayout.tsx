import { Outlet } from 'react-router-dom';
import { KidsBottomNav } from './KidsBottomNav';

export function KidsLayout() {
  return (
    <div className="mx-auto flex h-dvh max-w-md flex-col bg-kids-sky-50 font-kids">
      <header className="flex items-center justify-between bg-kids-sky-500 px-4 py-3 text-white">
        <span className="text-2xl font-extrabold tracking-tight">GZH Kids 🌤️</span>
      </header>
      <main className="no-scrollbar flex-1 overflow-y-auto">
        <Outlet />
      </main>
      <KidsBottomNav />
    </div>
  );
}
