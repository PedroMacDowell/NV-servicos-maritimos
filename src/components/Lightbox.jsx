import { useEffect, useRef, useState } from 'react';
import { IconeFechar, IconeSeta } from './Icones.jsx';
import './Lightbox.css';

/* Visualizador de fotos em <dialog>: Esc, o X ou um clique fora fecham,
   as setas trocam a foto e o foco volta para o botão que abriu.
   O fechamento é tratado aqui mesmo (sem depender só do evento "close",
   que alguns navegadores embutidos não disparam). */
export default function Lightbox({ fotos, inicio = 0, titulo, onClose }) {
  const ref = useRef(null);
  const opener = useRef(null);
  const fechado = useRef(false);
  const [i, setI] = useState(inicio);
  const total = fotos.length;
  const ir = (n) => setI((n + total) % total);

  useEffect(() => {
    const dialog = ref.current;
    if (!opener.current) opener.current = document.activeElement;
    if (!dialog.open) dialog.showModal();
  }, []);

  const fechar = () => {
    if (fechado.current) return;
    fechado.current = true;
    if (ref.current?.open) ref.current.close();
    opener.current?.focus?.();
    onClose();
  };

  const foto = fotos[i];

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={titulo}
      onCancel={(e) => {
        e.preventDefault();
        fechar();
      }}
      onClose={fechar}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') ir(i - 1);
        if (e.key === 'ArrowRight') ir(i + 1);
        if (e.key === 'Escape') {
          e.preventDefault();
          fechar();
        }
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget || e.target.classList.contains('lightbox__figure')) fechar();
      }}
    >
      <figure className="lightbox__figure">
        <img className="lightbox__img" src={foto.src} width={foto.w} height={foto.h} alt={foto.alt} />
        <figcaption className="lightbox__caption">{foto.alt}</figcaption>
      </figure>
      <p className="lightbox__count" aria-live="polite">{i + 1} de {total}</p>
      <button className="lightbox__btn lightbox__prev" type="button" aria-label="Foto anterior" onClick={() => ir(i - 1)}>
        <IconeSeta direcao="esquerda" />
      </button>
      <button className="lightbox__btn lightbox__next" type="button" aria-label="Próxima foto" onClick={() => ir(i + 1)}>
        <IconeSeta />
      </button>
      <button className="lightbox__btn lightbox__close" type="button" aria-label="Fechar" onClick={fechar}>
        <IconeFechar />
      </button>
    </dialog>
  );
}
