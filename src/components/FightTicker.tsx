const TICKER_ITEMS = [
  'BOXE',
  'MUAY THAI',
  'JIU-JITSU',
  'DEFESA PESSOAL',
  'DISCIPLINA & RESPEITO',
  'PETRI ESCOLA DE LUTAS',
  'EST. 2021 • PIRACICABA - SP',
];

const TickerTrack = () => (
  <div className="fight-ticker__group" aria-hidden="true">
    {TICKER_ITEMS.map((item, idx) => (
      <span key={idx} className="fight-ticker__item">
        <span>{item}</span>
        <span className="fight-ticker__slash" aria-hidden="true">///</span>
      </span>
    ))}
  </div>
);

const FightTicker = () => {
  return (
    <div className="fight-ticker" role="region" aria-label="Modalidades Petri Escola de Lutas">
      <div className="fight-ticker__track">
        <TickerTrack />
        <TickerTrack />
      </div>
    </div>
  );
};

export default FightTicker;
