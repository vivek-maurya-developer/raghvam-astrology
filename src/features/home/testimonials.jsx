import { useState } from "react";
import "./testimonials.css";
import { useLanguage } from "../../components/common/useLanguage";

function Testimonials() {
  const { t } = useLanguage();
  const data = t.testimonials;
  const [index, setIndex] = useState(1);

  if (!data) return null;

  const prev = () =>
    setIndex((prev) => (prev === 0 ? data.list.length - 1 : prev - 1));

  const next = () =>
    setIndex((prev) => (prev + 1) % data.list.length);

  return (
    <section className="testimonials">
      <h2>{data.title}</h2>
      <p className="subtitle">{data.subtitle}</p>

      <div className="slider">
        <button className="arrow left" onClick={prev}>‹</button>

        <div className="cards">
          {data.list.map((item, i) => (
            <div
              key={item.id}
              className={`card ${i === index ? "active" : ""}`}
            >
              <div className="image-wrap">
                <img src={item.image} alt={item.name} />
                <span className="play">▶</span>
              </div>

              <h3>{item.name}</h3>
              <h4>{item.company}</h4>

              <p className="quote">“{item.quote1}”</p>
              {item.quote2 && <p className="quote">“{item.quote2}”</p>}
            </div>
          ))}
        </div>

        <button className="arrow right" onClick={next}>›</button>
      </div>
    </section>
  );
}

export default Testimonials;

