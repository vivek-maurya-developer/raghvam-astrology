import { useMemo, useState } from "react";
import { useLanguage } from "../../components/common/useLanguage";

import "./kundali.css";
import Header from "../../components/layout/header";
import Navbar from "../../components/layout/navbar";




const translations = {
  en: {
    title: "Birth Horoscope",
    saved: "Saved Horoscope",
    subtitle: "Enter birth details to view horoscope",
    name: "Enter full name",
    dob: "Enter Date of Birth",
    time: "Enter Birth Time",
    place: "Enter Birth Place",
    country: "India",
    button: "View Horoscope",
    loginMsg:
      "To save or view saved horoscope, please login",
    login: "Login",
    details: "Horoscope Details",
    required: "Please fill all fields",
    submitted: "Details submitted successfully",
    language: "Language",
    tabs: ["Birth Horoscope", "Saved Horoscope"],
    formLabels: {
      name: "Full Name",
      dob: "Date of Birth",
      time: "Birth Time",
      country: "Country",
      place: "Birth Place",
    },
  },
  hi: {
    title: "जन्म कुंडली",
    saved: "सहेजी गई कुंडली",
    subtitle: "जन्म कुंडली देखने के लिए जन्म विवरण दर्ज करें",
    name: "पूरा नाम दर्ज करें",
    dob: "जन्म तिथि दर्ज करें",
    time: "जन्म समय दर्ज करें",
    place: "जन्म स्थान दर्ज करें",
    country: "भारत",
    button: "जन्म कुंडली देखें",
    loginMsg:
      "अपनी कुंडली सहेजने या सहेजी गई कुंडली देखने के लिए कृपया लॉगिन करें",
    login: "लॉगिन",
    details: "जन्म कुंडली विवरण",
    required: "कृपया सभी जानकारी भरें",
    submitted: "जानकारी सफलतापूर्वक जमा हुई",
    language: "भाषा",
    tabs: ["जन्म कुंडली", "सहेजी गई कुंडली"],
    formLabels: {
      name: "पूरा नाम",
      dob: "जन्म तिथि",
      time: "जन्म समय",
      country: "देश",
      place: "जन्म स्थान",
    },
  },
};

export default function KundliForm() {
  const { language, setLanguage } = useLanguage();
  const lang = language === "hi" ? "hi" : "en";
  const t = translations[lang];

  const [form, setForm] = useState({
    name: "",
    dob: "",
    time: "",
    place: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (submitted) {
      setSubmitted(false);
    }
  };

  const isFormValid = useMemo(
    () => Object.values(form).every((value) => value.trim()),
    [form]
  );

  const fieldConfig = useMemo(
    () => [
      {
        name: "name",
        type: "text",
        label: t.formLabels.name,
        placeholder: t.name,
      },
      {
        name: "dob",
        type: "date",
        label: t.formLabels.dob,
      },
      {
        name: "time",
        type: "time",
        label: t.formLabels.time,
      },
    ],
    [t]
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isFormValid) {
      return;
    }

    console.log("Form Data:", form);
    setSubmitted(true);
  };

  return (
    <>
    <Header/>
    <Navbar/>
    <section className="kundali-page">
      <div className="kundali-container">
        <div className="kundali-lang-toggle" aria-label={t.language}>
          {/* <button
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
          </button> */}
        </div>

        <div className="kundali-header">
          {t.tabs.map((tab, index) => (
            <div key={tab} className={`kundali-tab ${index === 0 ? "active" : ""}`}>
              {tab}
            </div>
          ))}
        </div>

        <form className="kundali-form" onSubmit={handleSubmit}>
          <p className="kundali-subtitle">{t.subtitle}</p>

          {fieldConfig.map((field) => {
            if (field.name === "dob") {
              const timeField = fieldConfig.find((item) => item.name === "time");

              return (
                <div className="kundali-row" key="dob-time-row">
                  <label>
                    <span>{field.label}</span>
                    <input
                      type={field.type}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleChange}
                    />
                  </label>

                  <label>
                    <span>{timeField.label}</span>
                    <input
                      type={timeField.type}
                      name={timeField.name}
                      value={form[timeField.name]}
                      onChange={handleChange}
                    />
                  </label>
                </div>
              );
            }

            if (field.name === "time") {
              return null;
            }

            return (
              <label key={field.name}>
                <span>{field.label}</span>
                <input
                  type={field.type}
                  name={field.name}
                  placeholder={field.placeholder}
                  value={form[field.name]}
                  onChange={handleChange}
                />
              </label>
            );
          })}

          <div className="kundali-row">
            <label>
              <span>{t.formLabels.country}</span>
              <input type="text" value={t.country} disabled />
            </label>

            <label>
              <span>{t.formLabels.place}</span>
              <input
                type="text"
                name="place"
                placeholder={t.place}
                value={form.place}
                onChange={handleChange}
              />
            </label>
          </div>

          <button className="kundali-main-btn" type="submit">
            {t.button}
          </button>

          {!isFormValid ? <p className="kundali-hint">{t.required}</p> : null}
          {submitted ? <p className="kundali-success">{t.submitted}</p> : null}
        </form>

        <div className="kundali-login-box">
          <p>{t.loginMsg}</p>
          <button className="kundali-login-btn" type="button">
            {t.login}
          </button>
        </div>

        <div className="kundali-footer">{t.details}</div>
      </div>
    </section>
    </>
  );
}