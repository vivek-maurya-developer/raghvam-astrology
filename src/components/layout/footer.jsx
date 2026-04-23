import "./footer.css";
import { useLanguage } from "../common/useLanguage";

function Footer() {
  const { t } = useLanguage();
  const footer = t.footer;

  return (
    <footer className="footer">

      {/* TOP */}
      <div className="footer-container">

        {/* ABOUT */}
        <div className="footer-col">
          <h3>{footer.about.title}</h3>
          <p>{footer.about.desc}</p>
        </div>

        {/* LINKS */}
        <div className="footer-col">
          <h3>{footer.links.title}</h3>
          <ul>
            {footer.links.items.map((item) => (
              <li key={item.key}>
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-col">
          <h3>{footer.contact.title}</h3>
          <p>{footer.contact.phone}</p>
          <p>{footer.contact.email}</p>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        {footer.bottom}
      </div>

    </footer>
  );
}

export default Footer;

