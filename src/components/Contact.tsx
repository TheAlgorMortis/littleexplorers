import "./Bodies.css";
import Book from "./book";
import { FaChildReaching } from "react-icons/fa6";

/**
 * The Premisis component for the littleexplorers website
 */
export default function Contact() {
  return (
    <>
      <h3 className="sectionHeading">
        <FaChildReaching />
        Contact Info
      </h3>
      <ContactDetails />
    </>
  );
}

function ContactDetails() {
  const leftside = (
    <>
      <h2>Contact Information</h2>

      <div className="floatleft">
        <div className="contactitem">web</div>
        <div className="contactdescr">
          <a className="grey" href="http://www.littleexplorers.co.za">
            www.littleexplorers.co.za
          </a>
        </div>
      </div>
      <div className="floatleft">
        <div className="contactitem">email</div>
        <div className="contactdescr">
          <a className="grey" href="mailto:vanessa@littleexplorers.co.za">
            Vanessa@littleexplorers.co.za
          </a>
        </div>
      </div>

      <div className="floatleft">
        <div className="contactitem">cell</div>
        <div className="contactdescr">
          <a className="grey" href="tel:+27 (0)83 384 0914">
            Vanessa Reid (Mrs) Owner and Principal 083 384 0914
          </a>
        </div>
      </div>

      <div className="floatleft">
        <h3>Contactable hours:</h3>
        <h4>7:00am – 6:00pm Mon-Fri (School Term)</h4>
        <h4>7:00am – 5:30pm Mon-Fri (Holiday Care)</h4>
        <p>
          I am usually busy with children so I respecthully request that you use
          email or preferably WhatsApp.
        </p>
        <p>
          If you really need to get hold of me out of the aforementioned hours,
          please send a WhatsApp and I will do my best to get back to you on the
          same day.
        </p>
        <p>
          Should you need to get hold of me URGENTLY and I do not answer, PLEASE
          phone one of the other teaching assistants.
        </p>
        <h2>School Visits by appointment only</h2>
      </div>

      <div className="floatleft">
        <h3>{/* placeholder */}</h3>
      </div>

      <div className="floatleft locbottom">
        <p className="grey">
          <a
            href="https://www.facebook.com/Little-Explorers-Early-Education-Centre-427600340612608/?ref=br_rs"
            target="_blank"
            rel="noreferrer"
          >
            <img
              className="fblink"
              alt="See our Facebook Page"
              src="Images/fblink.png"
            />
          </a>
          Please visit my Facebook Page
        </p>
      </div>
    </>
  );

  const rightside = (
    <>
      <h2> Location</h2>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3314.1042998123817!2d18.654922234850854!3d-33.83542076330104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1dcc57188a46db3b%3A0x6ba3a687996051e7!2sLittle%20Explorers%20Aftercare%20%26%20Preschool!5e0!3m2!1sen!2sza!4v1761346303845!5m2!1sen!2sza"
        width="600"
        height="450"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </>
  );

  return <Book left={leftside} right={rightside} />;
}
