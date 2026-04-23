import AstroCard from "../../components/astroCard";
import { useLanguage } from "../../components/common/useLanguage";
import "./astroHome.css";

function AstroHome() {
  const { t } = useLanguage();

  return (
    <>
      <h2>{t.services}</h2>

      <div className="card-grid">
        {t.cards.map((card, index) => (
          <AstroCard
            key={index}
            title={card.title}
            description={card.desc}
          />
        ))}
      </div>
    </>
  );
}

export default AstroHome;

