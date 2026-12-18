import nv1Proa from '../assets/img/fotos/nv1-proa.jpg';
import './Sobre.css';

export default function Sobre() {
  return (
    <section className="section about" id="a-nv" aria-labelledby="a-nv-titulo">
      <div className="wrap about__grid">
        <div className="about__text">
          <h2 id="a-nv-titulo">Apoio para quem coordena operações no mar</h2>
          <p className="about__lead">
            A NV Serviços Marítimos trabalha com empresas nacionais e multinacionais do setor offshore.
          </p>
          <p>
            Se você organiza o embarque de uma equipe ou precisa de apoio logístico para uma
            embarcação, fale com a NV sobre a sua operação.
          </p>
        </div>

        <figure className="about__photo arch">
          <img
            src={nv1Proa}
            width="960"
            height="1280"
            loading="lazy"
            alt="Vista da proa da NV 1, com o guarda-mancebo à frente e uma orla com prédios ao fundo, sob céu nublado"
          />
        </figure>
      </div>
    </section>
  );
}
