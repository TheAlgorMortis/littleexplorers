import "./Bodies.css";
import { useNavigate } from "react-router-dom";
import type { ReactNode } from "react";
import { MdSmartToy } from "react-icons/md";
import { FaHatCowboy } from "react-icons/fa6";
import { MdFamilyRestroom } from "react-icons/md";
import {
  FaAllergies,
  FaApple,
  FaBed,
  FaBook,
  FaBus,
  FaCalendarAlt,
  FaClipboardList,
  FaExclamationTriangle,
  FaFutbol,
  FaGraduationCap,
  FaHeart,
  FaBirthdayCake,
  FaInfoCircle,
  FaMoneyBillWave,
  FaParking,
  FaPhone,
  FaPills,
  FaPuzzlePiece,
  FaShieldAlt,
  FaSuitcase,
  FaSun,
  FaTag,
  FaThermometerHalf,
  FaTshirt,
  FaTint,
  FaTree,
  FaUserFriends,
  FaVirus,
  FaWhatsapp,
} from "react-icons/fa";
import { PiGraphBold } from "react-icons/pi";
import { FaHandsClapping } from "react-icons/fa6";
import { LuSpeech } from "react-icons/lu";
import { ImSpoonKnife } from "react-icons/im";
import H2 from "./H2";
// Ported PHP components
import Book from "./book";
import Collection from "./collection";

/**
 * Top-level Home page component.
 *
 * Builds the section list passed to {@link Collection} and renders each section
 * as a paged {@link Book} where needed.
 */
export default function Home() {
  const contents = [
    {
      name: "Welcome",
      url: "welcome",
      content: <WhatWeOffer />,
    },
    {
      name: "Term Dates",
      url: "term-dates",
      content: <TermDates />,
    },
    {
      name: "Day-to-Day",
      url: "daily",
      content: <DayToDay />,
    },
    {
      name: "Formalities",
      url: "formalities",
      content: <Formalities />,
    },
    {
      name: "Website Info",
      url: "website-info",
      content: <WebsiteInfo />,
    },
  ];

  return <Collection base="home" contents={contents} />;
}

/**
 * Home content: an overview of who Little Explorers are and what is offered.
 *
 * This renders a two-page {@link Book} layout.
 */
function WhatWeOffer() {
  const navigate = useNavigate();
  const leftside = (
    <>
      <H2 icon={<FaUserFriends />}>Who Are We?</H2>

      <div className="quote">
        <p>
          Little Explorers is a Christian based Preschool and Aftercare where
          our morals, values and ethos seek to align with the Christian way of
          life through our actions, engagement and our uniquely designed
          curriculum which is presented to our Little Explorers.
          <br />
          <br />
          We endeavour to incorporate this in an engaging, hands-on environment
          of a unified community of love, learning and mutual respect between
          parents, children, educators and those following differing faiths. We
          welcome families of all faiths, and we respect and modify our
          programme accordingly.
        </p>
      </div>

      <H2 icon={<FaClipboardList />}>What We Offer</H2>

      <p className="secPoint">
        <FaGraduationCap />
        Qualified and passionate Educators with First Aid Training
      </p>

      <p className="secPoint">
        <FaHeart />
        Quality care in a happy &amp; welcoming home-based setting
      </p>

      <p className="secPoint">
        <PiGraphBold /> A holistic approach inspiring children to learn, play
        &amp; socialise
      </p>

      <p className="secPoint">
        <FaHandsClapping /> A structured, stimulating, theme based educational
        curriculum where we encourage children to experiment, explore &amp;
        experience the sheer joy of being a child
      </p>

      <p className="secPoint">
        <LuSpeech />
        English and Afrikaans
      </p>

      <p className="secPoint">
        <FaWhatsapp />
        All correspondence is done via WhatsApp. WhatsApp groups will be created
        which will be used for general correspondence, and individual/private
        correspondence will be done directly to the parents.
      </p>
      <button className="outerButton" onClick={() => navigate("/contact")}>
        Get In Touch
      </button>
    </>
  );

  const rightside = (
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

      <button className="outerButton" onClick={() => navigate("/aftercare")}>
        Learn More <FaBus />
      </button>

      <div className="smallspacer"></div>

      <div className="flexRow">
        <H2 icon={<FaGraduationCap />}>Preschool</H2>
        <h3> - Ages 18 months to 5 years</h3>
      </div>

      <p className="secPoint">
        <FaHandsClapping /> A structured, stimulating, theme based educational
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

      <button className="outerButton" onClick={() => navigate("/preschool")}>
        Learn More <FaGraduationCap />
      </button>
    </>
  );

  return <Book left={leftside} right={rightside} />;
}

/**
 * Home content: day-to-day formalities and policies.
 */
function Formalities() {
  return <Book left={<FormalitiesLeft />} right={<FormalitiesRight />} />;
}

/**
 * Left page for {@link Formalities}.
 */
function FormalitiesLeft() {
  return (
    <>
      <H2 icon={<FaShieldAlt />}>Security Measures</H2>

      <p className="secPoint">
        No children will be allowed to go home with anybody else other than you
        the parent or the person authorized on your enrolment form. Should you
        wish your child to go home with another person on a “once off” basis,
        please let me know beforehand via WhatsApp.
      </p>

      <p className="secPoint">
        Once we have handed your child to you at the end of the school day, they
        become your responsibility. Please ensure they do not run off unattended
        and use of the Jungle Gym and equipment as it is at your risk after
        school hours. We will be otherwise occupied with the other children
        awaiting their parent’s arrival.
      </p>

      <H2 icon={<FaMoneyBillWave />}>Fees</H2>

      <p className="secPoint">
        Fees are payable in advance, and are due by the 1st of each month.
      </p>

      <p className="secPoint">
        Please contact us if you have any questions regarding fees.
      </p>

      <H2 icon={<FaExclamationTriangle />}>Staff Unavailability</H2>
      <p className="secPoint">
        It is possible that on the rare occasion I may need to take a few hours
        off school to attend my own children’s school events. You will be given
        timeous notification thereof, where you could then decide not to send
        your child to school that day. Please be reassured that I will ensure
        that we have enough teachers on duty who will love & care for your
        children in the event that I am away.
      </p>
    </>
  );
}

/**
 * Right page for {@link Formalities}.
 */
function FormalitiesRight() {
  return (
    <>
      <H2 icon={<FaPhone />}>Please Update Us</H2>

      <p className="secPoint">
        <FaPhone />
        When any of your contact details change.
      </p>

      <p className="secPoint">
        <FaPhone />
        When your child will be absent
      </p>

      <p className="secPoint">
        <FaPhone />
        In the case of extra-murals for Aftercare children, notify us if your
        child is not attending their regular extra-mural on any day
      </p>
      <H2 icon={<FaParking />}>Car Parking</H2>

      <p className="secPoint">
        PLEASE do not park in or obstruct any of my neighbour’s driveways or
        pull onto their pavements, especially the home directly across the road.
        You are welcome to park in my driveway once the main gate is opened, but
        please never park in front of the gate blocking people from entering or
        leaving. When parking in the road, PLEASE park as close to the curb as
        possible to alleviate any problems with traffic flow.
      </p>

      <H2 icon={<FaExclamationTriangle />}>Leaving The School</H2>

      <p className="secPoint">
        Should it happen that this is not the “right” environment for your
        little one, I reserve the right to make a recommendation to you of a
        school that may be of more benefit to your child. This decision will not
        be taken lightly and will only be taken after all avenues have been
        explored and, one on one meetings with both the parents have been
        officiated.
      </p>
    </>
  );
}

/**
 * Home content: day-to-day guidance for parents (general, illness, allergies, and packing).
 */
function DayToDay() {
  return <Book left={<DayToDayLeft />} right={<DayToDayRight />} />;
}

/**
 * Left page for {@link DayToDay}.
 */
function DayToDayLeft() {
  return (
    <>
      <H2 icon={<FaHeart />}>Best For Your Children</H2>

      <p className="secPoint">
        <MdSmartToy />
        No toys are allowed at school, unless they are "comfort toys" or if the
        teachers specifically request it.
      </p>

      <h3>Illness</h3>

      <p className="secPoint">
        <FaVirus />
        Please do not bring your child to school if they are ill. There are many
        infectious diseases and we want to prevent them spreading.
      </p>

      <p className="secPoint">
        <FaExclamationTriangle />
        Please inform us if your child has been exposed to or has a contagious
        illness, including head lice.
      </p>

      <p className="secPoint">
        <FaThermometerHalf />
        If your child has a fever, they must be fever-free for 24 hours before
        returning to school.
      </p>

      <h3>Allergies and Medication</h3>

      <p className="secPoint">
        <FaAllergies />
        Please inform us of any allergies, including food and animals.
      </p>

      <p className="secPoint">
        <FaPills />
        Medication to be administered at school must be handed to the educator
        with clear dosage instructions.
      </p>

      <p className="secPoint">
        <FaPills />
        Any medication found in your child’s bag or on their person must be
        removed and given to the educator.
      </p>

      <p className="secPoint">
        <FaPhone />
        In the event of a medical emergency, parents will be responsible for all
        related costs.
      </p>
      <h3>Clothing</h3>

      <p className="secPoint">
        <FaTshirt />
        Ensure children are dressed appropriately for the weather and activities
        and wear suitable footwear.
      </p>

      <p className="secPoint">
        <FaTag />
        Please label ALL clothing items and personal belongings.
      </p>

      <p className="secPoint">
        <FaSuitcase /> A spare set of clothing must be supplied and kept at
        school at all times.
      </p>
    </>
  );
}

/**
 * Right page for {@link DayToDay}.
 */
function DayToDayRight() {
  return (
    <>
      <h3>Outdoor Safety</h3>
      <p className="secPoint">
        <FaSun />
        Please apply sunscreen to your children before they come to school.
        Should your children stay for Aftercare, we will reapply sunscreen if
        they will be participating in water play.
      </p>

      <p className="secPoint">
        <FaHatCowboy />
        Hats must be clearly marked for hygienic reasons, and placed on the
        hooks provided.
      </p>

      <p className="secPoint">
        <FaSun />
        If children do not have a hat or are not wearing sunscreen, they will
        not be allowed to play outside.
      </p>
      <H2 icon={<FaSuitcase />}>What To Pack</H2>

      <p className="secPoint">
        <FaTint /> A clearly labelled water bottle
      </p>

      <p className="secPoint">
        <FaSuitcase />
        Spare clothes
      </p>

      <p className="secPoint">
        <FaPills />
        Nappies and wipes (if required)
      </p>

      <p className="secPoint">
        <FaBed /> A blanket (if your child sleeps)
      </p>

      <p className="secPoint">
        <FaSun /> A hat and sunscreen
      </p>

      <p className="secPoint">
        <FaApple /> A mid-morning snack (keep these healthy and nut-free)
      </p>

      <H2 icon={<FaBirthdayCake />}>Birthdays</H2>
      <p className="secPoint">
        We celebrate your child’s birthday at school with a very special
        BIRTHDAY RING. We make it a special occasion and request that you please
        provide small cupcakes OR cake OR a small treat on the BIG day.
      </p>
    </>
  );
}

/**
 * Home content: term dates and public holidays.
 *
 * This renders a two-page {@link Book} layout.
 */
function TermDates() {
  const leftside = (
    <>
      <H2 icon={<FaCalendarAlt />}>Little Explorers Term Dates 2026</H2>

      <p>
        The Term Dates for Little Explorers Aftercare and Preschool are
        established per the Government School Terms specifically Fairmont High
        School.
      </p>

      <table className="tabular standout">
        <tbody>
          <tr className="backpurple">
            <th>Term</th>
            <th>First Day</th>
            <th>Last Day</th>
          </tr>

          <tr className="backorange">
            <td>Holiday Club</td>
            <td>Monday 12 January</td>
            <td>Tuesday 13 January</td>
          </tr>

          <tr className="backgreen">
            <td>Term 1</td>
            <td>Wednesday 14 January</td>
            <td>Friday 27 March</td>
          </tr>

          <tr className="backgreen">
            <td>Holiday Club</td>
            <td>Monday 30 March</td>
            <td>Tuesday 7 April</td>
          </tr>

          <tr className="backblue">
            <td>Term 2</td>
            <td>Wednesday 8 April</td>
            <td>Friday 26 June</td>
          </tr>

          <tr className="backblue">
            <td>Holiday Club</td>
            <td>Monday 29 June</td>
            <td>Monday 20 July</td>
          </tr>

          <tr className="backpink">
            <td>Term 3</td>
            <td>Tuesday 21 July</td>
            <td>Wednesday 23 September</td>
          </tr>

          <tr className="backpink">
            <td>Holiday Club</td>
            <td>Friday 25 September</td>
            <td>Monday 5 October</td>
          </tr>

          <tr className="backred">
            <td>Term 4</td>
            <td>Tuesday 6 October</td>
            <td>Friday 9 December</td>
          </tr>

          <tr className="backred">
            <td>Holiday Club</td>
            <td>Thursday 10 December</td>
            <td>Monday 15 December</td>
          </tr>
        </tbody>
      </table>
    </>
  );

  const rightside = (
    <>
      <H2 icon={<FaCalendarAlt />}>Public Holidays</H2>

      <p>
        The school is closed on ALL Public holidays as well as on a Friday or
        Monday should a Public Holiday fall on a Thursday or Tuesday.
      </p>

      <table className="tabular standout">
        <tbody>
          <tr className="backgreen">
            <td>Term 1</td>
            <td>
              Saturday 21 March
              <br />
              Tuesday 21 March
              <br />
              Friday 3 April
            </td>
            <td>
              Human Rights Day
              <br />
              Good Friday
              <br />
              Family Day
            </td>
          </tr>

          <tr className="backblue">
            <td>Term 2</td>
            <td>
              Monday 27 April
              <br />
              Friday 1 May
              <br />
              Monday 15 June
              <br />
              Tuesday 16 June
            </td>
            <td>
              Workers Day
              <br />
              WCED School Holiday
              <br />
              Workers Day
              <br />
              Youth Day
            </td>
          </tr>

          <tr className="backpink">
            <td>Term 3</td>
            <td>
              Sunday 09 August
              <br />
              Monday 10 August
              <br />
              Thursday 24 September
            </td>
            <td>
              National Women’s Day
              <br />
              Public Holiday
              <br />
              Heritage Day
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );

  return <Book left={leftside} right={rightside} />;
}

/**
 * Home content: website privacy and disclaimer information.
 */
function WebsiteInfo() {
  const leftside = (
    <>
      <H2 icon={<FaInfoCircle />}>Little Explorers Web Site Information</H2>

      <h3>Privacy Policy</h3>
      <p>
        Little Explorers respects the privacy of visitors to this web site. We
        record usage statistics of this site (number of visitors). No attempt is
        made to identify visitors. No other information is collected about
        visitors. Your email address cannot be recorded by this site. We will
        record your email address or other personal details only if you send us
        a message. If you have any questions regarding any matters related to
        your privacy, or if you believe there has been a breach of your privacy,
        please contact us.
      </p>

      <h3>Web Site Disclaimer</h3>
      <p>
        This web site aims to provide information to current and prospective
        parents of young Little Explorers.Little Explorers disclaims all
        liability for any loss, damage or expense however caused, arising from
        the use of or reliance upon the information on this web site, and does
        not guarantee the completeness or accuracy of this information.
      </p>
    </>
  );

  const rightside = (
    <>
      <H2 icon={<MdFamilyRestroom />}>Help Us Improve</H2>
      <h3> A Generational project </h3>
      <p>
        This website started as an ongoing labour of love by Douglas Reid, the
        husband of the school owner, who maintained it from its origin up until
        2026. As of early 2026, Dylan Reid, the son of the school owner,
        renovated the site and ported it to modern technologies.
      </p>
      <h3>Comments or suggestions</h3>
      <p>
        If you have any comments or suggestions for improved or additional
        content please feel free to advise us using the email address published
        on this site or WhatsApp.
      </p>
    </>
  );

  return <Book left={leftside} right={rightside} />;
}
