import { useNavigate } from 'react-router-dom';
import { useProfileStore } from '../store/useProfileStore';
import { CloseIcon } from './icons';

export function ProfileSelectorModal() {
  const isOpen = useProfileStore((s) => s.isSelectorOpen);
  const closeSelector = useProfileStore((s) => s.closeSelector);
  const setProfile = useProfileStore((s) => s.setProfile);
  const navigate = useNavigate();

  if (!isOpen) return null;

  function selectProfile(profile: 'principal' | 'kids') {
    setProfile(profile);
    closeSelector();
    navigate(profile === 'kids' ? '/kids' : '/');
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50" onClick={closeSelector}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-t-3xl bg-paper-0 p-5 pb-8"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-ink-900">Escolher perfil</h2>
          <button
            type="button"
            onClick={closeSelector}
            aria-label="Fechar"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-paper-100 text-ink-700"
          >
            <CloseIcon width={16} height={16} />
          </button>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={() => selectProfile('principal')}
            className="flex w-full items-center gap-3 rounded-2xl border border-ink-100 p-4 text-left hover:bg-paper-50"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-500 font-display text-lg font-semibold text-white">
              G
            </span>
            <span>
              <span className="block font-sans text-sm font-semibold text-ink-900">Perfil principal</span>
              <span className="block font-sans text-xs text-ink-500">
                Notícias, Destemperados, Clube e todo o conteúdo do GZH.
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => selectProfile('kids')}
            className="flex w-full items-center gap-3 rounded-2xl border border-ink-100 p-4 text-left hover:bg-paper-50"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-kids-sky-500 font-display text-lg font-semibold text-white">
              K
            </span>
            <span>
              <span className="block font-sans text-sm font-semibold text-ink-900">GZH Kids</span>
              <span className="block font-sans text-xs text-ink-500">
                Um espaço próprio, seguro e divertido para a criançada.
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
