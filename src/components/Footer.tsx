import { MapPin, Phone, MessageCircle } from 'lucide-react';
import logoImg from '../assets/images/logo.jpg';

const WHATSAPP_TRIAL_URL =
  'https://wa.me/5519996748346?text=Ol%C3%A1%2C%20tudo%20bem%3F%20Gostaria%20de%20agendar%20uma%20aula%20experimental.';

const Footer = () => {
  return (
    <footer className="footer">
      {/* Chamada Final de Conversão Antes do Rodapé */}
      <div className="container">
        <div className="footer__callout glass">
          <div className="footer__callout-text">
            <span className="section-kicker">PRIMEIRO PASSO</span>
            <h2>Pronto para subir no tatame?</h2>
            <p>
              Venha conhecer nossa estrutura no Centro de Piracicaba e faça sua primeira aula
              experimental com acompanhamento profissional.
            </p>
          </div>
          <a
            href={WHATSAPP_TRIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__callout-btn"
          >
            <MessageCircle size={20} />
            <span>Agendar Aula Experimental</span>
          </a>
        </div>
      </div>

      {/* Colunas do Rodapé */}
      <div className="container footer__grid">
        <div className="footer__brand-col">
          <div className="footer__brand-lockup">
            <div className="footer__crest">
              <img src={logoImg} alt="Petri Escola de Lutas" />
            </div>
            <div>
              <h3 className="footer__title">
                PETRI <span>ESCOLA DE LUTAS</span>
              </h3>
              <span className="footer__est">BOXE • MUAY THAI • JIU-JITSU • EST. 2021</span>
            </div>
          </div>
          <p className="footer__motto">
            A verdadeira força nasce da disciplina. Forjando atletas e cidadãos através das artes
            marciais.
          </p>
        </div>

        <div>
          <h4 className="footer__heading">Contato Direto</h4>
          <a
            href="https://wa.me/5519996748346"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__link"
          >
            <Phone size={17} />
            <span>(19) 99674-8346</span>
          </a>
          <a
            href="https://www.instagram.com/petri_escoladelutas/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__link"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            <span>@petri_escoladelutas</span>
          </a>
        </div>

        <div>
          <h4 className="footer__heading">Nossa Arena</h4>
          <a
            href="https://www.google.com/maps/search/?api=1&query=R.+Volunt%C3%A1rios+de+Piracicaba%2C+253+-+Centro%2C+Piracicaba+-+SP%2C+13400-290"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__link footer__link--address"
          >
            <MapPin size={18} />
            <span>
              R. Voluntários de Piracicaba, 253
              <br />
              Centro, Piracicaba - SP • 13400-290
            </span>
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>&copy; {new Date().getFullYear()} Petri Escola de Lutas. Todos os direitos reservados.</p>
          <nav className="footer__mini-nav" aria-label="Links rápidos do rodapé">
            <a href="#modalidades">Lutas</a>
            <a href="#galeria">Galeria</a>
            <a href="#horarios">Horários</a>
            <a href="#avaliacoes">Avaliações</a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
