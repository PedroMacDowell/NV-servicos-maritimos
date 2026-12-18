import heroNv1 from '../assets/img/fotos/hero-nv1.jpg';
import { CotacaoLink } from './Links.jsx';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero on-dark" id="inicio" aria-labelledby="hero-titulo">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <h1 className="hero__title" id="hero-titulo">
            Apoio marítimo para operações offshore no Rio de Janeiro e em São Paulo
          </h1>
          <p className="hero__lead">
            A NV Serviços Marítimos atende empresas que precisam de apoio marítimo, embarque e
            desembarque de passageiros, cabotagem e serviço de rancho.
          </p>
          <div className="hero__actions">
            <CotacaoLink className="btn btn--lg" />
            <a className="hero__link text-link" href="#embarcacoes">Conhecer as embarcações</a>
          </div>
        </div>

        {/* No celular a foto vem depois do título e do botão (ordem do HTML). */}
        <figure className="hero__photo arch">
          <img
            src={heroNv1}
            width="960"
            height="1280"
            fetchPriority="high"
            alt="A embarcação NV 1, de casco laranja e flybridge branco, fundeada em frente a uma orla com prédios"
          />
          <figcaption>NV 1, Carbrasmar de 32 pés</figcaption>
        </figure>
      </div>

      {/* A foto pousa sobre o casco: amarelo com o friso azul-marinho */}
      <div className="livery">
        <div className="wrap livery__inner">
          <p className="livery__item">Operação 24 horas, inclusive aos fins de semana e feriados</p>
          <span className="livery__stripe" aria-hidden="true" />
          <p className="livery__item">Rio de Janeiro e São Paulo</p>
        </div>
      </div>
    </section>
  );
}
