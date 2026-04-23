import React from 'react';
import "./rashifala.css";
import { useLanguage } from '../../components/common/useLanguage';

// ✅ Correct imports (ensure same names as files)
import aquarius from "../../assets/Images/zodiac/aquarius.png";
import aries from "../../assets/Images/zodiac/aries.png";
import cancer from "../../assets/Images/zodiac/cancer.png";
import capricorn from "../../assets/Images/zodiac/capricorn.png";
import gemini from "../../assets/Images/zodiac/gemini.png";
import leo from "../../assets/Images/zodiac/leo.png";
import libra from "../../assets/Images/zodiac/libra.png";
import pisces from "../../assets/Images/zodiac/pisces.png";
import sagittarius from "../../assets/Images/zodiac/sagittarius.png";
import scorpio from "../../assets/Images/zodiac/scorpio.png";
import taurus from "../../assets/Images/zodiac/taurus.png";
import virgo from "../../assets/Images/zodiac/virgo.png";

// ✅ Mapping
const icons = {
  aries,
  taurus,
  gemini,
  cancer,
  leo,
  virgo,
  libra,
  scorpio,
  sagittarius,
  capricorn,
  aquarius,
  pisces
};

const Rashifala = () => {
  const { t } = useLanguage();

  return (
    <section className="zodiac">
      <h2 className="zodiac-title">{t.zodiac.title}</h2>
      <p className="zodiac-subtitle">{t.zodiac.subtitle}</p>

      <div className="zodiac-grid">
        {t.zodiac.signs.map((sign) => (
          <div key={sign.key} className="zodiac-card">

            {/* ✅ IMAGE FIX */}
            <div className="zodiac-icon">
              <img
                src={icons[sign.key]}
                alt={sign.name}
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            </div>

            <h4>{sign.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Rashifala;