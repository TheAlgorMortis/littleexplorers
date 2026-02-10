import "./Bodies.css";
import {
  FaClock,
  FaEnvelope,
  FaFacebook,
  FaInfoCircle,
  FaMapMarkerAlt,
  FaPhone,
  FaWhatsapp,
} from "react-icons/fa";

import Book from "./book";
import H2 from "./H2";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

/**
 * Top-level Contact page component.
 *
 * Uses {@link Collection} for consistent navigation and renders contact details
 * in a two-page {@link Book} layout.
 */
export default function Contact() {
  const location = useLocation();
  const canonical = `${window.location.origin}${location.pathname}`;
  const title =
    "Contact | Little Explorers Aftercare and Preschool | Durbanville";
  const description =
    "Centrally located in Valmary Park. Enquire at 083 384 0914. The best love and care for your children.";

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
      </Helmet>

      <ContactDetails />
    </>
  );
}

/**
 * Contact content: contact details, contactable hours, and location map.
 *
 * This renders a two-page {@link Book} layout.
 */
function ContactDetails() {
  const leftside = (
    <>
      <H2 icon={<FaClock />}>Contactable hours</H2>

      <p className="secPoint">
        <FaClock />
        7:00am – 6:00pm Mon-Fri (School Term)
      </p>

      <p className="secPoint">
        <FaClock />
        7:00am – 5:30pm Mon-Fri (Holiday Care)
      </p>

      <p>
        I am usually busy with children so I respectfully request that you use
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
      <H2 icon={<FaInfoCircle />}>Contact Information</H2>

      <a
        className="outerButton"
        href="https://wa.me/27833840914"
        target="_blank"
        rel="noreferrer"
      >
        <FaWhatsapp />
        WhatsApp Vanessa (Fastest response)
      </a>
      <a className="outerButton" href="mailto:vanessa@littleexplorers.co.za">
        <FaEnvelope />
        Vanessa@littleexplorers.co.za
      </a>

      <a className="outerButton" href="tel:+27833840914">
        <FaPhone />
        Call Vanessa (083 384 0914)
      </a>

      <H2 icon={<FaInfoCircle />}>School Visits by appointment only</H2>

      <div className="smallspacer" />

      <a
        href="https://www.facebook.com/Little-Explorers-Early-Education-Centre-427600340612608/?ref=br_rs"
        target="_blank"
        rel="noreferrer"
        className="outerButton"
      >
        <FaFacebook style={{ marginRight: 8 }} aria-hidden="true" />
        Please visit my Facebook Page
      </a>
    </>
  );

  const rightside = (
    <>
      <H2 icon={<FaMapMarkerAlt />}>Location</H2>

      <div className="blogPicture">
        <iframe
          title="Little Explorers Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3314.1042998123817!2d18.654922234850854!3d-33.83542076330104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1dcc57188a46db3b%3A0x6ba3a687996051e7!2sLittle%20Explorers%20Aftercare%20%26%20Preschool!5e0!3m2!1sen!2sza!4v1761346303845!5m2!1sen!2sza"
          width="100%"
          height="450"
          style={{ border: 0, borderRadius: 12 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </>
  );

  return <Book left={leftside} right={rightside} />;
}
