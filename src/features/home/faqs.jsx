import { useState } from "react";
import "./faqs.css";
import { useLanguage } from "../../components/common/useLanguage";

function Faqs() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState(null);

  if (!t?.faq) return null;

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section">

      <h2 className="faq-title">{t.faq.title}</h2>

      <div className="faq-grid">
        {t.faq.items.map((item, index) => (
          <div
            key={item.q}  // ✅ FIX: unique key
            className={`faq-item ${openIndex === index ? "open" : ""}`}
          >
            <div
              className="faq-question"
              onClick={() => toggle(index)}
            >
              <span>{item.q}</span>

              {/* ✅ PLUS / MINUS ICON */}
              <span className="icon">
                {openIndex === index ? "−" : "+"}
              </span>
            </div>

            {openIndex === index && (
              <div className="faq-answer">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>

    </section>
  );
}

export default Faqs;