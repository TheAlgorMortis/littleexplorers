/* Components */

import "./Header.css";
import "./Bodies.css";

import { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FaBars, FaLocationDot, FaXmark } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

/**
 * The header for the website.
 *
 * - Desktop: contact block on the left, title centered, social buttons on the right.
 * - Mobile: a full-screen, non-scrollable menu overlay that includes nav, contact, and social links.
 */
export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Prevent the page behind the menu from scrolling when the full-screen menu is open.
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isMobileMenuOpen]);

  const navItems = useMemo(
    () => [
      { to: "/home/welcome", label: "Home" },
      { to: "/aftercare/general-info", label: "Aftercare" },
      { to: "/preschool/general-info", label: "Preschool" },
      { to: "/contact", label: "Contact" },
    ],
    [],
  );

  return (
    <header>
      {/* Desktop header */}
      <div className="header desktopHeader">
        <div className="headerLeft">
          <ContactBlock />
        </div>

        <div className="headerCenter">
          <Title />
        </div>

        <div className="headerRight">
          <SocialButtons />
        </div>
      </div>

      {/* Desktop nav */}
      <NavArea navItems={navItems} />

      {/* Mobile header + burger menu */}
      <div className="mobileHeader">
        {!isMobileMenuOpen ? (
          <div className="mobileMenuTopbar">
            <Title compact />
            <button
              type="button"
              className="burger"
              aria-label="Open navigation menu"
              aria-expanded={false}
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <FaBars size={22} />
            </button>
          </div>
        ) : (
          <div className="mobileMenuOverlay" role="dialog" aria-modal="true">
            <div className="mobileMenuTopbar">
              <Title compact />
              <button
                type="button"
                className="burger"
                aria-label="Close navigation menu"
                aria-expanded
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <FaXmark size={22} />
              </button>
            </div>

            <div className="mobileMenuContent">
              <nav className="nav" aria-label="Mobile navigation">
                {navItems.map(({ to, label }) => (
                  <NavLink
                    key={to}
                    to={to}
                    className={navClassName(to, location.pathname)}
                  >
                    {label}
                  </NavLink>
                ))}
              </nav>
              <div className="mobileMenuContact">
                <ContactBlock />
              </div>
              <div className="mobileMenuSocial">
                <SocialButtons />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

/**
 * Title of the website.
 */
function Title({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "titleGroup titleGroupCompact" : "titleGroup"}>
      <h1 className="title">
        little e<span className="title-red">x</span>plorers{" "}
        <span className="christmasHat" aria-hidden="true">
          <span className="christmasHatBrim" />
        </span>
      </h1>
      <h2 className="subtitle"> AFTERCARE AND PRESCHOOL </h2>
    </div>
  );
}

/**
 * Contact information for the owner.
 */
function ContactBlock() {
  return (
    <div className="titleGroup">
      <a
        className="contactBlock"
        href="https://wa.me/27833840914"
        target="_blank"
        rel="noreferrer"
      >
        <h3 className="contactBlock">
          <FaWhatsapp />
          Enquire via Whatsapp
        </h3>
      </a>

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
 * Social links for the site.
 */
function SocialButtons() {
  return (
    <div className="socialButtons" aria-label="Social links">
      <a
        href="https://www.facebook.com/LittleExplorersAftercareandPreschool"
        target="_blank"
        rel="noreferrer"
        aria-label="Facebook"
        title="Facebook"
      >
        <h2 className="locationBlock">
          <FaFacebook size={22} /> Facebook
        </h2>
      </a>

      <a
        href="https://www.instagram.com/little.explorers.za/"
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        title="Instagram"
      >
        <h2 className="locationBlock">
          <FaInstagram size={22} /> Instagram
        </h2>
      </a>
    </div>
  );
}

/**
 * The navigation area for the header.
 */
function NavArea({
  navItems,
}: {
  navItems: Array<{ to: string; label: string }>;
}) {
  const { pathname } = useLocation();

  return (
    <div className="navGroup">
      <nav className="nav" aria-label="Primary navigation">
        {navItems.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={navClassName(to, pathname)}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

function navClassName(destination: string, pathname: string) {
  return destination.split("/")[1] === pathname.split("/")[1]
    ? "navButton navSelected"
    : "navButton";
}
