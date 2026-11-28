import { useState } from 'react';
import { Menu, X, Flame } from 'lucide-react';
import logoImg from '../assets/images/logo.jpg';

const WHATSAPP_TRIAL_URL =
  'https://wa.me/5519996748346?text=Ol%C3%A1%2C%20tudo%20bem%3F%20Gostaria%20de%20agendar%20uma%20aula%20experimental.';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleReload = () => {
    window.location.reload();
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container header__inner">
        <div
          className="header__logo"
          onClick={handleReload}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleReload()}
          title="Recarregar página"
        >
          <div className="header__logo-badge">
            <img src={logoImg} alt="Petri Escola de Lutas" />
          </div>
          <div className="header__brand">
            <span className="header__brand-name">PETRI</span>
            <span className="header__brand-sub">ESCOLA DE LUTAS • EST. 2021</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="header__nav" aria-label="Navegação principal">
          <a href="#modalidades" className="header__nav-link">
            Lutas
          </a>
          <a href="#galeria" className="header__nav-link">
            Galeria
          </a>
          <a href="#horarios" className="header__nav-link">
            Horários
          </a>
          <a href="#avaliacoes" className="header__nav-link">
            Avaliações
          </a>
        </nav>

        <div className="header__actions">
          <a
            href={WHATSAPP_TRIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="header__cta"
          >
            <Flame size={16} />
            <span>Aula Experimental</span>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            className="header__mobile-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="header__mobile-overlay" onClick={closeMobileMenu}>
          <nav className="header__mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <a href="#modalidades" className="header__mobile-link" onClick={closeMobileMenu}>
              <span className="header__mobile-index">01</span> Lutas
            </a>
            <a href="#galeria" className="header__mobile-link" onClick={closeMobileMenu}>
              <span className="header__mobile-index">02</span> Galeria
            </a>
            <a href="#horarios" className="header__mobile-link" onClick={closeMobileMenu}>
              <span className="header__mobile-index">03</span> Horários
            </a>
            <a href="#avaliacoes" className="header__mobile-link" onClick={closeMobileMenu}>
              <span className="header__mobile-index">04</span> Avaliações
            </a>
            <a
              href={WHATSAPP_TRIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="header__mobile-cta"
              onClick={closeMobileMenu}
            >
              <Flame size={18} />
              <span>Agendar Aula Experimental</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
