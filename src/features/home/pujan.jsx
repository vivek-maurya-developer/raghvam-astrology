import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "../../components/layout/header";
import Navbar from "../../components/layout/navbar";
import { useLanguage } from "../../components/common/useLanguage";
import "./pujan.css";

const pujanList = [
  {
    id: "ganesh",
    en: "Ganesh Pujan",
    hi: "गणेश पूजन",
    benefitEn: "Removes obstacles and supports new beginnings.",
    benefitHi: "विघ्न दूर करता है और नई शुरुआत को सफल बनाता है।",
    stepsEn: ["Sankalp", "Ganesh mantra", "Modak offering"],
    stepsHi: ["संकल्प", "गणेश मंत्र", "मोदक अर्पण"],
    bestDayEn: "Wednesday",
    bestDayHi: "बुधवार"
  },
  {
    id: "lakshmi",
    en: "Mahalakshmi Pujan",
    hi: "महालक्ष्मी पूजन",
    benefitEn: "Invites prosperity and financial stability.",
    benefitHi: "समृद्धि और आर्थिक स्थिरता को आकर्षित करता है।",
    stepsEn: ["Deepa lighting", "Shree Sukta path", "Kheer naivedyam"],
    stepsHi: ["दीप प्रज्वलन", "श्री सूक्त पाठ", "खीर नैवेद्य"],
    bestDayEn: "Friday",
    bestDayHi: "शुक्रवार"
  },
  {
    id: "hanuman",
    en: "Hanuman Pujan",
    hi: "हनुमान पूजन",
    benefitEn: "Builds courage and protects from negative influences.",
    benefitHi: "साहस बढ़ाता है और नकारात्मक प्रभाव से रक्षा करता है।",
    stepsEn: ["Hanuman Chalisa", "Sindoor offering", "Aarti"],
    stepsHi: ["हनुमान चालीसा", "सिंदूर अर्पण", "आरती"],
    bestDayEn: "Tuesday",
    bestDayHi: "मंगलवार"
  },
  {
    id: "shiv",
    en: "Maha Shiv Pujan",
    hi: "महा शिव पूजन",
    benefitEn: "Brings inner peace and spiritual clarity.",
    benefitHi: "आंतरिक शांति और आध्यात्मिक स्पष्टता प्रदान करता है।",
    stepsEn: ["Abhishek", "Maha Mrityunjaya japa", "Bilva patra offering"],
    stepsHi: ["अभिषेक", "महामृत्युंजय जप", "बिल्व पत्र अर्पण"],
    bestDayEn: "Monday",
    bestDayHi: "सोमवार"
  }
];

function Pujan() {
  const { language } = useLanguage();
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get("type");
  const validInitial = pujanList.some((item) => item.id === initialType) ? initialType : pujanList[0].id;
  const [selected, setSelected] = useState(validInitial);

  const active = pujanList.find((item) => item.id === selected) || pujanList[0];

  const text = useMemo(
    () => ({
      title: language === "hi" ? "पूजन सेवा" : "Pujan Service",
      subtitle:
        language === "hi"
          ? "अपनी आवश्यकता के अनुसार पूजन चुनें और उसकी पूरी जानकारी देखें"
          : "Choose a pujan as per your need and view complete guidance",
      select: language === "hi" ? "पूजन चुनें" : "Select Pujan",
      benefit: language === "hi" ? "मुख्य लाभ" : "Key Benefit",
      steps: language === "hi" ? "पूजन क्रम" : "Pujan Steps",
      bestDay: language === "hi" ? "उत्तम दिन" : "Best Day",
      listTitle: language === "hi" ? "लोकप्रिय पूजन सूची" : "Popular Pujan List"
    }),
    [language]
  );

  return (
    <>
      <Header />
      <Navbar />

      <section className="pujan-page">
        <div className="pujan-shell">
          <div className="pujan-hero">
            <p className="pujan-path">{language === "hi" ? "पूजन" : "Pujan"}</p>
            <h1>{text.title}</h1>
            <p>{text.subtitle}</p>
          </div>

          <div className="pujan-grid">
            <div className="pujan-panel">
              <label htmlFor="pujanSelect">{text.select}</label>
              <select id="pujanSelect" value={selected} onChange={(e) => setSelected(e.target.value)}>
                {pujanList.map((item) => (
                  <option key={item.id} value={item.id}>
                    {language === "hi" ? item.hi : item.en}
                  </option>
                ))}
              </select>

              <div className="pujan-detail">
                <h3>{language === "hi" ? active.hi : active.en}</h3>
                <p>
                  <strong>{text.benefit}: </strong>
                  {language === "hi" ? active.benefitHi : active.benefitEn}
                </p>
                <p>
                  <strong>{text.bestDay}: </strong>
                  {language === "hi" ? active.bestDayHi : active.bestDayEn}
                </p>
                <h4>{text.steps}</h4>
                <ul>
                  {(language === "hi" ? active.stepsHi : active.stepsEn).map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pujan-list-card">
              <h3>{text.listTitle}</h3>
              <div className="pujan-list">
                {pujanList.map((item) => (
                  <button key={item.id} className={selected === item.id ? "active" : ""} onClick={() => setSelected(item.id)}>
                    {language === "hi" ? item.hi : item.en}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Pujan;
