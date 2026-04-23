import "./header.css";
import { useLanguage } from "../common/useLanguage";

function Header() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="header">
      <div className="logo">MyLogo</div>

      <div className="fk-search-container">
        <input placeholder={t.search} />
        <button className="search-btn">🔍</button>
      </div>

      <div className="header-buttons">
        <button className="book-btn">{t.book}</button>

        <select
          className="lang-select"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="en">English</option>
          <option value="hi">Hindi</option>
        </select>
      </div>
    </header>
  );
}

export default Header;

