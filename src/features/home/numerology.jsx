import { useMemo, useState } from "react";
import Header from "../../components/layout/header";
import Navbar from "../../components/layout/navbar";
import { useLanguage } from "../../components/common/useLanguage";
import "./numerology.css";

const numerologyTypes = [
  {
    id: "lifePath",
    en: "Life Path Number",
    hi: "लाइफ पाथ नंबर",
    detailEn: "Shows your core direction and purpose in life.",
    detailHi: "जीवन की मूल दिशा और उद्देश्य बताता है।"
  },
  {
    id: "destiny",
    en: "Destiny Number",
    hi: "डेस्टिनी नंबर",
    detailEn: "Represents your talents and expression in the world.",
    detailHi: "दुनिया में आपकी प्रतिभा और अभिव्यक्ति दर्शाता है।"
  },
  {
    id: "soul",
    en: "Soul Urge Number",
    hi: "सोल अर्ज नंबर",
    detailEn: "Reveals inner desires and emotional motivations.",
    detailHi: "आंतरिक इच्छाएं और भावनात्मक प्रेरणा प्रकट करता है।"
  },
  {
    id: "personality",
    en: "Personality Number",
    hi: "पर्सनैलिटी नंबर",
    detailEn: "Describes how others see and perceive you.",
    detailHi: "लोग आपको कैसे देखते और समझते हैं, यह बताता है।"
  }
];

function Numerology() {
  const { language } = useLanguage();
  const [selected, setSelected] = useState(numerologyTypes[0].id);
  const active = numerologyTypes.find((item) => item.id === selected) || numerologyTypes[0];

  const text = useMemo(
    () => ({
      title: language === "hi" ? "न्यूमरोलॉजी गाइड" : "Numerology Guide",
      subtitle:
        language === "hi"
          ? "न्यूमरोलॉजी प्रकार चुनें और उसका अर्थ समझें"
          : "Choose a numerology type and understand its meaning",
      select: language === "hi" ? "प्रकार चुनें" : "Select Type"
    }),
    [language]
  );

  return (
    <>
      <Header />
      <Navbar />

      <section className="num-page">
        <div className="num-shell">
          <p className="num-path">{language === "hi" ? "न्यूमरोलॉजी" : "Numerology"}</p>
          <h1>{text.title}</h1>
          <p>{text.subtitle}</p>

          <div className="num-grid">
            <div className="num-box">
              <label htmlFor="numSelect">{text.select}</label>
              <select id="numSelect" value={selected} onChange={(e) => setSelected(e.target.value)}>
                {numerologyTypes.map((item) => (
                  <option key={item.id} value={item.id}>
                    {language === "hi" ? item.hi : item.en}
                  </option>
                ))}
              </select>
              <h3>{language === "hi" ? active.hi : active.en}</h3>
              <p>{language === "hi" ? active.detailHi : active.detailEn}</p>
            </div>

            <div className="num-list">
              {numerologyTypes.map((item) => (
                <button key={item.id} className={item.id === selected ? "active" : ""} onClick={() => setSelected(item.id)}>
                  {language === "hi" ? item.hi : item.en}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Numerology;
