import { useMemo, useState } from "react";
import Header from "../../components/layout/header";
import Navbar from "../../components/layout/navbar";
import { useLanguage } from "../../components/common/useLanguage";
import "./vastu.css";

const directionWeights = {
  north: 24,
  east: 26,
  northeast: 30,
  west: 16,
  south: 10,
  southwest: 8,
  southeast: 14,
  northwest: 18
};

const roomWeights = {
  northeast: 30,
  east: 24,
  north: 22,
  northwest: 18,
  west: 16,
  southeast: 14,
  south: 10,
  southwest: 8
};

const colorWeights = {
  light: 20,
  mixed: 12,
  dark: 6
};

const clutterWeights = {
  low: 22,
  medium: 14,
  high: 6
};

const resultBand = (score, language) => {
  if (score < 40) {
    return {
      tone: "restore",
      title: language === "hi" ? "Energy Balance की जरूरत" : "Needs Energy Balance",
      summary:
        language === "hi"
          ? "घर की ऊर्जा uneven है, छोटे vastu changes से improvement आएगा।"
          : "Your home energy is uneven; small vastu shifts can improve it quickly."
    };
  }

  if (score < 75) {
    return {
      tone: "steady",
      title: language === "hi" ? "Balanced लेकिन Upgrade संभव" : "Balanced With Upgrade Scope",
      summary:
        language === "hi"
          ? "आधार अच्छा है, direction-based adjustments से flow और बेहतर होगा।"
          : "The foundation is solid; directional adjustments can further improve flow."
    };
  }

  return {
    tone: "aligned",
    title: language === "hi" ? "Strong Vastu Alignment" : "Strong Vastu Alignment",
    summary:
      language === "hi"
        ? "Energy distribution मजबूत है, routine maintenance से यह level maintain रहेगा।"
        : "Energy distribution is strong; routine maintenance will keep this level stable."
  };
};

const buildRecommendations = ({ entryDirection, poojaRoomDirection, wallColorTone, clutterLevel, language }) => {
  const tips = [];

  if (!["north", "east", "northeast"].includes(entryDirection)) {
    tips.push(
      language === "hi"
        ? "Main entry ke पास bright lighting और साफ threshold रखें।"
        : "Keep bright lighting and a clean threshold near the main entry."
    );
  }

  if (!["northeast", "east"].includes(poojaRoomDirection)) {
    tips.push(
      language === "hi"
        ? "Pooja corner ko East या North-East zone में shift करें।"
        : "Move the pooja corner toward the East or North-East zone."
    );
  }

  if (wallColorTone === "dark") {
    tips.push(
      language === "hi"
        ? "Dark walls ko pastel या off-white shades से replace करें।"
        : "Replace dark walls with pastel or off-white shades."
    );
  }

  if (clutterLevel !== "low") {
    tips.push(
      language === "hi"
        ? "South-West storage ko organize karke weekly declutter routine रखें।"
        : "Organize South-West storage and keep a weekly declutter routine."
    );
  }

  if (tips.length === 0) {
    tips.push(
      language === "hi"
        ? "Weekly salt-water mop और natural sunlight circulation maintain करें।"
        : "Maintain weekly salt-water mopping and natural sunlight circulation."
    );
  }

  return tips;
};

const analyzeVastu = ({ entryDirection, poojaRoomDirection, wallColorTone, clutterLevel, language }) => {
  const rawScore =
    directionWeights[entryDirection] +
    roomWeights[poojaRoomDirection] +
    colorWeights[wallColorTone] +
    clutterWeights[clutterLevel];

  const score = Math.max(1, Math.min(100, rawScore));
  const band = resultBand(score, language);
  const recommendations = buildRecommendations({
    entryDirection,
    poojaRoomDirection,
    wallColorTone,
    clutterLevel,
    language
  });

  return { score, band, recommendations };
};

function Vastu() {
  const { language } = useLanguage();
  const [entryDirection, setEntryDirection] = useState("north");
  const [poojaRoomDirection, setPoojaRoomDirection] = useState("northeast");
  const [wallColorTone, setWallColorTone] = useState("light");
  const [clutterLevel, setClutterLevel] = useState("medium");
  const [analysis, setAnalysis] = useState(null);

  const content = useMemo(
    () => ({
      title: language === "hi" ? "वास्तु विश्लेषण" : "Vastu Analysis",
      subtitle:
        language === "hi"
          ? "घर के layout inputs से vastu alignment score और practical सुझाव पाएं"
          : "Get your vastu alignment score and practical suggestions from home layout inputs",
      entry: language === "hi" ? "Main Entry Direction" : "Main Entry Direction",
      pooja: language === "hi" ? "Pooja Room Direction" : "Pooja Room Direction",
      colors: language === "hi" ? "Wall Color Tone" : "Wall Color Tone",
      clutter: language === "hi" ? "Clutter Level" : "Clutter Level",
      analyze: language === "hi" ? "Vastu Check करें" : "Run Vastu Check",
      reset: language === "hi" ? "रीसेट" : "Reset",
      score: language === "hi" ? "Vastu Harmony Score" : "Vastu Harmony Score",
      recommendations: language === "hi" ? "Suggested Remedies" : "Suggested Remedies",
      infoTitle: language === "hi" ? "Quick Vastu Information" : "Quick Vastu Information",
      infoCards:
        language === "hi"
          ? [
              "North-East zone को light aur clean रखना growth energy को support करता है।",
              "Main door ke आसपास clutter कम होने से positive flow improve होता है।",
              "South-West zone ka stable storage घर में steadiness लाता है।"
            ]
          : [
              "Keeping the North-East zone light and clean supports growth energy.",
              "Lower clutter around the main door improves positive energy flow.",
              "Stable storage in the South-West zone brings steadiness to the home."
            ],
      directions: {
        north: language === "hi" ? "उत्तर" : "North",
        east: language === "hi" ? "पूर्व" : "East",
        northeast: language === "hi" ? "ईशान" : "North-East",
        west: language === "hi" ? "पश्चिम" : "West",
        south: language === "hi" ? "दक्षिण" : "South",
        southwest: language === "hi" ? "नैऋत्य" : "South-West",
        southeast: language === "hi" ? "आग्नेय" : "South-East",
        northwest: language === "hi" ? "वायव्य" : "North-West"
      },
      tones: {
        light: language === "hi" ? "Light / Pastel" : "Light / Pastel",
        mixed: language === "hi" ? "Mixed" : "Mixed",
        dark: language === "hi" ? "Dark" : "Dark"
      },
      clutterLevels: {
        low: language === "hi" ? "Low" : "Low",
        medium: language === "hi" ? "Medium" : "Medium",
        high: language === "hi" ? "High" : "High"
      }
    }),
    [language]
  );

  const onAnalyze = (event) => {
    event.preventDefault();
    const report = analyzeVastu({
      entryDirection,
      poojaRoomDirection,
      wallColorTone,
      clutterLevel,
      language
    });
    setAnalysis(report);
  };

  const onReset = () => {
    setEntryDirection("north");
    setPoojaRoomDirection("northeast");
    setWallColorTone("light");
    setClutterLevel("medium");
    setAnalysis(null);
  };

  return (
    <>
      <Header />
      <Navbar />

      <section className={`vastu-page ${analysis ? analysis.band.tone : ""}`}>
        <div className="vastu-shell">
          <div className="vastu-intro">
            <p className="vastu-path">{language === "hi" ? "कुंडली > वास्तु" : "Kundali > Vastu"}</p>
            <h1>{content.title}</h1>
            <p>{content.subtitle}</p>
          </div>

          <div className="vastu-grid">
            <form className="vastu-form" onSubmit={onAnalyze}>
              <label htmlFor="entryDirection">{content.entry}</label>
              <select
                id="entryDirection"
                value={entryDirection}
                onChange={(event) => setEntryDirection(event.target.value)}
              >
                {Object.keys(content.directions).map((key) => (
                  <option key={key} value={key}>
                    {content.directions[key]}
                  </option>
                ))}
              </select>

              <label htmlFor="poojaRoomDirection">{content.pooja}</label>
              <select
                id="poojaRoomDirection"
                value={poojaRoomDirection}
                onChange={(event) => setPoojaRoomDirection(event.target.value)}
              >
                {Object.keys(content.directions).map((key) => (
                  <option key={key} value={key}>
                    {content.directions[key]}
                  </option>
                ))}
              </select>

              <label htmlFor="wallColorTone">{content.colors}</label>
              <select
                id="wallColorTone"
                value={wallColorTone}
                onChange={(event) => setWallColorTone(event.target.value)}
              >
                {Object.keys(content.tones).map((key) => (
                  <option key={key} value={key}>
                    {content.tones[key]}
                  </option>
                ))}
              </select>

              <label htmlFor="clutterLevel">{content.clutter}</label>
              <select
                id="clutterLevel"
                value={clutterLevel}
                onChange={(event) => setClutterLevel(event.target.value)}
              >
                {Object.keys(content.clutterLevels).map((key) => (
                  <option key={key} value={key}>
                    {content.clutterLevels[key]}
                  </option>
                ))}
              </select>

              <div className="vastu-actions">
                <button type="submit">{content.analyze}</button>
                <button type="button" className="ghost" onClick={onReset}>
                  {content.reset}
                </button>
              </div>
            </form>

            <div className="vastu-report">
              {!analysis ? (
                <div className="empty-state">
                  <h3>{language === "hi" ? "Result यहां दिखेगा" : "Your result appears here"}</h3>
                  <p>
                    {language === "hi"
                      ? "Inputs चुनकर Vastu Check चलाएं।"
                      : "Select your inputs and run the Vastu check."}
                  </p>
                </div>
              ) : (
                <>
                  <div className="score-panel">
                    <span>{content.score}</span>
                    <strong>{analysis.score}%</strong>
                    <div className="score-track">
                      <div className="score-fill" style={{ width: `${analysis.score}%` }} />
                    </div>
                  </div>

                  <div className="band-panel">
                    <h3>{analysis.band.title}</h3>
                    <p>{analysis.band.summary}</p>
                  </div>

                  <div className="recommend-panel">
                    <h4>{content.recommendations}</h4>
                    <ul>
                      {analysis.recommendations.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="info-strip">
            <h3>{content.infoTitle}</h3>
            <div className="info-grid">
              {content.infoCards.map((item) => (
                <article key={item} className="info-card">
                  {item}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Vastu;
