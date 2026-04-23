import "./astrologers.css";
import { useLanguage } from "../../components/common/useLanguage";
import { useState } from "react";

// ✅ correct path + extension (.jpeg)
import img1 from "../../assets/Images/astrologers/One.jpeg";
import img2 from "../../assets/Images/astrologers/Two.jpeg";
import img3 from "../../assets/Images/astrologers/Three.jpeg";
import img4 from "../../assets/Images/astrologers/Four.jpeg";
import img5 from "../../assets/Images/astrologers/Five.jpeg";

const defaultImages = [img1, img2, img3, img4, img5];

function Astrologers() {
  const { t } = useLanguage();
  const astrologers = t.astrologers.list;

  const [start, setStart] = useState(0);
  const visibleCount = 4;

  const prev = () => {
    setStart((prev) => Math.max(prev - 1, 0));
  };

  const next = () => {
    setStart((prev) =>
      prev + visibleCount < astrologers.length ? prev + 1 : prev
    );
  };

  return (
    <section className="astrologers-section">
      <h2 className="astrologers-title">{t.astrologers.title}</h2>
      <p className="astrologers-subtitle">{t.astrologers.subtitle}</p>

      <div className="astrologers-carousel">
        <button className="nav-btn left" onClick={prev}>❮</button>

        <div className="astrologers-track">
          {astrologers
            .slice(start, start + visibleCount)
            .map((item, index) => (
              <div className="astrologer-card" key={item.id}>
                <div className="image-wrapper">
                  <img
                    src={defaultImages[index % defaultImages.length]}
                    alt={item.name}
                    className="astro-img"
                  />
                </div>
                <h4>{item.name}</h4>
                <p>{item.skill}</p>
              </div>
            ))}
        </div>

        <button className="nav-btn right" onClick={next}>❯</button>
      </div>
    </section>
  );
}

export default Astrologers;