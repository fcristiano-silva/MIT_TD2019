import { KIDS_HOME_CARDS, SELOS_KIDS, kidsImage } from '../../data/kids';

export function KidsInicio() {
  return (
    <div className="flex flex-col gap-5 px-4 py-4">
      <p className="font-kids text-xl font-bold text-kids-ink">Oi! O que você quer descobrir hoje? ☀️</p>

      <div className="space-y-3">
        {KIDS_HOME_CARDS.map((card) => (
          <article key={card.id} className="flex gap-3 overflow-hidden rounded-3xl bg-white p-3 shadow-sm ring-2 ring-kids-sky-100">
            <img src={kidsImage(card.imagemSeed, 120, 120)} alt="" className="h-20 w-20 shrink-0 rounded-2xl object-cover" />
            <div>
              <span className="inline-block rounded-full bg-kids-sun-100 px-2 py-0.5 font-kids text-[10px] font-bold uppercase text-kids-sun-500">
                {card.tipo === 'historia' ? 'Historinha' : 'Explicador'}
              </span>
              <p className="mt-1 font-kids text-sm font-bold text-kids-ink">{card.titulo}</p>
              <p className="mt-0.5 font-kids text-xs text-kids-ink/70">{card.descricao}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="rounded-3xl bg-white p-4 shadow-sm ring-2 ring-kids-sun-100">
        <p className="font-kids text-sm font-bold text-kids-ink">Meus selos 🏅</p>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {SELOS_KIDS.map((selo) => (
            <div key={selo.id} className="flex flex-col items-center gap-1">
              <div
                className={
                  'flex h-14 w-14 items-center justify-center rounded-full text-2xl ' +
                  (selo.conquistado ? 'bg-kids-sun-300' : 'bg-kids-sky-50 opacity-40 grayscale')
                }
              >
                {selo.emoji}
              </div>
              <span className="text-center font-kids text-[10px] font-semibold leading-tight text-kids-ink">
                {selo.nome}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
