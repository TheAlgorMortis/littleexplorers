/* Components */
import "./Header.css";
import "./Bodies.css";
import { FaBars, FaLocationDot, FaPhone, FaXmark } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { NavLink, useLocation } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";

/**
 * The header for the website
 *
 * @component
 * @returns The rendered header component.
 */
export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navItems = useMemo(
    () => [
      { to: "/home", label: "Home" },
      { to: "/aftercare", label: "Aftercare" },
      { to: "/preschool", label: "Preschool" },
      { to: "/contact", label: "Contact" },
      { to: "/enquire", label: "Enquire" },
    ],
    [],
  );

  return (
    <header>
      {/* Desktop header */}
      <div className="header desktopHeader">
        <div className="headerLeft">
          <h2 className="xCol">Welcome to</h2>
        </div>

        <div className="headerCenter">
          <Title />
        </div>

        <div className="headerRight">
          <ContactBlock />
        </div>
      </div>

      {/* Desktop nav */}
      <NavArea navItems={navItems} />

      {/* Mobile header + burger menu */}
      <div className="mobileHeader">
        <div className="mobileTaskbar">
          <Title compact />
          <button
            type="button"
            className="burger"
            aria-label={
              isMobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((v) => !v)}
          >
            {isMobileMenuOpen ? <FaXmark size={22} /> : <FaBars size={22} />}
          </button>
        </div>

        {isMobileMenuOpen ? (
          <div className="mobileNavBlock">
            <nav className="nav" aria-label="Mobile navigation">
              {navItems.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    isActive ? "navButton navSelected" : "navButton"
                  }
                >
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}

/**
 * Title of the website
 */
function Title({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "titleGroup titleGroupCompact" : "titleGroup"}>
      <h1 className="title">
        little e<span className="title-red">x</span>plorers{" "}
      </h1>
      <h2 className="xCol"> AFTERCARE AND PRESCHOOL </h2>
    </div>
  );
}

/**
 * Contact information for the owner
 */
function ContactBlock() {
  return (
    <div className="titleGroup">
      <h3 className="contactBlock">
        <FaPhone />
        083 384 0914
      </h3>

      <a href="mailto:vanessa@littleExplorers.co.za" className="contactBlock">
        <h3 className="contactBlock">
          <MdEmail />
          Vanessa@littleExplorers.co.za{" "}
        </h3>
      </a>

      <h3 className="locationBlock">
        <FaLocationDot />
        Centrally Located in Valmary park
      </h3>
    </div>
  );
}

/**
 * The navigation area for the header
 */
function NavArea({
  navItems,
}: {
  navItems: Array<{ to: string; label: string }>;
}) {
  return (
    <div className="navGroup">
      <nav className="nav" aria-label="Primary navigation">
        {navItems.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive ? "navButton navSelected" : "navButton"
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
