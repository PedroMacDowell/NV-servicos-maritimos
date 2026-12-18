import { SERVICOS } from '../data/conteudo.js';
import { CotacaoLink } from './Links.jsx';
import './Servicos.css';

export default function Servicos() {
  return (
    <section className="section services" id="servicos" aria-labelledby="servicos-titulo">
      <div className="wrap">
        <h2 id="servicos-titulo">Como podemos apoiar sua operação</h2>
        <ul className="services__list">
          {SERVICOS.map((s) => (
            <li className="service" key={s.nome}>
              <h3 className="service__name">{s.nome}</h3>
              <p className="service__text">{s.texto}</p>
              <CotacaoLink className="text-link service__cta" servico={s.nome}>
                Solicitar cotação<span className="sr-only">: {s.nome}</span>
              </CotacaoLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
