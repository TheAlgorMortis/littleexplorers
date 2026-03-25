import "./Bodies.css";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useLocation, useParams } from "react-router-dom";
import {
  FaApple,
  FaBook,
  FaBus,
  FaClipboardList,
  FaExclamationTriangle,
  FaFutbol,
  FaGraduationCap,
  FaInfoCircle,
  FaClock,
  FaPuzzlePiece,
  FaTree,
} from "react-icons/fa";
import { ImSpoonKnife } from "react-icons/im";

import Book from "./book";
import Collection from "./collection";
import H2 from "./H2";

/**
 * Top-level Aftercare page component.
 *
 * Builds the section list passed to {@link Collection} and renders each section
 * as a paged {@link Book}.
 */
export default function Aftercare() {
  const { bookUrl } = useParams();
  const location = useLocation();

  const tmap: Record<string, string> = {
    "general-info": "",
    homework: "Homework | ",
    transport: "Transport | ",
  };

  const canonical = `${window.location.origin}${location.pathname}`;
  const title = bookUrl
    ? `${tmap[bookUrl]}Aftercare | Little Explorers | Durbanville`
    : "Aftercare | Little Explorers Aftercare and Preschool | Durbanvile";
  const description =
    "Aftercare located in Valmary Park. Enquire at 083 384 0914. The best love and care for your children.";
  const contents = [
    { name: "General Info", url: "general-info", content: <Welcome /> },
    {
      name: "Homework",
      url: "homework",
      content: <AcGrades />,
    },
    { name: "Transport", url: "transport", content: <AcTransport /> },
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
      <Collection base="aftercare" contents={contents} />;
    </>
  );
}

/**
 * Aftercare overview and key notes.
 *
 * This renders a two-page {@link Book} layout.
 */
function Welcome() {
  const navigate = useNavigate();

  const leftside = (
    <>
      <div className="flexRow">
        <H2 icon={<FaBus />}>Aftercare</H2>
        <h3> - Grade R, RR, 1-3</h3>
      </div>

      <p className="secPoint">
        <FaBus />
        Transport at day end back to Little Explorers
      </p>

      <p className="secPoint">
        <FaFutbol />
        Transport back to Aftercare after sport practices &amp; extra classes
        (not to and from sport matches)
      </p>

      <p className="secPoint">
        <ImSpoonKnife />
        Nutritious home cooked lunch, with a few options
      </p>

      <p className="secPoint">
        <FaApple />
        4pm afternoon snack
      </p>

      <p className="secPoint">
        <FaBook />
        One-on-one homework assistance, 45 minutes to max 1 hour per day.
        Fridays are no homework days
      </p>

      <p className="secPoint">
        <FaPuzzlePiece />
        Enrichment activities
      </p>

      <p className="secPoint">
        <FaTree />
        Outdoor play &amp; exploration encouraged
      </p>
      <p className="secPoint">
        <FaClock />
        Pickup: 18:00 latest on Monday to Thursday, 17:30 latest on Friday
      </p>

      <H2 icon={<FaExclamationTriangle />}>Please Note</H2>

      <p className="secPoint">
        <FaInfoCircle />
        No Aftercare on public and school holidays
      </p>

      <p className="secPoint">
        <FaInfoCircle />
        Closed from mid-December to mid-January
      </p>

      <p className="secPoint">
        <FaInfoCircle />
        Fees include Holiday Club attendance
      </p>

      <p className="secPoint">
        <FaInfoCircle />
        Holiday club runs from 7:00am to 5:30pm
      </p>
    </>
  );

  const rightside = (
    <>
      <H2 icon={<FaGraduationCap />}>Schools &amp; Grades</H2>

      <h3>Durbanville Preprimary School</h3>
      <p>
        We cater for English and Afrikaans children in grade R and RR from
        Durbanville Preprimary School.
      </p>

      <h3>Durbanville Preparatory School</h3>
      <p>
        We cater for grades 1, 2 and 3. Homework assistance is mainly for
        English children, but we also cater for Afrikaans children.
      </p>

      <button
        className="outerButton"
        onClick={() => navigate("/home/term-dates")}
      >
        See Term Dates
      </button>

      <H2 icon={<FaGraduationCap />}>Aftercare in 2027</H2>

      <p>
        In 2027, we intend to extend our home work hub and aftercare facility to
        children attending Durbanville Primary School.
      </p>
      <p>
        This will only cover grade 4. Homework assistance will be mainly for
        English children.
      </p>
    </>
  );

  return <Book left={leftside} right={rightside} />;
}

/**
 * Homework hub / grades and homework process.
 *
 * This renders a two-page {@link Book} layout.
 */
function AcGrades() {
  const leftside = (
    <>
      <H2 icon={<FaBook />}>
        Little Explorers Homework Hub / Aftercare <br />
        Homework information
      </H2>

      <p className="secPoint">
        <FaClipboardList />
        We provide homework assistance in both a group setting as well as
        one-on-one
      </p>

      <p className="secPoint">
        <FaClipboardList />
        Each child will receive 45 minutes up to a maximum of one hour of
        attention
      </p>

      <p className="secPoint">
        <FaClipboardList />
        Group sessions of up to 6 or 7 children will be used for activities that
        do not require one-on-one attention such as Grade2 speed tests,
        completion of worksheets, maths, dictation, spelling
      </p>

      <p className="secPoint">
        <FaClipboardList />
        After all children have completed the group sessions, children are
        recalled to complete one-on-one activities such as reading, counting,
        times tables
      </p>

      <p className="secPoint">
        <FaClipboardList />
        Group sessions are repeated for children returning from sports practices
        or extra murals
      </p>
    </>
  );

  const rightside = (
    <>
      <H2 icon={<FaInfoCircle />}>General Info</H2>

      <p className="secPoint">
        <FaClipboardList />
        If your child is disruptive in the group they will be asked twice to
        behave and then asked to leave on a 3rd occurrence. The child then will
        need to complete the group activities on their own, either at aftercare
        or at home
      </p>

      <p className="secPoint">
        <FaClipboardList />
        We continue homework assistance until 5:00-5:15. Often children are
        collected before they have completed all activities. In this case the
        child is expected to complete the activities at home
      </p>

      <p className="secPoint">
        <FaClipboardList />
        All homework performed at aftercare will be marked and corrections
        listed and each activity will be ticked off and signed by our staff
      </p>

      <p className="secPoint">
        <FaClipboardList />
        Parents are required to check their child/ren&apos;s homework daily and
        to co-sign the activity list
      </p>

      <p className="secPoint">
        <FaClipboardList />
        Parents need to supervise and/or assist with incomplete activities
      </p>

      <p className="secPoint">
        <FaClipboardList />
        Aftercare staff do make comments on activities your child may be
        struggling with as well as give positive/affirming feedback{" "}
      </p>

      <p className="secPoint">
        <FaClipboardList />
        From time to time general feedback may be communicated on the parents
        WhatsApp group and individual feedback directly to parents on WhatsApp
      </p>

      <p className="secPoint">
        <FaClipboardList />
        We do not assist children to prepare oral presentations, but will assist
        by practicing these with them once the parent has created the
        presentation
      </p>
    </>
  );

  return <Book left={leftside} right={rightside} />;
}

/**
 * Transport process and related general information.
 *
 * This renders a two-page {@link Book} layout.
 */
function AcTransport() {
  const leftside = (
    <>
      <H2 icon={<FaBus />}>
        Little Explorers Homework Hub / Aftercare <br />
        Transport information
      </H2>

      <p className="secPoint">
        <FaBus />
        We use a transport provider with a valid Professional Drivers Permit to
        transport children safely from the schools
      </p>

      <p className="secPoint">
        <FaBus />
        One of our staff members will meet your child/ren at the designated
        gates
      </p>

      <p className="secPoint">
        <FaBus />
        Your child will be escorted to the bus and assisted to board
      </p>

      <p className="secPoint">
        <FaBus />
        We transport children after classes end as well as from sports practices
        and agreed extramural activities
      </p>
    </>
  );

  const rightside = (
    <>
      <H2 icon={<FaInfoCircle />}>General Info</H2>

      <p className="secPoint">
        <FaClipboardList />A contract is signed with the transport provider for
        each child
      </p>

      <p className="secPoint">
        <FaClipboardList />
        The cost is pre-paid for 5 days a week so we cannot refund or alter fees
        if the child skips days
      </p>

      <p className="secPoint">
        <FaClipboardList />
        If your child forgets to go to an extramural and comes to the gate at
        end of school, we are unable to take them back to the school from
        aftercare
      </p>

      <p className="secPoint">
        <FaClipboardList />
        If your child attends an extramural that does not start straight after
        the end of school (Grade 3s), we are unable to take them back to the
        school from aftercare. Children that attend sports that start after the
        lower grade&apos;s sports must wait at the school for their sports to
        start.
      </p>

      <p className="secPoint">
        <FaClipboardList />
        We do not transport children from sports matches as they do not end at
        specific times
      </p>

      <p className="secPoint">
        <FaClipboardList />
        Children are required to follow rules on the bus: wear seat belts, keep
        quiet, not hang out the windows, sit properly, not eat on the bus
      </p>

      <p className="secPoint">
        <FaClipboardList />
        Children are required to ensure their belongings are in their backpacks
        with the zips secured before leaving the school premises
      </p>
    </>
  );

  return <Book left={leftside} right={rightside} />;
}
