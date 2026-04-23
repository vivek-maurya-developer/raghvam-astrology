import { useState } from "react";
import Header from "../../components/layout/header";
import Navbar from "../../components/layout/navbar";
import { useLanguage } from "../../components/common/useLanguage";
import "./marriageCalculator.css";


const yearOptions = Array.from({ length: 26 }, (_, i) => ({
  value: String(i + 1),
  label: `${i + 1}`,
}));

const priorityMarks = [
  { value: 1, en: "Low", hi: "कम" },
  { value: 2, en: "Medium", hi: "मध्यम" },
  { value: 3, en: "High", hi: "उच्च" },
];

// ✅ SAFE normalize
const normalize = (text) =>
  (text || "").trim().toLowerCase().replace(/\s+/g, "");

// ✅ Score logic
const calculateMarriageScore = ({
  personA,
  personB,
  yearsKnown,
  commLevel,
  valueLevel,
}) => {
  const pairText = `${normalize(personA)}:${normalize(personB)}`;

  let hash = 0;
  for (let i = 0; i < pairText.length; i++) {
    hash = (hash * 37 + pairText.charCodeAt(i)) % 101;
  }

  const score = Math.min(
    100,
    Math.round(
      hash * 0.45 +
        Number(yearsKnown) * 1.4 +
        Number(commLevel) * 12 +
        Number(valueLevel) * 10
    )
  );

  return score;
};

function MarriageCalculator() {
  const { language } = useLanguage();

  const [personA, setPersonA] = useState("");
  const [personB, setPersonB] = useState("");
  const [yearsKnown, setYearsKnown] = useState("1");
  const [commLevel, setCommLevel] = useState(2);
  const [valueLevel, setValueLevel] = useState(2);
  const [score, setScore] = useState(null);

  // ✅ Simple text (no duplication)
  const text = {
    title: language === "hi" ? "मैरिज कैलकुलेटर" : "Marriage Calculator",
    subtitle:
      language === "hi"
        ? "नाम और संबंध के आधार पर compatibility देखें"
        : "Check compatibility based on names & relationship",
    calculate: language === "hi" ? "स्कोर निकालें" : "Get Score",
    reset: language === "hi" ? "रीसेट" : "Reset",
    result: language === "hi" ? "मैरिज कम्पैटिबिलिटी" : "Marriage Compatibility",
  };

  const getPriorityLabel = (val) => {
    const item = priorityMarks.find((i) => i.value === Number(val));
    return language === "hi" ? item.hi : item.en;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!personA || !personB) return;

    const result = calculateMarriageScore({
      personA,
      personB,
      yearsKnown,
      commLevel,
      valueLevel,
    });

    setScore(result);
  };

  const onReset = () => {
    setPersonA("");
    setPersonB("");
    setYearsKnown("1");
    setCommLevel(2);
    setValueLevel(2);
    setScore(null);
  };

  return (
    <>
      <Header />
      <Navbar />

      <section className="marriage-page">
        <div className="marriage-shell">

          <div className="marriage-intro">
            <h1>{text.title}</h1>
            <p>{text.subtitle}</p>
          </div>

          <div className="marriage-grid">

            {/* FORM */}
            <form className="marriage-form" onSubmit={onSubmit}>

              <input
                value={personA}
                onChange={(e) => setPersonA(e.target.value)}
                placeholder="First Name"
              />

              <input
                value={personB}
                onChange={(e) => setPersonB(e.target.value)}
                placeholder="Second Name"
              />

              <select
                value={yearsKnown}
                onChange={(e) => setYearsKnown(e.target.value)}
              >
                {yearOptions.map((y) => (
                  <option key={y.value} value={y.value}>
                    {y.label}
                  </option>
                ))}
              </select>

              {/* RANGE */}
              <label>
                Communication: <b>{getPriorityLabel(commLevel)}</b>
              </label>
              <input
                type="range"
                min="1"
                max="3"
                value={commLevel}
                onChange={(e) => setCommLevel(Number(e.target.value))}
              />

              <label>
                Values: <b>{getPriorityLabel(valueLevel)}</b>
              </label>
              <input
                type="range"
                min="1"
                max="3"
                value={valueLevel}
                onChange={(e) => setValueLevel(Number(e.target.value))}
              />

              <div className="marriage-actions">
                <button type="submit">{text.calculate}</button>
                <button type="button" className="ghost" onClick={onReset}>
                  {text.reset}
                </button>
              </div>
            </form>

            {/* RESULT */}
            <div className="marriage-result">
              {score === null ? (
                <h3>Result will appear here</h3>
              ) : (
                <>
                  <div className="score-panel">
                    <span>{text.result}</span>
                    <strong>{score}%</strong>
                    <div className="score-track">
                      <div
                        className="score-progress"
                        style={{ width: `${score}%` }}
                      />
                    </div>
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

export default MarriageCalculator;