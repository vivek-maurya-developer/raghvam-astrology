import { useMemo, useState } from "react";
import Header from "../../components/layout/header";
import Navbar from "../../components/layout/navbar";
import { useLanguage } from "../../components/common/useLanguage";
import "./yoga.css";

const yogaList = [
  {
    id: "surya",
    en: "Surya Namaskar",
    hi: "सूर्य नमस्कार",
    benefitEn: "Improves flexibility and boosts daily energy.",
    benefitHi: "लचीलापन बढ़ाता है और दैनिक ऊर्जा बढ़ाता है।"
  },
  {
    id: "vajra",
    en: "Vajrasana",
    hi: "वज्रासन",
    benefitEn: "Supports digestion and calming focus.",
    benefitHi: "पाचन और शांत एकाग्रता में सहायक।"
  },
  {
    id: "bhujang",
    en: "Bhujangasana",
    hi: "भुजंगासन",
    benefitEn: "Strengthens spine and opens chest region.",
    benefitHi: "रीढ़ मजबूत करता है और छाती क्षेत्र खोलता है।"
  },
  {
    id: "vriksha",
    en: "Vrikshasana",
    hi: "वृक्षासन",
    benefitEn: "Improves balance and mind-body coordination.",
    benefitHi: "संतुलन और मन-शरीर समन्वय को बेहतर करता है।"
  }
];

function Yoga() {
  const { language } = useLanguage();
  const [selected, setSelected] = useState(yogaList[0].id);
  const active = yogaList.find((item) => item.id === selected) || yogaList[0];

  const text = useMemo(
    () => ({
      title: language === "hi" ? "योग गाइड" : "Yoga Guide",
      subtitle:
        language === "hi"
          ? "योग सूची में से चुनें और उसका लाभ जानें"
          : "Choose a yoga practice and explore its benefits",
      select: language === "hi" ? "योग चुनें" : "Select Yoga"
    }),
    [language]
  );

  return (
    <>
      <Header />
      <Navbar />

      <section className="yoga-page">
        <div className="yoga-shell">
          <p className="yoga-path">{language === "hi" ? "योग" : "Yoga"}</p>
          <h1>{text.title}</h1>
          <p>{text.subtitle}</p>

          <div className="yoga-grid">
            <div className="yoga-box">
              <label htmlFor="yogaSelect">{text.select}</label>
              <select id="yogaSelect" value={selected} onChange={(e) => setSelected(e.target.value)}>
                {yogaList.map((item) => (
                  <option key={item.id} value={item.id}>
                    {language === "hi" ? item.hi : item.en}
                  </option>
                ))}
              </select>

              <h3>{language === "hi" ? active.hi : active.en}</h3>
              <p>{language === "hi" ? active.benefitHi : active.benefitEn}</p>
            </div>

            <div className="yoga-list">
              {yogaList.map((item) => (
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

export default Yoga;
