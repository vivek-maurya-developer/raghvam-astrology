import "./communication.css";
import { useLanguage } from "./common/useLanguage";

function Communication() {
  const { t } = useLanguage();
  const copy = t.communication;

  return (
    <div className="floating-actions">
      <div className="float-item">
        <a className="chat-btn" href="/chat" aria-label={copy.chat}>
          <i className="fa-solid fa-comments"></i>
          <span className="chat-text">{copy.chat}</span>
        </a>
      </div>

      <div className="float-item">
        <a className="call-btn" href="tel:+919999999999" aria-label={copy.call}>
          <i className="fa-solid fa-phone"></i>
          <span className="call-text">{copy.call}</span>
        </a>
      </div>

      <div className="float-item">
        <a
          className="whatsapp-btn"
          href="https://wa.me/919999999999"
          target="_blank"
          rel="noreferrer"
          aria-label={copy.whatsapp}
        >
          <i className="fa-brands fa-whatsapp"></i>
          <span className="whatsapp-text">{copy.whatsapp}</span>
        </a>
      </div>
    </div>
  );
}

export default Communication;

