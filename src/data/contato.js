/* ------------------------------------------------------------------
   Canais de contato da NV.

   O pedido de cotação (seção Contato) abre no e-mail, com o assunto
   "Cotação de serviço marítimo". Quando o WhatsApp comercial for
   confirmado, preencha `whatsapp` (só números, com DDI e DDD, ex.:
   "5521999999999"): o pedido passa a abrir no WhatsApp e o e-mail
   continua visível em texto no contato e no rodapé.
   ------------------------------------------------------------------ */
export const CONTATO = {
  email: 'nvservicosmaritimos@gmail.com',
  assunto: 'Cotação de serviço marítimo',
  whatsapp: '',
  instagram: {
    usuario: '@nvservicosmaritimos',
    url: 'https://www.instagram.com/nvservicosmaritimos/',
  },
};

export const CANAL = CONTATO.whatsapp ? 'whatsapp' : 'email';

export function emailHref(corpo = '') {
  return (
    `mailto:${CONTATO.email}` +
    `?subject=${encodeURIComponent(CONTATO.assunto)}` +
    (corpo ? `&body=${encodeURIComponent(corpo)}` : '')
  );
}

export function whatsappHref(texto = '') {
  const msg = `Olá! Gostaria de solicitar uma cotação de serviço marítimo.${texto ? `\n\n${texto}` : ''}`;
  return `https://wa.me/${CONTATO.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
}
