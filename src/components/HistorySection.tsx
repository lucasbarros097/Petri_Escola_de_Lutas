import { ArrowUpRight } from 'lucide-react';
import { historyData } from '../data/history';
import logoJiu from '../assets/images/logo_jiu.jpg';
import logoThai from '../assets/images/logo_thai.jpg';
import logoBoxe from '../assets/images/logo_boxe.jpg';
import actionJiu from '../assets/images/jiu3.jpeg';
import actionThai from '../assets/images/thai6.jpeg';
import actionBoxe from '../assets/images/boxe1.jpeg';

interface ModalityMeta {
  crest: string;
  actionImg: string;
  actionPos: string;
  themeClass: string;
  subtitle: string;
  index: string;
}

const metaMap: Record<string, ModalityMeta> = {
  jiujitsu: {
    crest: logoJiu,
    actionImg: actionJiu,
    actionPos: 'center 32%',
    themeClass: 'modality-card--jiu',
    subtitle: 'A Arte Suave • Gi & No-Gi',
    index: '01',
  },
  muaythai: {
    crest: logoThai,
    actionImg: actionThai,
    actionPos: 'center 24%',
    themeClass: 'modality-card--thai',
    subtitle: 'A Arte das 8 Armas',
    index: '02',
  },
  boxe: {
    crest: logoBoxe,
    actionImg: actionBoxe,
    actionPos: 'center 28%',
    themeClass: 'modality-card--boxe',
    subtitle: 'A Nobre Arte',
    index: '03',
  },
};

const buildWhatsappUrl = (sportName: string) => {
  const msg = encodeURIComponent(
    `Olá, tudo bem? Gostaria de agendar uma aula experimental de ${sportName}.`
  );
  return `https://wa.me/5519996748346?text=${msg}`;
};

const HistorySection = () => {
  return (
    <section id="modalidades" className="section">
      <div className="container">
        <div className="section-title">
          <span className="section-kicker">ARSENAL DE COMBATE</span>
          <h2>Nossas Lutas</h2>
        </div>

        <div className="modalities-grid">
          {historyData.map((sport) => {
            const meta = metaMap[sport.id];
            return (
              <article
                key={sport.id}
                className={`glass modality-card ${meta?.themeClass || ''}`}
              >
                <div className="modality-card__media">
                  {meta && (
                    <img
                      src={meta.actionImg}
                      alt={`Treino de ${sport.name} na Petri`}
                      className="modality-card__action-img"
                      style={{ objectPosition: meta.actionPos }}
                      loading="lazy"
                    />
                  )}
                  <div className="modality-card__media-overlay" />
                  <span className="modality-card__index" aria-hidden="true">
                    {meta?.index}
                  </span>

                  {meta && (
                    <div className="modality-card__crest">
                      <img src={meta.crest} alt={`Brasão ${sport.name}`} />
                    </div>
                  )}
                </div>

                <div className="modality-card__body">
                  {meta && <span className="modality-card__sub">{meta.subtitle}</span>}
                  <h3 className="modality-card__title">{sport.name}</h3>
                  <p className="modality-card__desc">{sport.description}</p>

                  <div className="modality-card__tags">
                    {sport.benefits.map((benefit, idx) => (
                      <span key={idx} className="tag">
                        {benefit}
                      </span>
                    ))}
                  </div>

                  <a
                    href={buildWhatsappUrl(sport.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modality-card__cta"
                  >
                    <span>Treinar {sport.name}</span>
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HistorySection;
