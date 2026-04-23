import { useMemo, useState } from "react";
import Header from "../../components/layout/header";
import Navbar from "../../components/layout/navbar";
import { useLanguage } from "../../components/common/useLanguage";
import "./katha.css";

const kathaList = [
  {
    id: "satyanarayan",
    en: "Satyanarayan Katha",
    hi: "सत्यनारायण कथा",
    infoEn: "Performed for family prosperity, peace and gratitude.",
    infoHi: "परिवार में समृद्धि, शांति और कृतज्ञता के लिए की जाती है।"
  },
  {
    id: "shiv",
    en: "Shiv Mahapuran Katha",
    hi: "शिव महापुराण कथा",
    infoEn: "Supports spiritual discipline and devotional strength.",
    infoHi: "आध्यात्मिक अनुशासन और भक्ति शक्ति को बढ़ाती है।"
  },
  {
    id: "devi",
    en: "Durga Saptashati Katha",
    hi: "दुर्गा सप्तशती कथा",
    infoEn: "Read for protection, courage and positive transformation.",
    infoHi: "रक्षा, साहस और सकारात्मक परिवर्तन के लिए पढ़ी जाती है।"
  },
  {
    id: "ram",
    en: "Ram Katha",
    hi: "राम कथा",
    infoEn: "Teaches values, dharma and balanced living.",
    infoHi: "मूल्य, धर्म और संतुलित जीवन का मार्ग सिखाती है।"
  }
];

function Katha() {
  const { language } = useLanguage();
  const [selected, setSelected] = useState(kathaList[0].id);
  const current = kathaList.find((item) => item.id === selected) || kathaList[0];

  const text = useMemo(
    () => ({
      title: language === "hi" ? "कथा" : "Katha",
      subtitle:
        language === "hi"
          ? "कथा सूची में से चुनें और उसका उद्देश्य जानें"
          : "Choose from the katha list and learn its purpose",
      select: language === "hi" ? "कथा चुनें" : "Select Katha"
    }),
    [language]
  );

  return (
    <>
      <Header />
      <Navbar />

      <section className="katha-page">
        <div className="katha-shell">
          <p className="katha-path">{language === "hi" ? "कथा" : "Katha"}</p>
          <h1>{text.title}</h1>
          <p>{text.subtitle}</p>

          <div className="katha-grid">
            <div className="katha-box">
              <label htmlFor="kathaSelect">{text.select}</label>
              <select id="kathaSelect" value={selected} onChange={(e) => setSelected(e.target.value)}>
                {kathaList.map((item) => (
                  <option key={item.id} value={item.id}>
                    {language === "hi" ? item.hi : item.en}
                  </option>
                ))}
              </select>
              <h3>{language === "hi" ? current.hi : current.en}</h3>
              <p>{language === "hi" ? current.infoHi : current.infoEn}</p>
            </div>

            <div className="katha-list">
              {kathaList.map((item) => (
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

export default Katha;
