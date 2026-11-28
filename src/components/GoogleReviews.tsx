import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, ArrowUpRight } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'João Silva',
    text: 'A Petri Escola de Lutas mudou minha vida! Professores excelentes e ambiente super acolhedor.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Maria Oliveira',
    text: 'Melhor lugar para treinar Muay Thai em Piracicaba. Estrutura de primeira.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Carlos Santos',
    text: 'Ótima metodologia de ensino. Meu filho de 8 anos faz Jiu-Jitsu e adora as aulas.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Fernanda Lima',
    text: 'Ambiente familiar e respeitoso. Recomendo para todas as mulheres que querem aprender defesa pessoal.',
    rating: 5,
  },
  {
    id: 5,
    name: 'Rodrigo Silva',
    text: 'Jiu Jitsu de altíssima qualidade. O respeito no tatame e o companheirismo dos alunos fazem toda a diferença.',
    rating: 5,
  },
  {
    id: 6,
    name: 'Amanda Oliveira',
    text: 'Espaço fantástico! Os professores são muito atenciosos e o treino de boxe me ajudou muito no condicionamento físico.',
    rating: 5,
  },
  {
    id: 7,
    name: 'Lucas Souza',
    text: 'Comecei do zero e em poucos meses já sentia uma evolução absurda. Galera nota 10!',
    rating: 5,
  },
  {
    id: 8,
    name: 'Mariana Costa',
    text: 'Estrutura top, tatame sempre limpo. A metodologia de ensino do Muay Thai é perfeita pra iniciantes e avançados.',
    rating: 5,
  },
  {
    id: 9,
    name: 'Pedro Alves',
    text: 'Fiz uma aula experimental e não saí mais. Treinos duros, mas o clima da equipe compensa todo o suor.',
    rating: 5,
  },
  {
    id: 10,
    name: 'Juliana Mendes',
    text: 'Excelente custo benefício. Professores extremamente técnicos que corrigem cada detalhe do movimento. 100% recomendado.',
    rating: 5,
  },
];

const GoogleGLogo = ({ size = 20 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      fill="#EA4335"
      d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.8-5.5 3.8-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.2.8 3.9 1.5l2.7-2.6C16.9 3 14.7 2 12 2 6.5 2 2 6.5 2 12s4.5 10 10 10c5.8 0 9.6-4.1 9.6-9.8 0-.7-.1-1.2-.2-1.7H12z"
    />
    <path
      fill="#34A853"
      d="M3.2 7.3l3.2 2.4C7.3 7.4 9.5 5.9 12 5.9c1.9 0 3.2.8 3.9 1.5l2.7-2.6C16.9 3 14.7 2 12 2 8.1 2 4.8 4.2 3.2 7.3z"
    />
    <path
      fill="#FBBC05"
      d="M12 22c2.6 0 4.8-.9 6.4-2.4l-3-2.5c-.8.6-1.9 1-3.4 1-2.6 0-4.8-1.7-5.6-4.1l-3.2 2.5C4.8 19.8 8.1 22 12 22z"
    />
    <path
      fill="#4285F4"
      d="M21.6 12.2c0-.7-.1-1.2-.2-1.7H12v3.9h5.5c-.3 1.4-1.1 2.5-2.1 3.2l3 2.5c1.8-1.6 3.2-4.1 3.2-7.9z"
    />
  </svg>
);

const StarIcons = ({ count }: { count: number }) => (
  <div className="review-stars" aria-label={`${count} de 5 estrelas`}>
    {Array.from({ length: count }).map((_, i) => (
      <svg
        key={i}
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ))}
  </div>
);

const GoogleReviews = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ isDown: false, startX: 0, startScrollLeft: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    const el = trackRef.current;
    if (!el || e.button !== 0) return;
    dragRef.current = {
      isDown: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = trackRef.current;
    if (!el || !dragRef.current.isDown) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 5) {
      if (!isDragging) setIsDragging(true);
      e.preventDefault();
      el.scrollLeft = dragRef.current.startScrollLeft - dx * 1.3;
    }
  };

  const handleMouseUpOrLeave = () => {
    if (!dragRef.current.isDown) return;
    dragRef.current.isDown = false;
    setIsDragging(false);
  };

  const scrollStep = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (dir === 1 && el.scrollLeft >= maxScroll - 10) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
      return;
    }
    if (dir === -1 && el.scrollLeft <= 10) {
      el.scrollTo({ left: maxScroll, behavior: 'smooth' });
      return;
    }
    el.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section id="avaliacoes" className="section reviews">
      <div className="container">
        <div className="section-title">
          <span className="section-kicker">VOZ DO TATAME</span>
          <h2>Avaliações dos Alunos</h2>

          <div className="reviews__score-pill glass">
            <span className="reviews__google-circle">
              <GoogleGLogo size={18} />
            </span>
            <strong className="reviews__score-num">5.0</strong>
            <StarIcons count={5} />
            <span className="reviews__score-label">Google Reviews</span>
          </div>
        </div>

        <div className="reviews__viewport">
          <button
            type="button"
            className="reviews__nav reviews__nav--prev"
            onClick={() => scrollStep(-1)}
            aria-label="Avaliações anteriores"
          >
            <ChevronLeft size={26} />
          </button>

          <div
            ref={trackRef}
            className={`reviews__track ${isDragging ? 'reviews__track--dragging' : ''}`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
          >
            {reviews.map((review) => (
              <article key={review.id} className="glass review-card">
                <Quote size={28} className="review-card__quote-icon" aria-hidden="true" />

                <div className="review-card__header">
                  <div className="review-card__avatar" aria-hidden="true">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="review-card__author">{review.name}</h3>
                    <StarIcons count={review.rating} />
                  </div>
                </div>

                <p className="review-card__text">"{review.text}"</p>
              </article>
            ))}
          </div>

          <button
            type="button"
            className="reviews__nav reviews__nav--next"
            onClick={() => scrollStep(1)}
            aria-label="Próximas avaliações"
          >
            <ChevronRight size={26} />
          </button>
        </div>

        <div className="reviews__cta-wrap">
          <a
            href="https://www.google.com/search?q=Petri+Escola+de+Lutas+Piracicaba#lrd=1"
            target="_blank"
            rel="noopener noreferrer"
            className="reviews__google-btn glass"
          >
            <span className="reviews__google-circle">
              <GoogleGLogo size={18} />
            </span>
            <span>Ver todas as avaliações no Google</span>
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default GoogleReviews;
