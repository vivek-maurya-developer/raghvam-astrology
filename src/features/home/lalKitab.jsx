import { useMemo, useState } from "react";
import Header from "../../components/layout/header";
import Navbar from "../../components/layout/navbar";
import { useLanguage } from "../../components/common/useLanguage";
import "./lalKitab.css";

const sections = [
  {
    id: "intro",
    en: "What is Lal Kitab",
    hi: "लाल किताब क्या है",
    bodyEn: "Lal Kitab is a practical branch of astrology known for easy remedies based on houses and karmic patterns.",
    bodyHi: "लाल किताब ज्योतिष की व्यावहारिक शाखा है, जो भाव और कर्म पैटर्न के आधार पर सरल उपाय देती है।"
  },
  {
    id: "remedies",
    en: "Popular Remedies",
    hi: "लोकप्रिय उपाय",
    bodyEn: "Examples include feeding animals, donating grains, and simple daily discipline practices.",
    bodyHi: "उदाहरण: पशु-पक्षियों को भोजन, अन्न दान, और सरल दैनिक अनुशासन।"
  },
  {
    id: "ethics",
    en: "Right Use",
    hi: "सही उपयोग",
    bodyEn: "Use remedies with consistency, faith and ethical intent; avoid fear-driven decisions.",
    bodyHi: "उपाय निरंतरता, विश्वास और नैतिक भाव से करें; डर आधारित निर्णय न लें।"
  }
];

function LalKitab() {
  const { language } = useLanguage();
  const [active, setActive] = useState("intro");
  const current = sections.find((item) => item.id === active) || sections[0];

  const text = useMemo(
    () => ({
      title: language === "hi" ? "लाल किताब" : "Lal Kitab",
      subtitle:
        language === "hi"
          ? "लाल किताब के सिद्धांत और व्यावहारिक उपाय"
          : "Core ideas and practical remedies from Lal Kitab"
    }),
    [language]
  );

  return (
    <>
      <Header />
      <Navbar />

      <section className="lal-page">
        <div className="lal-shell">
          <p className="lal-path">{language === "hi" ? "लाल किताब" : "Lal Kitab"}</p>
          <h1>{text.title}</h1>
          <p>{text.subtitle}</p>

          <div className="lal-layout">
            <div className="lal-tabs">
              {sections.map((item) => (
                <button key={item.id} className={item.id === active ? "active" : ""} onClick={() => setActive(item.id)}>
                  {language === "hi" ? item.hi : item.en}
                </button>
              ))}
            </div>

            <div className="lal-content">
              <h3>{language === "hi" ? current.hi : current.en}</h3>
              <p>{language === "hi" ? current.bodyHi : current.bodyEn}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default LalKitab;
