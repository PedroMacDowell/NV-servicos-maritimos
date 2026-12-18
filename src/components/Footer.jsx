import logoBranco from '../assets/img/logo/nv-horizontal-branco.png';
import { EmailLink, InstagramLink } from './Links.jsx';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer on-dark">
      <div className="wrap site-footer__inner">
        <img className="site-footer__logo" src={logoBranco} alt="NV Serviços Marítimos" width="779" height="124" loading="lazy" />
        <ul className="site-footer__links">
          <li><EmailLink /></li>
          <li><InstagramLink /></li>
        </ul>
        <p className="site-footer__legal">© {new Date().getFullYear()} NV Serviços Marítimos</p>
      </div>
    </footer>
  );
}
