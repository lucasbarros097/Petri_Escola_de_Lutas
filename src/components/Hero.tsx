import { MessageCircle, User, MapPin, ShieldCheck, Swords, Users } from 'lucide-react';
import logoImg from '../assets/images/logo.jpg';

const Hero = () => {
  return (
    <section className="hero">
      {/* Camada de imagem real de arena + vinheta dramática */}
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="hero__vignette" aria-hidden="true" />

      <div className="container hero__inner">
        {/* Coluna Principal: Manifesto de Luta & Conversão */}
        <div className="hero__main">
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-dot" />
            <span>CENTRO DE TREINAMENTO • PIRACICABA - SP</span>
          </div>

          {/* Mobile Crest (visível apenas em telas menores acima do título) */}
          <div className="hero__mobile-crest">
            <div className="hero__crest-core">
              <img src={logoImg} alt="Petri Escola de Lutas" />
            </div>
          </div>

          <h1 className="hero__headline">
            A VERDADEIRA FORÇA
            <span className="hero__headline-accent">NASCE DA DISCIPLINA.</span>
          </h1>

          <p className="hero__lead">
            Forje corpo e mente no tatame e no ringue. Treinos técnicos de{' '}
            <strong>Boxe</strong>, <strong>Muay Thai</strong> e{' '}
            <strong>Jiu-Jitsu</strong> do absoluto zero ao alto rendimento.
          </p>

          <div className="hero__actions">
            <a
              href="https://wa.me/5519996748346?text=Ol%C3%A1%2C%20tudo%20bem%3F%20Gostaria%20de%20agendar%20uma%20aula%20experimental."
              target="_blank"
              rel="noopener noreferrer"
              className="hero__cta hero__cta--primary"
            >
              <MessageCircle size={20} />
              <span>Agendar Aula Experimental</span>
            </a>

            <div className="hero__actions-secondary">
              <a
                href="https://wa.me/5519996748346?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20hor%C3%A1rio%20para%20aula%20com%20personal."
                target="_blank"
                rel="noopener noreferrer"
                className="hero__cta hero__cta--secondary"
              >
                <User size={18} />
                <span>Agendar Personal</span>
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=R.+Volunt%C3%A1rios+de+Piracicaba%2C+253+-+Centro%2C+Piracicaba+-+SP%2C+13400-290"
                target="_blank"
                rel="noopener noreferrer"
                className="hero__cta hero__cta--outline"
              >
                <MapPin size={18} />
                <span>Como Chegar</span>
              </a>
            </div>
          </div>

          <div className="hero__pillars">
            <div className="hero__pillar">
              <Swords size={18} className="hero__pillar-icon" />
              <div>
                <strong>3 Artes Marciais</strong>
                <span>Boxe • Muay Thai • BJJ</span>
              </div>
            </div>
            <div className="hero__pillar">
              <Users size={18} className="hero__pillar-icon" />
              <div>
                <strong>Todas as Categorias</strong>
                <span>Misto, Feminino &amp; Personal</span>
              </div>
            </div>
            <div className="hero__pillar">
              <ShieldCheck size={18} className="hero__pillar-icon" />
              <div>
                <strong>Tradição &amp; Respeito</strong>
                <span>Desde 2021 no Centro</span>
              </div>
            </div>
          </div>
        </div>

        {/* Coluna Direita (Desktop): Brasão Oficial em Destaque de Arena */}
        <div className="hero__showcase">
          <div className="hero__emblem-ring">
            <span className="hero__corner hero__corner--tl" aria-hidden="true" />
            <span className="hero__corner hero__corner--tr" aria-hidden="true" />
            <span className="hero__corner hero__corner--bl" aria-hidden="true" />
            <span className="hero__corner hero__corner--br" aria-hidden="true" />

            <div className="hero__crest-core hero__crest-core--lg">
              <img src={logoImg} alt="Brasão Petri Escola de Lutas" />
            </div>

            <div className="hero__modality-badges">
              <a href="#modalidades" className="hero__mod-pill hero__mod-pill--boxe">
                <span className="hero__mod-dot" /> Boxe
              </a>
              <a href="#modalidades" className="hero__mod-pill hero__mod-pill--thai">
                <span className="hero__mod-dot" /> Muay Thai
              </a>
              <a href="#modalidades" className="hero__mod-pill hero__mod-pill--jiu">
                <span className="hero__mod-dot" /> Jiu-Jitsu
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
