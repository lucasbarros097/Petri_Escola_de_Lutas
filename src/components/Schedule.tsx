import { Calendar, Clock, User } from 'lucide-react';
import { schedulesData } from '../data/schedules';
import logoJiu from '../assets/images/logo_jiu.jpg';
import logoThai from '../assets/images/logo_thai.jpg';
import logoBoxe from '../assets/images/logo_boxe.jpg';

const sportMeta: Record<string, { theme: string; crest: string; tag: string }> = {
  muaythai: {
    theme: 'schedule-board--thai',
    crest: logoThai,
    tag: 'Segunda a Sábado',
  },
  jiujitsu: {
    theme: 'schedule-board--jiu',
    crest: logoJiu,
    tag: 'Kimono & No-Gi',
  },
  boxe: {
    theme: 'schedule-board--boxe',
    crest: logoBoxe,
    tag: 'Segunda a Sexta',
  },
};

const Schedule = () => {
  return (
    <section id="horarios" className="section">
      <div className="container">
        <div className="section-title">
          <span className="section-kicker">ROTINA DE TATAME E RINGUE</span>
          <h2>Quadro de Horários</h2>
          <p className="section-subtitle">
            Chegue com 10 minutos de antecedência • Aulas experimentais mediante agendamento
          </p>
        </div>

        <div className="schedule-grid">
          {schedulesData.map((sport) => {
            const meta = sportMeta[sport.id];
            return (
              <div
                key={sport.id}
                className={`glass schedule-board ${meta?.theme || ''}`}
              >
                <div className="schedule-board__header">
                  {meta && (
                    <div className="schedule-board__crest">
                      <img src={meta.crest} alt={sport.name} />
                    </div>
                  )}
                  <div className="schedule-board__headings">
                    <h3 className="schedule-board__name">{sport.name}</h3>
                    {meta && <span className="schedule-board__tag">{meta.tag}</span>}
                  </div>
                </div>

                <div className="schedule-list">
                  {sport.schedules.map((item, idx) => {
                    const timeSlots = item.hours.split('•').map((s) => s.trim());
                    return (
                      <div key={idx} className="schedule-row">
                        <div className="schedule-row__day">
                          <Calendar size={15} />
                          <span>{item.days}</span>
                        </div>
                        <div className="schedule-row__times">
                          {timeSlots.map((slot, sIdx) => (
                            <span key={sIdx} className="schedule-time-chip">
                              <Clock size={12} />
                              {slot}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="schedule-personal-banner glass">
          <div className="schedule-personal-banner__info">
            <User size={22} className="schedule-personal-banner__icon" />
            <div>
              <strong>Precisa de horário flexível ou atenção individual?</strong>
              <span>Agende treinos exclusivos de Personal Fight adaptados à sua rotina.</span>
            </div>
          </div>
          <a
            href="https://wa.me/5519996748346?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20hor%C3%A1rio%20para%20aula%20com%20personal."
            target="_blank"
            rel="noopener noreferrer"
            className="schedule-personal-banner__btn"
          >
            Consultar Personal
          </a>
        </div>
      </div>
    </section>
  );
};

export default Schedule;
