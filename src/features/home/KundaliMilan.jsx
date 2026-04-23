import { useMemo, useState } from "react";
import { useLanguage } from "../../components/common/useLanguage";
import "./KundaliMilan.css";
import Header from "../../components/layout/header";
import Navbar from "../../components/layout/navbar";


const translations = {
  en: {
    title: "Kundali Matching",
    saved: "Saved Matches",
    subtitle: "Enter birth details to view horoscope matching",
    male: "Male",
    female: "Female",
    name: "Full Name",
    dob: "Date of Birth",
    time: "Birth Time",
    place: "Birth Place",
    country: "India",
    button: "Match Kundli",
    loginMsg: "To save or view matches, please login",
    login: "Login",
    required: "Please fill all fields for both profiles",
    language: "Language",
    details: "Matching Details",
    scoreLabel: "Compatibility Score",
    traitsLabel: "Strength Areas",
    traits: ["Communication", "Emotional Balance", "Family Values"],
    tabs: ["Kundali Matching", "Saved Matches"],
    formLabels: {
      name: "Full Name",
      dob: "Date of Birth",
      time: "Birth Time",
      country: "Country",
      place: "Birth Place",
    },
    bands: {
      low: {
        label: "Balanced Effort Needed",
        subtitle: "Focus on trust, daily communication, and patience.",
      },
      medium: {
        label: "Promising Match",
        subtitle: "Good alignment. Continue building shared routines.",
      },
      high: {
        label: "Strong Compatibility",
        subtitle: "Excellent core alignment for long-term partnership.",
      },
    },
  },
  
  hi: {
    title: "कुंडली मिलान",
    saved: "सहेजे गए मिलान",
    subtitle: "जन्म कुंडली मिलान देखने के लिए विवरण दर्ज करें",
    male: "पुरुष",
    female: "महिला",
    name: "पूरा नाम",
    dob: "जन्म तिथि",
    time: "जन्म समय",
    place: "जन्म स्थान",
    country: "भारत",
    button: "कुंडली मिलान देखें",
    loginMsg: "मिलान सहेजने या देखने के लिए लॉगिन करें",
    login: "लॉगिन",
    required: "कृपया दोनों प्रोफाइल की सभी जानकारी भरें",
    language: "भाषा",
    details: "मिलान विवरण",
    scoreLabel: "कम्पैटिबिलिटी स्कोर",
    traitsLabel: "मजबूत पक्ष",
    traits: ["कम्युनिकेशन", "भावनात्मक संतुलन", "पारिवारिक मूल्य"],
    tabs: ["कुंडली मिलान", "सहेजे गए मिलान"],
    formLabels: {
      name: "पूरा नाम",
      dob: "जन्म तिथि",
      time: "जन्म समय",
      country: "देश",
      place: "जन्म स्थान",
    },
    bands: {
      low: {
        label: "अधिक संतुलन की जरूरत",
        subtitle: "विश्वास, दैनिक संवाद और धैर्य पर काम करें।",
      },
      medium: {
        label: "उम्मीद भरा मिलान",
        subtitle: "अच्छा तालमेल है, साझा आदतें और मजबूत करें।",
      },
      high: {
        label: "मजबूत कम्पैटिबिलिटी",
        subtitle: "लंबे रिश्ते के लिए मजबूत आधार दिख रहा है।",
      },
    },
  },
};

const defaultProfile = {
  name: "",
  dob: "",
  time: "",
  place: "",
};

const normalizeValue = (value) => value.trim().toLowerCase().replace(/\s+/g, "");

const calculateMatchingScore = (groom, bride) => {
  const seed = [
    normalizeValue(groom.name),
    groom.dob,
    groom.time,
    normalizeValue(groom.place),
    normalizeValue(bride.name),
    bride.dob,
    bride.time,
    normalizeValue(bride.place),
  ].join(":");

  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 29 + seed.charCodeAt(index)) % 101;
  }

  return Math.min(100, Math.max(1, hash + 8));
};

export default function KundliMilan() {
  const { language, setLanguage } = useLanguage();
  const lang = language === "hi" ? "hi" : "en";
  const t = translations[lang];

  const [male, setMale] = useState(defaultProfile);
  const [female, setFemale] = useState(defaultProfile);
  const [score, setScore] = useState(null);

  const handleChange = (e, type) => {
    const { name, value } = e.target;

    if (type === "male") {
      setMale({ ...male, [name]: value });
    } else {
      setFemale({ ...female, [name]: value });
    }

    if (score !== null) {
      setScore(null);
    }
  };

  const isFormValid = useMemo(() => {
    const maleValid = Object.values(male).every((value) => value.trim());
    const femaleValid = Object.values(female).every((value) => value.trim());
    return maleValid && femaleValid;
  }, [male, female]);

  const profileFields = useMemo(
    () => [
      { name: "name", type: "text", placeholder: t.name, label: t.formLabels.name },
      { name: "dob", type: "date", label: t.formLabels.dob },
      { name: "time", type: "time", label: t.formLabels.time },
      { name: "place", type: "text", placeholder: t.place, label: t.formLabels.place },
    ],
    [t]
  );

  const currentBand = useMemo(() => {
    if (score === null) {
      return null;
    }

    if (score < 40) {
      return t.bands.low;
    }

    if (score < 75) {
      return t.bands.medium;
    }

    return t.bands.high;
  }, [score, t]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isFormValid) {
      return;
    }

    const result = calculateMatchingScore(male, female);
    setScore(result);
  };

  return (
    <>
      <Header />
      <Navbar />

      <section className="kundali-milan-page">
        <div className="kundali-milan-container">
          <div className="kundali-milan-lang-toggle" aria-label={t.language}>
            <button
              type="button"
              className={lang === "hi" ? "active" : ""}
              onClick={() => setLanguage("hi")}
            >
              हिंदी
            </button>
            <button
              type="button"
              className={lang === "en" ? "active" : ""}
              onClick={() => setLanguage("en")}
            >
              English
            </button>
          </div>

          <div className="kundali-milan-header">
            {t.tabs.map((tab, index) => (
              <div
                key={tab}
                className={`kundali-milan-tab ${index === 0 ? "active" : ""}`}
              >
                {tab}
              </div>
            ))}
          </div>

          <form className="kundali-milan-form" onSubmit={handleSubmit}>
            <p className="kundali-milan-subtitle">{t.subtitle}</p>

            <div className="kundali-milan-form-grid">
              <div className="kundali-milan-card male">
                <h3>{t.male}</h3>

                {profileFields.map((field) => (
                  <label key={`male-${field.name}`}>
                    <span>{field.label}</span>
                    <input
                      type={field.type}
                      name={field.name}
                      placeholder={field.placeholder}
                      value={male[field.name]}
                      onChange={(event) => handleChange(event, "male")}
                    />
                  </label>
                ))}

                <label>
                  <span>{t.formLabels.country}</span>
                  <input value={t.country} disabled />
                </label>
              </div>

              <div className="kundali-milan-card female">
                <h3>{t.female}</h3>

                {profileFields.map((field) => (
                  <label key={`female-${field.name}`}>
                    <span>{field.label}</span>
                    <input
                      type={field.type}
                      name={field.name}
                      placeholder={field.placeholder}
                      value={female[field.name]}
                      onChange={(event) => handleChange(event, "female")}
                    />
                  </label>
                ))}

                <label>
                  <span>{t.formLabels.country}</span>
                  <input value={t.country} disabled />
                </label>
              </div>
            </div>

            <button className="kundali-milan-main-btn" type="submit">
              {t.button}
            </button>

            {!isFormValid ? <p className="kundali-milan-hint">{t.required}</p> : null}
          </form>

          <section className="kundali-milan-result">
            {score === null ? (
              <div className="kundali-milan-empty-state">
                <h3>{t.details}</h3>
                <p>{lang === "hi" ? "दोनों प्रोफाइल भरकर Match Kundli दबाएं।" : "Fill both profiles and click Match Kundli."}</p>
              </div>
            ) : (
              <>
                <div className="kundali-milan-score-wrap">
                  <span>{t.scoreLabel}</span>
                  <strong>{score}%</strong>
                  <div className="kundali-milan-score-bar">
                    <div
                      className="kundali-milan-score-fill"
                      style={{ width: `${score}%` }}
                    />
                  </div>
                </div>

                <div className="kundali-milan-band-info">
                  <h3>{currentBand.label}</h3>
                  <p>{currentBand.subtitle}</p>
                  <h4>{t.traitsLabel}</h4>
                  <ul>
                    {t.traits.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </section>

          <div className="kundali-milan-login-box">
            <p>{t.loginMsg}</p>
            <button className="kundali-milan-login-btn" type="button">
              {t.login}
            </button>
          </div>

          <div className="kundali-milan-footer">{t.details}</div>
        </div>
      </section>
    </>
  );
}