/* Components */
import "./Header.css";
import "./Bodies.css";
import { FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { Link, NavLink } from "react-router-dom";

/**
 * The header for the website
 *
 * @component
 *
 * @returns {JSX.Element} The rendered header component.
 */
export default function Header({ page, setPage, username, setUsername }) {
  /** Import profile picture and profile information, or load it from local storage if it exists */

  const mobileSetPage = (page) => {
    setPage(page);
    setMobileNav("");
  };

  return (
    <header>
      <div className="header desktopHeader">
        <h1 className="xCol"> Welcome to </h1>
        <Title />
        <ContactBlock />
      </div>
      <NavArea />
      <div className="mobileHeader"></div>
    </header>
  );
}

function Title() {
  return (
    <div className="titleGroup">
      <h1 className="title">
        little e<span className="xCol">x</span>plorers{" "}
      </h1>
      <h2 className="xCol"> AFTERCARE AND PRESCHOOL </h2>
    </div>
  );
}

function ContactBlock() {
  return (
    <div className="titleGroup">
      <h3 className="xCol">
        <FaPhone />
        083 384 0914
      </h3>
      <h3 className="xCol">
        <MdEmail />
        Vanessa@littleExplorers.co.za
      </h3>
      <h3 className="locationBlock">
        {" "}
        <FaLocationDot />
        Centrally Located in Valmary park{" "}
      </h3>
    </div>
  );
}

/**
 * The navigation area for the header
 *
 * @component
 *
 * @param {Object} props
 * @param {String} props.page - The currently displayed page
 * @param {Function} props.setPage - The function to call when a new page is
 * selected
 *
 * @returns {JSX.Element} The rendered nav component
 */
function NavArea({ page, setPage }) {
  /* Return the react component */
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
        <NavLink to="/premises" className="navButton">
          Premises
        </NavLink>
        <NavLink to="/team" className="navButton">
          Team
        </NavLink>
        <NavLink to="/contact" className="navButton">
          Contact
        </NavLink>
      </nav>
    </div>
  );
}
