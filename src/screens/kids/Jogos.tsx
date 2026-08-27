import { useState } from 'react';
import { KIDS_JOGOS, kidsImage, type KidsJogo } from '../../data/kids';

export function KidsJogos() {
  const [selecionado, setSelecionado] = useState<KidsJogo | null>(null);

  return (
    <div className="flex flex-col gap-4 px-4 py-4">
      <p className="font-kids text-xl font-bold text-kids-ink">Jogos 🎮</p>

      <div className="grid grid-cols-2 gap-3">
        {KIDS_JOGOS.map((jogo) => (
          <button
            key={jogo.id}
            type="button"
            onClick={() => setSelecionado(jogo)}
            className="overflow-hidden rounded-3xl bg-white text-left shadow-sm ring-2 ring-kids-sky-100"
          >
            <img src={kidsImage(jogo.imagemSeed, 200, 140)} alt="" className="h-24 w-full object-cover" />
            <div className="p-2.5">
              <p className="font-kids text-xs font-bold text-kids-ink">{jogo.nome}</p>
              <p className="font-kids text-[10px] text-kids-ink/60">{jogo.faixaEtaria}</p>
            </div>
          </button>
        ))}
      </div>

      {selecionado ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-kids-ink/40" onClick={() => setSelecionado(null)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-3xl bg-white p-5 pb-8 font-kids"
          >
            <img src={kidsImage(selecionado.imagemSeed, 400, 220)} alt="" className="h-40 w-full rounded-2xl object-cover" />
            <p className="mt-3 text-lg font-bold text-kids-ink">{selecionado.nome}</p>
            <span className="mt-1 inline-block rounded-full bg-kids-sun-100 px-2 py-0.5 text-[11px] font-bold text-kids-sun-500">
              {selecionado.faixaEtaria}
            </span>
            <p className="mt-2 text-sm text-kids-ink/70">{selecionado.descricao}</p>
            <button
              type="button"
              onClick={() => setSelecionado(null)}
              className="mt-4 w-full rounded-full bg-kids-sky-500 py-3 text-sm font-bold text-white"
            >
              Fechar prévia
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
