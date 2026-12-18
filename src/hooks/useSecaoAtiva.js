import { useEffect, useState } from 'react';

/* Devolve o id da seção que está ocupando a faixa central da tela,
   para destacar o item correspondente no menu. */
export function useSecaoAtiva(ids) {
  const [ativa, setAtiva] = useState(null);

  useEffect(() => {
    const alvos = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!alvos.length) return undefined;

    const visiveis = new Map();
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => visiveis.set(e.target.id, e.isIntersecting));
        const atual = ids.find((id) => visiveis.get(id));
        setAtiva(atual ?? null);
      },
      // Só conta como ativa a seção que cruza a faixa entre 35% e 45% da altura.
      { rootMargin: '-35% 0px -55% 0px' },
    );
    alvos.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ids]);

  return ativa;
}
