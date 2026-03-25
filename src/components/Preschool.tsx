import "./Bodies.css";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useLocation, useParams } from "react-router-dom";
import {
  FaApple,
  FaClipboardList,
  FaClock,
  FaGraduationCap,
  FaHeart,
  FaSun,
} from "react-icons/fa";
import { FaHandsClapping } from "react-icons/fa6";
import { ImSpoonKnife } from "react-icons/im";

import H2 from "./H2";
import Book from "./book";
import Collection from "./collection";

/**
 * Top-level Preschool page component.
 *
 * Builds the section list passed to {@link Collection} and renders each section
 * as a paged {@link Book}.
 */
export default function Preschool() {
  const { bookUrl } = useParams();
  const location = useLocation();

  const tmap: Record<string, string> = {
    "general-info": "",
    activities: "Activities | ",
  };

  const canonical = `${window.location.origin}${location.pathname}`;
  const title = bookUrl
    ? `${tmap[bookUrl]}Preschool | Little Explorers | Durbanville`
    : "Preschool | Little Explorers Aftercare and Preschool | Durbanvile";
  const description =
    "Preschool located in Valmary Park. Enquire at 083 384 0914. The best love and care for your children.";
  const contents = [
    { name: "General Info", url: "general-info", content: <PreschoolHome /> },
    { name: "Activities", url: "activities", content: <PreschoolActivities /> },
  ];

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
      <Collection base="preschool" contents={contents} />;
    </>
  );
}

/**
 * Preschool overview and hours.
 *
 * This renders a two-page {@link Book} layout.
 */
function PreschoolHome() {
  const navigate = useNavigate();

  const leftside = (
    <>
      <div className="flexRow">
        <H2 icon={<FaGraduationCap />}>Preschool</H2>
        <h3> - Ages 18 months to 5 years</h3>
      </div>

      <p className="secPoint">
        <FaHandsClapping />A structured, stimulating, theme based educational
        curriculum where we encourage children to experiment, explore &amp;
        experience the sheer joy of being a child
      </p>

      <p className="secPoint">
        <FaSun />
        Rate includes breakfast for early morning arrivals and ends at 8.30am
      </p>

      <p className="secPoint">
        <ImSpoonKnife />
        Rate includes lunch for 3/4 and full day attendees
      </p>

      <p className="secPoint">
        <FaApple />
        Rate includes a snack for the full day attendees which is served at
        4:00pm
      </p>

      <H2 icon={<FaHeart />}>Our Care</H2>

      <p className="secPoint">
        <FaHeart />
        Our staff are experienced at looking after toddlers including nappy
        changing
      </p>

      <p className="secPoint">
        <FaHeart />
        We offer a safe and quiet separate space for younger toddlers to rest
        during nap time
      </p>

      <p className="secPoint">
        <FaHeart />
        We have a toddler friendly toilet seat and also a separate toddler
        toilet to assist with toilet training
      </p>

      <button
        className="outerButton"
        onClick={() => navigate("/home/term-dates")}
      >
        See Term Dates
      </button>
    </>
  );

  const rightside = (
    <>
      <H2 icon={<FaClock />}>Preschool Hours</H2>

      <p>
        Starting times are a "not-before" time, and ending times are a
        "not-after" time.{" "}
      </p>

      <div className="flexRow">
        <h3>
          <FaClock /> SCHOOL OPENS:
        </h3>
        <h2>7:00</h2>
      </div>

      <div className="flexRow">
        <h3>
          <FaClock /> PRESCHOOL DAY STARTS:
        </h3>
        <h2>9:00</h2>
      </div>

      <div className="flexRow">
        <h3>
          <FaClock /> HALF DAY DEPARTURE:
        </h3>
        <h2>12:00</h2>
      </div>

      <div className="flexRow">
        <h3>
          <FaClock /> 3/4 DAY DEPARTURE:
        </h3>
        <h2>15:00</h2>
      </div>

      <div className="flexRow">
        <h3>
          <FaClock /> MON-THURS CLOSING TIME:
        </h3>
        <h2>18:00</h2>
      </div>
      <div className="flexRow">
        <h3>
          <FaClock /> FRIDAY CLOSING TIME:
        </h3>
        <h2>17:30</h2>
      </div>

      <p>
        You may collect your child/ren at any time during the course of the
        afternoon but PLEASE send us a WhatsApp to let us know you are on your
        way so that we have sufficient time to prepare your child for home time.
      </p>
    </>
  );

  return (
    <>
      <Book left={leftside} right={rightside} />
    </>
  );
}

/**
 * Preschool programme and activity information.
 *
 * This renders a two-page {@link Book} layout.
 */
function PreschoolActivities() {
  const leftside = (
    <>
      <H2 icon={<FaClipboardList />}>School Activities</H2>

      <h3>Our School Programme includes, inter alia, the following:</h3>

      <p>
        Activities are age appropriate and taught in English or Afrikaans
        <br />
        The scheduled days for activities may change from time to time
      </p>

      <p>
        Our lesson plans provide a 3-year strategy incorporating: Emotional and
        Social Development, Fine and Gross Motor Development along with
        Cognitive Development aiding in Numeracy, Literacy, Science, Art and
        School Readiness for Grade RR/R.
      </p>

      <p className="secPoint">
        <FaClipboardList />
        Each New Term incorporates a General Knowledge Theme.
      </p>

      <p className="secPoint">
        <FaClipboardList />
        If your child is absent or does not attend on the days we do the arts
        &amp; crafts, we will do our best to catch up with them, otherwise the
        blank page will be placed into their Portfolios which you can then do
        with them at home.
      </p>

      <p className="secPoint">
        <FaClipboardList />
        STEAM Table activities are set out from 7.00 – 8.45 daily. Vital skills
        together with the learning areas for the week are incorporated into
        these activities.
      </p>

      <p className="secPoint">
        <FaClipboardList />
        If your child/ren only comes to school at 8.45 or later, they will miss
        out on these essential activities. Please try to get your child to
        school by 8.15/30 to take part in these activities.
      </p>
    </>
  );

  const rightside = (
    <>
      <H2 icon={<FaClipboardList />}>Examples of activities offered:</H2>

      <p className="secPoint">
        <FaClipboardList />
        New General Theme and art/craft weekly.
      </p>

      <p className="secPoint">
        <FaClipboardList />
        To encourage positive behaviour, each child will have a reward chart –
        once complete, they will have a chance to choose something from the
        surprise bag. Each child WILL have a turn!
      </p>

      <p className="secPoint">
        <FaClipboardList />
        Water and sand play, weather dependent.
      </p>

      <p className="secPoint">
        <FaClipboardList />
        Texture time (important for tactile/sensory development).
      </p>

      <p className="secPoint">
        <FaClipboardList />
        Visual, auditory &amp; oral activities.
      </p>

      <p className="secPoint">
        <FaClipboardList />
        Role playing (e.g. washing babies, dishes, jobs).
      </p>

      <p className="secPoint">
        <FaClipboardList />
        Dress Up days.
      </p>

      <p className="secPoint">
        <FaClipboardList />
        Easter Dress Up and Easter Treat Hunt.
      </p>

      <p className="secPoint">
        <FaClipboardList />
        Year End Christmas Party
      </p>
    </>
  );

  return <Book left={leftside} right={rightside} />;
}
