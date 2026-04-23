import { useMemo, useState } from "react";
import Header from "../../components/layout/header";
import Navbar from "../../components/layout/navbar";
import { useLanguage } from "../../components/common/useLanguage";
import "./meditation.css";

const meditationList = [
  {
    id: "mindfulness",
    en: "Mindfulness Meditation",
    hi: "माइंडफुलनेस मेडिटेशन",
    detailsEn: "Observe breath and thoughts without judgement.",
    detailsHi: "श्वास और विचारों को बिना निर्णय के देखें।"
  },
  {
    id: "mantra",
    en: "Mantra Meditation",
    hi: "मंत्र मेडिटेशन",
    detailsEn: "Repeating a mantra builds deep mental focus.",
    detailsHi: "मंत्र जप से गहरी मानसिक एकाग्रता बनती है।"
  },
  {
    id: "trataka",
    en: "Trataka",
    hi: "त्राटक",
    detailsEn: "Steady gazing practice improves concentration.",
    detailsHi: "स्थिर दृष्टि अभ्यास एकाग्रता बढ़ाता है।"
  },
  {
    id: "loving",
    en: "Loving Kindness",
    hi: "मैत्री ध्यान",
    detailsEn: "Cultivates compassion and emotional healing.",
    detailsHi: "करुणा और भावनात्मक उपचार को बढ़ाता है।"
  }
];

function Meditation() {
  const { language } = useLanguage();
  const [selected, setSelected] = useState(meditationList[0].id);
  const active = meditationList.find((item) => item.id === selected) || meditationList[0];

  const text = useMemo(
    () => ({
      title: language === "hi" ? "मेडिटेशन गाइड" : "Meditation Guide",
      subtitle:
        language === "hi"
          ? "मेडिटेशन सूची में से तकनीक चुनें और उसका प्रभाव जानें"
          : "Choose a meditation technique and learn its impact",
      select: language === "hi" ? "मेडिटेशन चुनें" : "Select Meditation"
    }),
    [language]
  );

  return (
    <>
      <Header />
      <Navbar />

      <section className="med-page">
        <div className="med-shell">
          <p className="med-path">{language === "hi" ? "मेडिटेशन" : "Meditation"}</p>
          <h1>{text.title}</h1>
          <p>{text.subtitle}</p>

          <div className="med-grid">
            <div className="med-box">
              <label htmlFor="medSelect">{text.select}</label>
              <select id="medSelect" value={selected} onChange={(e) => setSelected(e.target.value)}>
                {meditationList.map((item) => (
                  <option key={item.id} value={item.id}>
                    {language === "hi" ? item.hi : item.en}
                  </option>
                ))}
              </select>
              <h3>{language === "hi" ? active.hi : active.en}</h3>
              <p>{language === "hi" ? active.detailsHi : active.detailsEn}</p>
            </div>

            <div className="med-list">
              {meditationList.map((item) => (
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

export default Meditation;
