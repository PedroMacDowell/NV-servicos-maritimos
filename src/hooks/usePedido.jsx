import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { PEDIDO_VAZIO } from '../data/pedido.js';

/* Estado do pedido de cotação, compartilhado pela página: os links
   "Solicitar cotação" dos serviços e "Consultar disponibilidade" das
   embarcações já marcam a escolha no formulário da seção Contato. */
const PedidoContext = createContext(null);

export function PedidoProvider({ children }) {
  const [pedido, setPedido] = useState(PEDIDO_VAZIO);
  // Último item marcado por um link, para o formulário destacá-lo.
  const [marcado, setMarcado] = useState(null);

  const setCampo = useCallback((campo, valor) => {
    setPedido((p) => ({ ...p, [campo]: valor }));
  }, []);

  const alternarServico = useCallback((nome) => {
    setPedido((p) => ({
      ...p,
      servicos: p.servicos.includes(nome) ? p.servicos.filter((s) => s !== nome) : [...p.servicos, nome],
    }));
  }, []);

  const preselecionar = useCallback(({ servico, embarcacao } = {}) => {
    setPedido((p) => ({
      ...p,
      servicos: servico && !p.servicos.includes(servico) ? [...p.servicos, servico] : p.servicos,
      embarcacao: embarcacao ?? p.embarcacao,
    }));
    setMarcado(servico || embarcacao ? { valor: servico ?? embarcacao, vez: Date.now() } : null);
    // O link leva até #contato; o foco vai para o título do formulário.
    requestAnimationFrame(() => {
      document.getElementById('pedido-titulo')?.focus({ preventScroll: true });
    });
  }, []);

  const limpar = useCallback(() => setPedido(PEDIDO_VAZIO), []);

  const valor = useMemo(
    () => ({ pedido, marcado, setCampo, alternarServico, preselecionar, limpar }),
    [pedido, marcado, setCampo, alternarServico, preselecionar, limpar],
  );

  return <PedidoContext.Provider value={valor}>{children}</PedidoContext.Provider>;
}

export function usePedido() {
  const ctx = useContext(PedidoContext);
  if (!ctx) throw new Error('usePedido precisa estar dentro de <PedidoProvider>');
  return ctx;
}
