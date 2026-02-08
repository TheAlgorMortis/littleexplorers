/* Components */
import "./Header.css";
import "./Bodies.css";
import { FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { NavLink } from "react-router-dom";

/**
 * The header for the website
 *
 * @component
 * @returns The rendered header component.
 */
export default function Header() {
  return (
    <header>
      <div className="header desktopHeader">
        <h2 className="xCol"> Welcome to </h2>
        <Title />
        <ContactBlock />
      </div>
      <NavArea />
      <div className="mobileHeader"></div>
    </header>
  );
}

/**
 * Title of the website
 */
function Title() {
  return (
    <div className="titleGroup">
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
        <MdEmail />
        <h3> Vanessa@littleExplorers.co.za </h3>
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
function NavArea() {
  return (
    <div className="navGroup">
      <nav className="nav">
        <NavLink to="/" end className="navButton">
          Home
        </NavLink>
        <NavLink to="/aftercare" className="navButton">
          Aftercare
        </NavLink>
        <NavLink to="/preschool" className="navButton">
          Preschool
        </NavLink>
        <NavLink to="/contact" className="navButton">
          Contact
        </NavLink>
        <NavLink to="/team" className="navButton">
          Team
        </NavLink>
        <NavLink to="/contact" className="navButton">
          Enquire
        </NavLink>
      </nav>
    </div>
  );
}
