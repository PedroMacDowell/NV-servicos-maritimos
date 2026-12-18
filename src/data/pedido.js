/* Pedido de cotação: o formulário da seção Contato monta este texto,
   com o que a equipe comercial precisa para cotar (seção "Como solicitar
   apoio" do briefing), e o abre no e-mail ou no WhatsApp. */

import { CANAL, emailHref, whatsappHref } from './contato.js';
import { SERVICOS } from './conteudo.js';

export const SERVICO_PASSAGEIROS = 'Embarque e desembarque de passageiros';
export const SERVICO_CABOTAGEM = 'Cabotagem';

export const PEDIDO_VAZIO = {
  servicos: [],
  embarcacao: '',
  local: '',
  data: '',
  passageiros: '',
  embarque: '',
  desembarque: '',
  origem: '',
  destino: '',
  empresa: '',
  telefone: '',
  observacoes: '',
};

/* Sem serviço marcado, o texto traz todas as perguntas em branco. */
export function pedeDadosDe(pedido, servico) {
  return pedido.servicos.length === 0 || pedido.servicos.includes(servico);
}

function dataBR(iso) {
  if (!iso) return '';
  const [a, m, d] = iso.split('-');
  return `${d}/${m}/${a}`;
}

function juntar(partes) {
  return partes.filter(Boolean).join('; ');
}

export function textoDoPedido(p = PEDIDO_VAZIO) {
  // Mantém a ordem da página, mesmo que o cliente marque fora de ordem.
  const servicos = SERVICOS.map((s) => s.nome).filter((n) => p.servicos.includes(n));
  const linhas = [
    `Serviço: ${servicos.join(', ')}`,
    `Embarcação de interesse: ${p.embarcacao || 'sem preferência'}`,
    `Local da operação: ${p.local}`,
    `Data prevista: ${dataBR(p.data)}`,
  ];
  if (pedeDadosDe(p, SERVICO_PASSAGEIROS)) {
    linhas.push(
      `Passageiros (quantidade e pontos de embarque e desembarque): ${juntar([
        p.passageiros && `${p.passageiros} ${p.passageiros === '1' ? 'pessoa' : 'pessoas'}`,
        p.embarque && `embarque em ${p.embarque}`,
        p.desembarque && `desembarque em ${p.desembarque}`,
      ])}`,
    );
  }
  if (pedeDadosDe(p, SERVICO_CABOTAGEM)) {
    linhas.push(
      `Cabotagem (origem e destino): ${juntar([
        p.origem && `origem ${p.origem}`,
        p.destino && `destino ${p.destino}`,
      ])}`,
    );
  }
  if (p.observacoes.trim()) linhas.push('', 'Observações:', p.observacoes.trim());
  linhas.push('', `Empresa: ${p.empresa}`, `Telefone para retorno: ${p.telefone}`, '');
  return linhas.join('\n');
}

export function hrefDoPedido(p) {
  const texto = textoDoPedido(p);
  return CANAL === 'whatsapp' ? whatsappHref(texto) : emailHref(texto);
}
