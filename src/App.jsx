import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Sobre from './components/Sobre.jsx';
import Servicos from './components/Servicos.jsx';
import Embarcacoes from './components/Embarcacoes.jsx';
import Pedido from './components/Pedido.jsx';
import Footer from './components/Footer.jsx';
import { PedidoProvider } from './hooks/usePedido.jsx';

export default function App() {
  return (
    <PedidoProvider>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />          {/* 01 Abertura */}
        <Sobre />         {/* 02 A NV */}
        <Servicos />      {/* 03 Serviços */}
        <Embarcacoes />   {/* 04 Embarcações */}
        <Pedido />        {/* 05 Como solicitar apoio + 06 Contato */}
      </main>
      <Footer />
    </PedidoProvider>
  );
}
