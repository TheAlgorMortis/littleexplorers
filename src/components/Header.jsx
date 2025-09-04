/* Components */
import "./Header.css";
import "./Bodies.css";
import { FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";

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
    <header className="header">
      <div className="desktopHeader">
        <h1 className="xCol"> Welcome to </h1>
        <Title />
        <ContactBlock />
      </div>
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
  /* Decide on styles for navigation */
  const homeStyle = page === "home" ? "navSelected" : "navButton";
  const educationStyle = page === "education" ? "navSelected" : "navButton";
  const skillsStyle = page === "skills" ? "navSelected" : "navButton";
  const blogsStyle = page === "blog" ? "navSelected" : "navButton";

  /* Return the react component */
  return (
    <div className="navGroup">
      <nav className="nav">
        <a className={homeStyle} onClick={() => setPage("home")}>
          <IoIosHome /> Home
        </a>
        <a className={educationStyle} onClick={() => setPage("education")}>
          <HiAcademicCap /> Education
        </a>
        <a className={skillsStyle} onClick={() => setPage("skills")}>
          <LuKeyboard /> Skills/Experience
        </a>
        {/*<a className={blogsStyle} onClick={() => setPage("blog")}><MdOutlineForum/>Blog</a> */}
      </nav>
      <nav className="nav">
        <a className="navLink" href="./CV.pdf" download="CV-Dylan-Reid">
          <FaFileDownload />
          CV
        </a>
        <a
          className="navLink"
          href="https://github.com/TheAlgorMortis"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub />
          Github
        </a>
        <a
          className="navLink"
          href="https://www.linkedin.com/in/dylan-james-reid/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin />
          Linkedin
        </a>
        <a
          className="navLink"
          href="https://ddylanrreid.wixsite.com/my-site"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaBook />
          My Writing
        </a>
      </nav>
    </div>
  );
}
