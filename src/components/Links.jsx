import { CONTATO, emailHref } from '../data/contato.js';
import { textoDoPedido } from '../data/pedido.js';
import { usePedido } from '../hooks/usePedido.jsx';
import { IconeInstagram } from './Icones.jsx';

/* "Solicitar cotação": leva ao formulário da seção Contato. `servico` e
   `embarcacao` já chegam marcados no pedido. */
export function CotacaoLink({ servico, embarcacao, className = 'btn', children = 'Solicitar cotação', ...rest }) {
  const { preselecionar } = usePedido();
  return (
    <a className={className} href="#contato" onClick={() => preselecionar({ servico, embarcacao })} {...rest}>
      {children}
    </a>
  );
}

/* Endereço de e-mail visível: abre um e-mail com o roteiro do pedido em branco. */
export function EmailLink({ className }) {
  return (
    <a className={className} href={emailHref(textoDoPedido())}>
      {CONTATO.email}
    </a>
  );
}

export function InstagramLink({ className = 'insta-link' }) {
  return (
    <a className={className} href={CONTATO.instagram.url} target="_blank" rel="noopener">
      <IconeInstagram className="icon" />
      {CONTATO.instagram.usuario}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}
