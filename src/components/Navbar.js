import { Link, NavLink } from "react-router-dom";
import { IconFile, IconHome, IconMonitor } from "./Icons";

const LINKS = [
  { to: "/", label: "Home", Icon: IconHome, end: true },
  { to: "/resume", label: "Resume", Icon: IconFile },
  { to: "/projects", label: "Projects", Icon: IconMonitor },
];

function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar__inner container" aria-label="Main">
        <Link to="/" className="navbar__brand">
          <span className="navbar__brand-initial">D</span>aniel Yun
        </Link>

        <ul className="navbar__links">
          {LINKS.map(({ to, label, Icon, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  isActive ? "navbar__link is-active" : "navbar__link"
                }
              >
                <Icon />
                <span className="navbar__link-label">{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
