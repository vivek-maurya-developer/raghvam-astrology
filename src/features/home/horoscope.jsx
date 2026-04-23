import { useEffect, useMemo, useState } from "react";
import Header from "../../components/layout/header";
import Navbar from "../../components/layout/navbar";
import { useLanguage } from "../../components/common/useLanguage";
import aries from "../../assets/Images/zodiac/aries.png";
import taurus from "../../assets/Images/zodiac/taurus.png";
import gemini from "../../assets/Images/zodiac/gemini.png";
import cancer from "../../assets/Images/zodiac/cancer.png";
import leo from "../../assets/Images/zodiac/leo.png";
import virgo from "../../assets/Images/zodiac/virgo.png";
import libra from "../../assets/Images/zodiac/libra.png";
import scorpio from "../../assets/Images/zodiac/scorpio.png";
import sagittarius from "../../assets/Images/zodiac/sagittarius.png";
import capricorn from "../../assets/Images/zodiac/capricorn.png";
import aquarius from "../../assets/Images/zodiac/aquarius.png";
import pisces from "../../assets/Images/zodiac/pisces.png";
import "./horoscope.css";

const zodiacIcons = {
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

function Horoscope() {
  const { t } = useLanguage();
  const ui = t.horoscope;
  const signs = ui?.signs || [];

  const [selectedSign, setSelectedSign] = useState(signs[0]?.key || "leo");

  useEffect(() => {
    if (!signs.some((sign) => sign.key === selectedSign)) {
      setSelectedSign(signs[0]?.key || "leo");
    }
  }, [selectedSign, signs]);

  const currentData =
    signs.find((sign) => sign.key === selectedSign) || signs[0] || null;

  const currentIcon = currentData ? zodiacIcons[currentData.key] : null;

  const signLabels = useMemo(
    () => signs.map((sign) => ({ key: sign.key, name: sign.name })),
    [signs]
  );

  if (!currentData) {
    return null;
  }

  return (
    <>
      <Header />
      <Navbar />

      <section className={`horoscope-page sign-${selectedSign}`}>
        <div className="horoscope-shell">
          <div className="horoscope-intro">
            <p className="horoscope-breadcrumb">
              {ui.breadcrumb}
            </p>
            <h1>{ui.title}</h1>
            <p>{ui.subtitle}</p>
          </div>

          <div className="sign-selector">
            <label htmlFor="sign-select">{ui.selectSign}</label>
            <select
              id="sign-select"
              value={selectedSign}
              onChange={(e) => setSelectedSign(e.target.value)}
            >
              {signLabels.map((sign) => (
                <option key={sign.key} value={sign.key}>
                  {sign.name}
                </option>
              ))}
            </select>
          </div>

          <div className="horoscope-grid">
            <div className="horoscope-card main-card">
              <div className="sign-header">
                <img src={currentIcon} alt={currentData.name} className="sign-icon" />
                <div className="sign-info">
                  <h2>{currentData.name}</h2>
                  <p className="dates">{currentData.dates}</p>
                </div>
              </div>

              <div className="prediction-block">
                <h3>{ui.prediction}</h3>
                <p>{currentData.prediction}</p>
              </div>
            </div>

            <div className="horoscope-card details-card">
              <div className="detail-section">
                <h4>{ui.element}</h4>
                <p className="detail-value">{currentData.element}</p>
              </div>

              <div className="detail-section">
                <h4>{ui.lucky}</h4>
                <div className="lucky-grid">
                  <div>
                    <span>{ui.luckyFields.number}</span>
                    <p>{currentData.lucky.number}</p>
                  </div>
                  <div>
                    <span>{ui.luckyFields.color}</span>
                    <p>{currentData.lucky.color}</p>
                  </div>
                  <div>
                    <span>{ui.luckyFields.day}</span>
                    <p>{currentData.lucky.day}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="horoscope-card traits-card">
              <h4>{ui.traits}</h4>
              <div className="trait-grid">
                {currentData.traits.map((trait) => (
                  <span key={trait} className="trait-tag">
                    {trait}
                  </span>
                ))}
              </div>

              <h4 style={{ marginTop: "14px" }}>{ui.compatible}</h4>
              <div className="trait-grid">
                {currentData.compatible.map((sign) => (
                  <span key={sign} className="compat-tag">
                    {sign}
                  </span>
                ))}
              </div>
            </div>

            <div className="horoscope-card health-card">
              <h4>{ui.health}</h4>
              <p>{currentData.health}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Horoscope;
