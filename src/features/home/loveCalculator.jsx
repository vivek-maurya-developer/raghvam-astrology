import { useMemo, useState } from "react";
import Header from "../../components/layout/header";
import Navbar from "../../components/layout/navbar";
import { useLanguage } from "../../components/common/useLanguage";
import "./loveCalculator.css";

const monthOptions = [
  { value: "01", en: "January", hi: "जनवरी" },
  { value: "02", en: "February", hi: "फरवरी" },
  { value: "03", en: "March", hi: "मार्च" },
  { value: "04", en: "April", hi: "अप्रैल" },
  { value: "05", en: "May", hi: "मई" },
  { value: "06", en: "June", hi: "जून" },
  { value: "07", en: "July", hi: "जुलाई" },
  { value: "08", en: "August", hi: "अगस्त" },
  { value: "09", en: "September", hi: "सितंबर" },
  { value: "10", en: "October", hi: "अक्टूबर" },
  { value: "11", en: "November", hi: "नवंबर" },
  { value: "12", en: "December", hi: "दिसंबर" }
];

const getBandConfig = (score, language) => {
  if (score < 35) {
    return {
      tone: "slow",
      label: language === "hi" ? "धीमी शुरुआत" : "Slow Start",
      subtitle:
        language === "hi"
          ? "धीरे-धीरे समझ बढ़ेगी, patience सबसे जरूरी है।"
          : "You can build this bond with consistency and patience.",
      tips:
        language === "hi"
          ? [
              "हर हफ्ते एक honest conversation करें",
              "Expectations clear रखें",
              "छोटी बातों पर जल्दी react न करें"
            ]
          : [
              "Do one honest check-in every week",
              "Set clear expectations early",
              "Pause before reacting to small conflicts"
            ]
    };
  }

  if (score < 70) {
    return {
      tone: "warm",
      label: language === "hi" ? "अच्छा कनेक्शन" : "Good Connection",
      subtitle:
        language === "hi"
          ? "आप दोनों में balance है, bas communication aur strong बनाइए।"
          : "You both have balance, now deepen your communication.",
      tips:
        language === "hi"
          ? [
              "Monthly goal date plan करें",
              "Disagreement rules पहले से तय करें",
              "एक-दूसरे की strengths celebrate करें"
            ]
          : [
              "Plan one monthly goal-date",
              "Define fair rules for disagreements",
              "Celebrate each other's strengths"
            ]
    };
  }

  return {
    tone: "spark",
    label: language === "hi" ? "मज़बूत मैच" : "Strong Match",
    subtitle:
      language === "hi"
        ? "Natural chemistry strong है, long-term vision पर focus रखें।"
        : "Natural chemistry is high, align your long-term vision.",
    tips:
      language === "hi"
        ? [
            "Future plans par quarterly बात करें",
            "Financial transparency maintain करें",
            "Growth mindset ke saath support करें"
          ]
        : [
            "Discuss future plans every quarter",
            "Maintain financial transparency",
            "Support each other with a growth mindset"
          ]
  };
};

const normalizeName = (value) => value.trim().toLowerCase().replace(/\s+/g, "");

const calculateCompatibility = (nameA, nameB, monthA, monthB) => {
  const first = normalizeName(nameA);
  const second = normalizeName(nameB);
  const combo = `${first}:${second}:${monthA}:${monthB}`;

  let hash = 0;
  for (let i = 0; i < combo.length; i += 1) {
    hash = (hash * 31 + combo.charCodeAt(i)) % 101;
  }

  const pairBoost = Math.abs(parseInt(monthA, 10) - parseInt(monthB, 10));
  const adjusted = Math.min(100, Math.max(1, hash + (12 - pairBoost)));

  return adjusted;
};

function LoveCalculator() {
  const { language } = useLanguage();
  const [partnerOne, setPartnerOne] = useState("");
  const [partnerTwo, setPartnerTwo] = useState("");
  const [monthOne, setMonthOne] = useState("01");
  const [monthTwo, setMonthTwo] = useState("01");
  const [score, setScore] = useState(null);

  const ui = useMemo(
    () => ({
      title: language === "hi" ? "लव कैलकुलेटर" : "Love Calculator",
      subtitle:
        language === "hi"
          ? "नाम और जन्म महीना डालकर अपना compatibility score देखें"
          : "Check your compatibility score using names and birth months",
      yourName: language === "hi" ? "आपका नाम" : "Your Name",
      partnerName: language === "hi" ? "Partner का नाम" : "Partner Name",
      yourMonth: language === "hi" ? "आपका जन्म महीना" : "Your Birth Month",
      partnerMonth:
        language === "hi" ? "Partner का जन्म महीना" : "Partner Birth Month",
      cta: language === "hi" ? "कैलकुलेट करें" : "Calculate",
      reset: language === "hi" ? "रीसेट" : "Reset",
      placeholderOne: language === "hi" ? "जैसे: Raghav" : "e.g. Raghav",
      placeholderTwo: language === "hi" ? "जैसे: Siya" : "e.g. Siya",
      emptyError:
        language === "hi"
          ? "कृपया दोनों नाम भरें"
          : "Please enter both names"
    }),
    [language]
  );

  const currentBand = score === null ? null : getBandConfig(score, language);

  const handleCalculate = (event) => {
    event.preventDefault();

    if (!partnerOne.trim() || !partnerTwo.trim()) {
      return;
    }

    const result = calculateCompatibility(partnerOne, partnerTwo, monthOne, monthTwo);
    setScore(result);
  };

  const handleReset = () => {
    setPartnerOne("");
    setPartnerTwo("");
    setMonthOne("01");
    setMonthTwo("01");
    setScore(null);
  };

  return (
    <>
      <Header />
      <Navbar />

      <section className={`love-page ${currentBand ? currentBand.tone : ""}`}>
        <div className="love-shell">
          <div className="love-intro">
            <p className="love-badge">
              {language === "hi" ? "पंचांग > लव कैलकुलेटर" : "Panchang > Love Calculator"}
            </p>
            <h1>{ui.title}</h1>
            <p>{ui.subtitle}</p>
          </div>

          <div className="love-grid">
            <form className="love-form" onSubmit={handleCalculate}>
              <label htmlFor="partnerOne">{ui.yourName}</label>
              <input
                id="partnerOne"
                value={partnerOne}
                onChange={(event) => setPartnerOne(event.target.value)}
                placeholder={ui.placeholderOne}
              />

              <label htmlFor="monthOne">{ui.yourMonth}</label>
              <select
                id="monthOne"
                value={monthOne}
                onChange={(event) => setMonthOne(event.target.value)}
              >
                {monthOptions.map((month) => (
                  <option key={month.value} value={month.value}>
                    {language === "hi" ? month.hi : month.en}
                  </option>
                ))}
              </select>

              <label htmlFor="partnerTwo">{ui.partnerName}</label>
              <input
                id="partnerTwo"
                value={partnerTwo}
                onChange={(event) => setPartnerTwo(event.target.value)}
                placeholder={ui.placeholderTwo}
              />

              <label htmlFor="monthTwo">{ui.partnerMonth}</label>
              <select
                id="monthTwo"
                value={monthTwo}
                onChange={(event) => setMonthTwo(event.target.value)}
              >
                {monthOptions.map((month) => (
                  <option key={month.value} value={month.value}>
                    {language === "hi" ? month.hi : month.en}
                  </option>
                ))}
              </select>

              <div className="love-actions">
                <button type="submit">{ui.cta}</button>
                <button type="button" className="ghost" onClick={handleReset}>
                  {ui.reset}
                </button>
              </div>

              {!partnerOne.trim() || !partnerTwo.trim() ? (
                <p className="love-hint">{ui.emptyError}</p>
              ) : null}
            </form>

            <div className="love-result-card">
              {score === null ? (
                <div className="love-empty-state">
                  <h3>{language === "hi" ? "Result यहां दिखेगा" : "Result appears here"}</h3>
                  <p>
                    {language === "hi"
                      ? "नाम भरें और Calculate दबाएं।"
                      : "Fill names and click Calculate."}
                  </p>
                </div>
              ) : (
                <>
                  <div className="score-wrap">
                    <span>{language === "hi" ? "कम्पैटिबिलिटी स्कोर" : "Compatibility Score"}</span>
                    <strong>{score}%</strong>
                    <div className="score-bar">
                      <div className="score-fill" style={{ width: `${score}%` }} />
                    </div>
                  </div>

                  <div className="dynamic-info">
                    <h3>{currentBand.label}</h3>
                    <p>{currentBand.subtitle}</p>
                    <ul>
                      {currentBand.tips.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default LoveCalculator;
