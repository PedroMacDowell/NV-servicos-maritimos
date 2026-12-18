import { useState } from 'react';
import { EMBARCACOES } from '../data/conteudo.js';
import { CotacaoLink } from './Links.jsx';
import { IconeAmpliar } from './Icones.jsx';
import Lightbox from './Lightbox.jsx';
import './Embarcacoes.css';

function Embarcacao({ barco, onAmpliar }) {
  const [atual, setAtual] = useState(0);
  const foto = barco.fotos[atual];
  // Fotos em pé aparecem inteiras, sem corte, sobre o fundo escuro.
  const emPe = foto.h > foto.w;

  return (
    <article className="vessel" aria-labelledby={`${barco.id}-nome`}>
      <div className="vessel__media">
        <button
          className={`vessel__photo arch${emPe ? ' is-portrait' : ''}`}
          type="button"
          onClick={() => onAmpliar(barco, atual)}
          aria-label={`Ampliar foto: ${foto.alt}`}
        >
          <img key={foto.src} src={foto.src} width={foto.w} height={foto.h} alt={foto.alt} loading="lazy" />
          <span className="vessel__zoom" aria-hidden="true"><IconeAmpliar /></span>
        </button>

        <div className="vessel__thumbs" role="group" aria-label={`Fotos da ${barco.nome}`}>
          {barco.fotos.map((f, i) => (
            <button
              key={f.src}
              type="button"
              aria-pressed={i === atual}
              aria-label={`Mostrar foto ${i + 1} de ${barco.fotos.length}: ${f.alt}`}
              onClick={() => setAtual(i)}
            >
              <img src={f.thumb} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      <div className="vessel__info">
        <h3 className="vessel__name" id={`${barco.id}-nome`}>
          <img src={barco.marca.src} width={barco.marca.w} height={barco.marca.h} alt={barco.nome} />
        </h3>

        <dl className="vessel__key">
          {barco.ficha.principais.map(([campo, valor]) => (
            <div key={campo}>
              <dt>{campo}</dt>
              <dd>{valor}</dd>
            </div>
          ))}
        </dl>
        <dl className="vessel__more">
          {barco.ficha.outros.map(([campo, valor]) => (
            <div key={campo}>
              <dt>{campo}</dt>
              <dd>{valor}</dd>
            </div>
          ))}
        </dl>

        <CotacaoLink className="btn vessel__cta" embarcacao={barco.nome}>
          Consultar disponibilidade<span className="sr-only"> da {barco.nome}</span>
        </CotacaoLink>
      </div>
    </article>
  );
}

export default function Embarcacoes() {
  const [galeria, setGaleria] = useState(null);

  return (
    <section className="section fleet on-dark" id="embarcacoes" aria-labelledby="embarcacoes-titulo">
      <div className="wrap">
        <div className="fleet__head">
          <h2 id="embarcacoes-titulo">Conheça as embarcações da NV</h2>
          <p>
            A NV conta com duas embarcações para suas operações marítimas. Conheça a frota e
            consulte a disponibilidade para o serviço que sua empresa precisa.
          </p>
        </div>

        <div className="fleet__list">
          {EMBARCACOES.map((barco) => (
            <Embarcacao
              key={barco.id}
              barco={barco}
              onAmpliar={(b, i) => setGaleria({ fotos: b.fotos, inicio: i, titulo: `Fotos da ${b.nome}` })}
            />
          ))}
        </div>
      </div>

      {galeria && <Lightbox {...galeria} onClose={() => setGaleria(null)} />}
    </section>
  );
}
