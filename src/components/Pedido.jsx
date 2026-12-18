import { useState } from 'react';
import { CANAL, CONTATO } from '../data/contato.js';
import { EMBARCACOES, SERVICOS } from '../data/conteudo.js';
import { SERVICO_CABOTAGEM, SERVICO_PASSAGEIROS, hrefDoPedido, textoDoPedido } from '../data/pedido.js';
import { usePedido } from '../hooks/usePedido.jsx';
import { IconeCheck, IconeEmail } from './Icones.jsx';
import { EmailLink, InstagramLink } from './Links.jsx';
import './Pedido.css';

function hojeISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function Campo({ id, rotulo, className = '', ...input }) {
  const { pedido, setCampo } = usePedido();
  const Tag = input.rows ? 'textarea' : 'input';
  return (
    <div className={`field ${className}`}>
      <label htmlFor={`pedido-${id}`}>{rotulo}</label>
      <Tag
        id={`pedido-${id}`}
        name={id}
        value={pedido[id]}
        onChange={(e) => setCampo(id, e.target.value)}
        {...input}
      />
    </div>
  );
}

/* Opção marcável. Quando chega marcada por um link da página, pisca uma vez
   (a key muda e a animação recomeça). */
function Opcao({ tipo, nome, rotulo, checked, onChange, piscar }) {
  return (
    <label className={`chip chip--${tipo}${piscar ? ' is-flash' : ''}`} key={piscar}>
      <input type={tipo} name={nome} checked={checked} onChange={onChange} />
      <span className="chip__box" aria-hidden="true">{checked && <IconeCheck />}</span>
      <span>{rotulo}</span>
    </label>
  );
}

export default function Pedido() {
  const { pedido, marcado, setCampo, alternarServico } = usePedido();
  const [status, setStatus] = useState('');
  const pedePassageiros = pedido.servicos.includes(SERVICO_PASSAGEIROS);
  const pedeCabotagem = pedido.servicos.includes(SERVICO_CABOTAGEM);
  const flash = (valor) => (marcado?.valor === valor ? marcado.vez : undefined);

  const enviar = (e) => {
    e.preventDefault();
    const href = hrefDoPedido(pedido);
    if (CANAL === 'whatsapp') {
      window.open(href, '_blank', 'noopener');
      setStatus('O WhatsApp da NV abriu em outra aba com o pedido escrito. Revise e envie por lá.');
    } else {
      window.location.href = href;
      setStatus(`O pedido deve abrir no seu programa de e-mail. Se nada abrir, use “Copiar pedido” e envie para ${CONTATO.email}.`);
    }
  };

  const copiar = async () => {
    const texto = textoDoPedido(pedido);
    try {
      await navigator.clipboard.writeText(texto);
    } catch {
      const area = Object.assign(document.createElement('textarea'), { value: texto });
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;opacity:0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      if (!ok) {
        setStatus(`Não foi possível copiar. Escreva para ${CONTATO.email} com os dados acima.`);
        return;
      }
    }
    setStatus(`Pedido copiado. Cole em um e-mail para ${CONTATO.email}.`);
  };

  return (
    <section className="section request" id="contato" aria-labelledby="contato-titulo">
      <div className="wrap request__grid">
        <div className="request__intro">
          <h2 id="contato-titulo">Para cotar, informe o serviço, o local e a data.</h2>
          <div className="request__notes">
            <p>
              <strong>Vai transportar passageiros?</strong> Indique quantas pessoas vão embarcar e os
              pontos de embarque e desembarque.
            </p>
            <p>
              <strong>Para cabotagem,</strong> informe a origem e o destino.
            </p>
          </div>

          <div className="request__direct">
            <h3>Fale com a NV</h3>
            <p>Envie os detalhes da sua operação à equipe comercial.</p>
            <ul>
              <li>
                <IconeEmail className="icon" />
                <EmailLink className="request__email" />
              </li>
              <li>
                <InstagramLink />
              </li>
            </ul>
          </div>
        </div>

        <form className="request__form" onSubmit={enviar} aria-labelledby="pedido-titulo">
          <h3 className="request__form-title" id="pedido-titulo" tabIndex={-1}>Pedido de cotação</h3>

          <fieldset className="group">
            <legend>Serviço <span className="group__hint">marque um ou mais</span></legend>
            <div className="chips chips--services">
              {SERVICOS.map((s) => (
                <Opcao
                  key={s.nome}
                  tipo="checkbox"
                  nome="servico"
                  rotulo={s.nome}
                  checked={pedido.servicos.includes(s.nome)}
                  onChange={() => alternarServico(s.nome)}
                  piscar={flash(s.nome)}
                />
              ))}
            </div>
          </fieldset>

          <fieldset className="group">
            <legend>Embarcação de interesse</legend>
            <div className="chips chips--inline">
              <Opcao
                tipo="radio"
                nome="embarcacao"
                rotulo="Sem preferência"
                checked={pedido.embarcacao === ''}
                onChange={() => setCampo('embarcacao', '')}
              />
              {EMBARCACOES.map((b) => (
                <Opcao
                  key={b.id}
                  tipo="radio"
                  nome="embarcacao"
                  rotulo={b.nome}
                  checked={pedido.embarcacao === b.nome}
                  onChange={() => setCampo('embarcacao', b.nome)}
                  piscar={flash(b.nome)}
                />
              ))}
            </div>
          </fieldset>

          <div className="fields fields--local">
            <Campo id="local" rotulo="Local da operação" placeholder="Porto, terminal ou plataforma" />
            <Campo id="data" rotulo="Data prevista" type="date" min={hojeISO()} />
          </div>

          {pedePassageiros && (
            <fieldset className="group group--extra">
              <legend>Passageiros</legend>
              <div className="fields fields--pass">
                <Campo id="passageiros" rotulo="Quantidade" type="number" min="1" inputMode="numeric" />
                <Campo id="embarque" rotulo="Ponto de embarque" />
                <Campo id="desembarque" rotulo="Ponto de desembarque" />
              </div>
            </fieldset>
          )}

          {pedeCabotagem && (
            <fieldset className="group group--extra">
              <legend>Cabotagem</legend>
              <div className="fields">
                <Campo id="origem" rotulo="Origem" />
                <Campo id="destino" rotulo="Destino" />
              </div>
            </fieldset>
          )}

          <div className="fields">
            <Campo id="empresa" rotulo="Empresa" autoComplete="organization" />
            <Campo id="telefone" rotulo="Telefone para retorno" type="tel" autoComplete="tel" />
          </div>

          <Campo id="observacoes" rotulo="Observações" rows={3} />

          <div className="request__send">
            <p className="request__how">
              Nenhum campo é obrigatório.{' '}
              {CANAL === 'whatsapp'
                ? 'O pedido abre no WhatsApp da NV, para você revisar antes de enviar.'
                : <>O pedido abre no seu e-mail, endereçado a {CONTATO.email}, para você revisar antes de enviar.</>}
            </p>
            <div className="request__actions">
              <button className="btn btn--lg" type="submit">
                {CANAL === 'whatsapp' ? 'Enviar pedido pelo WhatsApp' : 'Enviar pedido por e-mail'}
              </button>
              <button className="btn-line" type="button" onClick={copiar}>Copiar pedido</button>
            </div>
            <p className="request__status" role="status">{status}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
