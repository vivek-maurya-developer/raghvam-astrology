import "./paramarsh.css";
import { useLanguage } from "../../components/common/useLanguage";

function Paramarsh() {
  const { t } = useLanguage();
  const data = t.paramarsh;

  if (!data) return null; // safety

  return (
    <section className="paramarsh-section">
      {/* HEADER */}
      <div className="paramarsh-header">
        <h2>{data.title}</h2>
        <span className="view-all">{data.viewAll} →</span>
      </div>

      {/* CARDS */}
      <div className="paramarsh-grid">
        {data.cards.map((item) => (
          <div className="paramarsh-card" key={item.key}>
            <img src={item.img} alt={item.title} />
            <h3>{item.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Paramarsh;

