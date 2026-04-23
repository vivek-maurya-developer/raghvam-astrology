import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./navbar.css";
import { fetchNavData } from "../../services/navApi";
import { useLanguage } from "../common/useLanguage";

function Navbar() {
  const [navItems, setNavItems] = useState([]);
  const { t } = useLanguage();

  useEffect(() => {
    fetchNavData().then((data) => setNavItems(data));
  }, []);

  return (
    <nav className="navbar">
      <ul className="nav-list">
        {navItems.map((item) => (
          <li key={item.id} className="nav-item">
            <Link to={item.url}>
              {t.nav[item.title] || item.title}
            </Link>

            {item.children && (
              <ul className="dropdown">
                {item.children.map((child) => (
                  <li key={child.id}>
                    <Link to={child.url}>
                      {t.nav[child.title] || child.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;

