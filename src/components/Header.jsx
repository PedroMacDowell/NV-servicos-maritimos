import { useEffect, useRef, useState } from 'react';
import logoBranco from '../assets/img/logo/nv-horizontal-branco.png';
import { useSecaoAtiva } from '../hooks/useSecaoAtiva.js';
import { CotacaoLink, InstagramLink } from './Links.jsx';
import './Header.css';

const MENU = [
  { id: 'a-nv', rotulo: 'A NV' },
  { id: 'servicos', rotulo: 'Serviços' },
  { id: 'embarcacoes', rotulo: 'Embarcações' },
  { id: 'contato', rotulo: 'Contato' },
];
const IDS = MENU.map((m) => m.id);

export default function Header() {
  const [aberto, setAberto] = useState(false);
  const ativa = useSecaoAtiva(IDS);
  const botao = useRef(null);

  // Fecha o menu com Esc e quando a tela passa para o layout de desktop.
  useEffect(() => {
    if (!aberto) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setAberto(false);
        botao.current?.focus();
      }
    };
    const mq = window.matchMedia('(min-width: 861px)');
    const onMq = (e) => e.matches && setAberto(false);
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [aberto]);

  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <a className="site-header__logo" href="#inicio" aria-label="NV Serviços Marítimos, voltar ao início">
          <img src={logoBranco} alt="NV Serviços Marítimos" width="779" height="124" />
        </a>

        <button
          ref={botao}
          className="menu-toggle"
          type="button"
          aria-expanded={aberto}
          aria-controls="menu-principal"
          onClick={() => setAberto((v) => !v)}
        >
          <span className="menu-toggle__bars" aria-hidden="true" />
          <span className="menu-toggle__label">Menu</span>
        </button>

        <nav
          className={`site-nav${aberto ? ' is-open' : ''}`}
          id="menu-principal"
          aria-label="Principal"
          onClick={(e) => e.target.closest('a') && setAberto(false)}
        >
          <ul>
            {MENU.map((m) => (
              <li key={m.id}>
                <a href={`#${m.id}`} aria-current={ativa === m.id ? 'location' : undefined}>
                  {m.rotulo}
                </a>
              </li>
            ))}
          </ul>
          <div className="site-nav__extra">
            <InstagramLink />
          </div>
        </nav>

        {/* Em celulares estreitos o botão mostra só "Cotação"; o nome completo
            continua para leitores de tela. */}
        <CotacaoLink className="btn btn--sm site-header__cta">
          <span className="site-header__cta-longo">Solicitar cotação</span>
          <span className="site-header__cta-curto" aria-hidden="true">Cotação</span>
        </CotacaoLink>
      </div>
    </header>
  );
}
