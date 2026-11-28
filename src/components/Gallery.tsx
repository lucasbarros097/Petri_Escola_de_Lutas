import { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ImageIcon,
} from 'lucide-react';
import {
  categories,
  galleryImages,
  getAllImages,
  type CategoryId,
  type GalleryItem,
} from '../data/gallery';

const BATCH_SIZE = 24;

const EmptyCategory = ({ label }: { label: string }) => (
  <div className="glass gallery-empty">
    <ImageIcon size={56} strokeWidth={1.2} />
    <p className="gallery-empty__title">
      Fotos de <strong>{label}</strong> em breve!
    </p>
    <p className="gallery-empty__desc">Estamos preparando esse conteúdo especial.</p>
  </div>
);

const Gallery = () => {
  const [activeTab, setActiveTab] = useState<CategoryId>('todas');
  const [renderedCount, setRenderedCount] = useState(BATCH_SIZE);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const trackRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({
    isDown: false,
    startX: 0,
    startScrollLeft: 0,
    hasMoved: false,
  });
  const touchStartX = useRef<number | null>(null);

  const allTabImages = useMemo(() => getAllImages(), []);

  const getCountForTab = (id: CategoryId) => {
    if (id === 'todas') return allTabImages.length;
    return (galleryImages[id] ?? []).length;
  };

  const filteredImages: GalleryItem[] = useMemo(() => {
    if (activeTab === 'todas') return allTabImages;
    return galleryImages[activeTab] ?? [];
  }, [activeTab, allTabImages]);

  // Renderização progressiva sob demanda no carrossel (suporta 200+ fotos sem pesar o DOM inicial)
  const mountedImages = useMemo(
    () => filteredImages.slice(0, renderedCount),
    [filteredImages, renderedCount]
  );

  const updateScrollMetrics = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 2) {
      setScrollProgress(100);
      setCanScrollPrev(false);
      setCanScrollNext(renderedCount < filteredImages.length);
      return;
    }

    const ratio = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
    setScrollProgress(ratio * 100);
    setCanScrollPrev(el.scrollLeft > 6);
    setCanScrollNext(el.scrollLeft < maxScroll - 6 || renderedCount < filteredImages.length);

    // Quando chega a 65% do trilho atual, libera mais um lote automaticamente
    if (ratio > 0.65 && renderedCount < filteredImages.length) {
      setRenderedCount((prev) => Math.min(filteredImages.length, prev + BATCH_SIZE));
    }
  }, [filteredImages.length, renderedCount]);

  useEffect(() => {
    const el = trackRef.current;
    if (el) {
      el.scrollLeft = 0;
    }
    updateScrollMetrics();
  }, [activeTab, updateScrollMetrics]);

  useEffect(() => {
    updateScrollMetrics();
    window.addEventListener('resize', updateScrollMetrics);
    return () => window.removeEventListener('resize', updateScrollMetrics);
  }, [mountedImages.length, updateScrollMetrics]);

  const handleTabChange = (id: CategoryId) => {
    setActiveTab(id);
    setRenderedCount(BATCH_SIZE);
    setLightboxIndex(null);
  };

  const scrollByPage = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;

    if (direction === 1 && renderedCount < filteredImages.length) {
      setRenderedCount((prev) => Math.min(filteredImages.length, prev + BATCH_SIZE));
    }

    const maxScroll = el.scrollWidth - el.clientWidth;
    // Se já estiver no fim e clicar avançar, volta ao início suavemente
    if (direction === 1 && el.scrollLeft >= maxScroll - 8 && renderedCount >= filteredImages.length) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
      return;
    }
    // Se estiver no início e clicar voltar, vai para o final carregado
    if (direction === -1 && el.scrollLeft <= 8) {
      el.scrollTo({ left: maxScroll, behavior: 'smooth' });
      return;
    }

    const step = Math.max(260, el.clientWidth * 0.85);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  // Drag-to-scroll inteligente no desktop (diferencia arraste de clique para não bloquear o Lightbox)
  const handleMouseDown = (e: React.MouseEvent) => {
    const el = trackRef.current;
    if (!el || e.button !== 0) return;
    dragState.current = {
      isDown: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      hasMoved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = trackRef.current;
    if (!el || !dragState.current.isDown) return;

    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 6) {
      if (!dragState.current.hasMoved) {
        dragState.current.hasMoved = true;
        setIsDragging(true);
      }
      e.preventDefault();
      el.scrollLeft = dragState.current.startScrollLeft - dx * 1.3;
    }
  };

  const handleMouseUpOrLeave = () => {
    if (!dragState.current.isDown) return;
    dragState.current.isDown = false;
    setIsDragging(false);
  };

  const handleCardClick = (idx: number) => {
    if (dragState.current.hasMoved) {
      dragState.current.hasMoved = false;
      return;
    }
    setLightboxIndex(idx);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev - 1 + filteredImages.length) % filteredImages.length;
    });
  }, [filteredImages.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev + 1) % filteredImages.length;
    });
  }, [filteredImages.length]);

  // Bloqueio de rolagem do body e atalhos de teclado (Esc, <-, ->)
  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, goPrev, goNext]);

  const handleLightboxTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleLightboxTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const activeCategory = categories.find((c) => c.id === activeTab)!;
  const activePhoto = lightboxIndex !== null ? filteredImages[lightboxIndex] : null;
  const useSingleRow = filteredImages.length <= 4;

  return (
    <section id="galeria" className="section">
      <div className="container">
        <div className="section-title">
          <span className="section-kicker">DENTRO DO TATAME E DO RINGUE</span>
          <h2>Galeria de Treinos</h2>
          <p className="section-subtitle">
            Arraste para o lado para explorar • Clique em qualquer foto para ampliar
          </p>
        </div>

        {/* Abas de Filtro */}
        <div className="gallery-tabs" role="tablist" aria-label="Filtrar fotos por modalidade">
          {categories.map((cat) => {
            const count = getCountForTab(cat.id);
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                className={`gallery-tab ${isActive ? 'gallery-tab--active' : ''}`}
                style={
                  {
                    '--tab-color': cat.color,
                    '--tab-glow': cat.glow,
                  } as React.CSSProperties
                }
                onClick={() => handleTabChange(cat.id)}
              >
                <span>{cat.label}</span>
                <span className="gallery-tab__count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Carrossel Horizontal de Quadrados 1:1 (Mural Duplo de Altura Fixa) */}
        {mountedImages.length > 0 ? (
          <div className="gallery-carousel">
            <div className="gallery-carousel__viewport">
              <button
                type="button"
                className="gallery-carousel__arrow gallery-carousel__arrow--prev"
                onClick={() => scrollByPage(-1)}
                aria-label="Rolar galeria para a esquerda"
                title="Anterior"
              >
                <ChevronLeft size={26} />
              </button>

              <div
                ref={trackRef}
                className={`gallery-track ${useSingleRow ? 'gallery-track--single' : ''} ${
                  isDragging ? 'gallery-track--dragging' : ''
                }`}
                onScroll={updateScrollMetrics}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUpOrLeave}
                onMouseLeave={handleMouseUpOrLeave}
              >
                {mountedImages.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className="gallery-square"
                    style={{ '--square-accent': item.categoryColor } as React.CSSProperties}
                    onClick={() => handleCardClick(idx)}
                    aria-label={`Ampliar foto ${idx + 1} de ${item.categoryLabel}`}
                  >
                    <img
                      src={item.src}
                      alt={`${item.categoryLabel} — Petri Escola de Lutas (${idx + 1})`}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="gallery-square__img"
                    />
                    <div className="gallery-square__overlay">
                      <span className="gallery-square__badge">{item.categoryLabel}</span>
                      <span className="gallery-square__zoom" aria-hidden="true">
                        <Maximize2 size={17} />
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="gallery-carousel__arrow gallery-carousel__arrow--next"
                onClick={() => scrollByPage(1)}
                aria-label="Rolar galeria para a direita"
                title="Próximo"
              >
                <ChevronRight size={26} />
              </button>
            </div>

            {/* Barra de Controle & Progresso Tático */}
            <div className="gallery-carousel__hud">
              <div className="gallery-carousel__progress" aria-hidden="true">
                <div
                  className="gallery-carousel__progress-fill"
                  style={{ width: `${Math.max(12, scrollProgress)}%` }}
                />
              </div>

              <div className="gallery-carousel__controls">
                <span className="gallery-carousel__status">
                  <strong>{filteredImages.length}</strong> fotos na categoria
                </span>
                <div className="gallery-carousel__mini-btns">
                  <button
                    type="button"
                    className="gallery-carousel__mini-btn"
                    onClick={() => scrollByPage(-1)}
                    disabled={!canScrollPrev && scrollProgress <= 2}
                    aria-label="Bloco anterior"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="gallery-carousel__mini-btn"
                    onClick={() => scrollByPage(1)}
                    disabled={!canScrollNext && filteredImages.length <= 8}
                    aria-label="Próximo bloco"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <EmptyCategory label={activeCategory.label} />
        )}

        {/* Faixa Oficial do Instagram */}
        <div className="gallery-insta-wrap">
          <a
            href="https://www.instagram.com/petri_escoladelutas/"
            target="_blank"
            rel="noopener noreferrer"
            className="gallery-insta-btn glass"
          >
            <span className="gallery-insta-btn__icon" aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </span>
            <span className="gallery-insta-btn__text">
              Acompanhe os treinos diários em <strong>@petri_escoladelutas</strong>
            </span>
          </a>
        </div>
      </div>

      {/* Lightbox Modal em Tela Cheia (Portal) */}
      {activePhoto &&
        lightboxIndex !== null &&
        createPortal(
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Visualização da foto em tela cheia"
            onClick={closeLightbox}
            onTouchStart={handleLightboxTouchStart}
            onTouchEnd={handleLightboxTouchEnd}
          >
            {/* Barra Superior HUD */}
            <div className="lightbox__topbar" onClick={(e) => e.stopPropagation()}>
              <div className="lightbox__meta">
                <span
                  className="lightbox__category"
                  style={{ '--cat-color': activePhoto.categoryColor } as React.CSSProperties}
                >
                  {activePhoto.categoryLabel}
                </span>
                <span className="lightbox__counter">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredImages.length).padStart(2, '0')}
                </span>
              </div>

              <button
                type="button"
                className="lightbox__close"
                onClick={closeLightbox}
                aria-label="Fechar foto (Esc)"
              >
                <span>Fechar</span>
                <X size={22} />
              </button>
            </div>

            {/* Navegação Anterior */}
            {filteredImages.length > 1 && (
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label="Foto anterior"
              >
                <ChevronLeft size={30} />
              </button>
            )}

            {/* Imagem Completa Sem Cortes */}
            <figure className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
              <img
                key={activePhoto.id}
                src={activePhoto.src}
                alt={`${activePhoto.categoryLabel} — Foto ${lightboxIndex + 1}`}
                className="lightbox__img"
              />
            </figure>

            {/* Navegação Próxima */}
            {filteredImages.length > 1 && (
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                aria-label="Próxima foto"
              >
                <ChevronRight size={30} />
              </button>
            )}
          </div>,
          document.body
        )}
    </section>
  );
};

export default Gallery;
