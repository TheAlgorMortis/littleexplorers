import { useState } from "react";
import "./Bodies.css";
import { Helmet } from "react-helmet-async";
import { useLocation, useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { MdSmartToy } from "react-icons/md";
import { FaHatCowboy } from "react-icons/fa6";
import { MdFamilyRestroom } from "react-icons/md";
import { FaThermometerEmpty } from "react-icons/fa";
import { FaPen } from "react-icons/fa";
import {
  FaApple,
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
  FaPuzzlePiece,
  FaShieldAlt,
  FaSun,
  FaTree,
  FaUserFriends,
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
  const { bookUrl } = useParams();
  const location = useLocation();

  const tmap: Record<string, string> = {
    welcome: "Welcome",
    "term-dates": "Term Dates",
    daily: "Day-to-day",
    formalities: "Formalities",
    "website-info": "Website Info",
  };
  const canonical = `${window.location.origin}${location.pathname}`;
  const title = bookUrl
    ? `${tmap[bookUrl]} | Little Explorers | Durbanville`
    : "Little Explorers Aftercare and Preschool | Durbanvile";
  const description =
    "Centrally Located in Valmary Park. Enquire at 083 384 0914. The best love and care for your children.";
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
      <Collection base="home" contents={contents} />;
    </>
  );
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
        <h3> - Grade R, RR, 1-4</h3>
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
        Please never park in front of the gate blocking people from entering or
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
      <H2 icon={<FaHeart />}>On The Daily</H2>

      <p className="secPoint">
        <MdSmartToy />
        No toys are allowed at school, unless they are "comfort toys" or if the
        teachers specifically request it.
      </p>

      <p className="secPoint">
        <FaThermometerEmpty />
        Please do not bring your child to school if they are ill. There are many
        infectious diseases and we want to prevent them spreading.
      </p>

      <p className="secPoint">
        <FaThermometerEmpty />
        If your child will be absent for the day, please let us know. A Whatsapp
        message will suffice.
      </p>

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
    </>
  );
}

/**
 * Right page for {@link DayToDay}.
 */
function DayToDayRight() {
  return (
    <>
      <H2 icon={<FaPen />}>Assessments</H2>
      <p className="secPoint">
        Assessments of your children are on-going. Progress Reports for the 4 to
        5 year old’s are issued at the end of every year, and Parent
        Appointments are set up in the last term of the year if you so wish.
        Should you however have ANY CONCERNS during the year, PLEASE come and
        address them with me. I too will make contact with you if I find any
        problem areas with your children in my capacity as a teacher, and make
        recommendation depending on the problem area noticed.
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
const termSchedules = {
  2026: {
    terms: [
      ["Term 1", "Wednesday 14 January", "Friday 27 March"],
      ["Term 2", "Wednesday 8 April", "Friday 26 June"],
      ["Term 3", "Tuesday 21 July", "Wednesday 23 September"],
      ["Term 4", "Tuesday 6 October", "Friday 9 December"],
    ],
    holidayClub: [
      ["Summer", "Monday 12 January", "Tuesday 13 January"],
      ["Autumn", "Monday 30 March", "Tuesday 7 April"],
      ["Winter", "Monday 29 June", "Monday 20 July"],
      ["Spring", "Friday 25 September", "Monday 5 October"],
      ["Summer", "Thursday 10 December", "Monday 15 December"],
    ],
  },
  2027: {
    terms: [
      ["Term 1", "Wednesday 13 January", "Friday 19 March"],
      ["Term 2", "Tuesday 6 April", "Friday 25 June"],
      ["Term 3", "Tuesday 20 July", "Wednesday 22 September"],
      ["Term 4", "Tuesday 5 October", "Wednesday 8 December"],
    ],
    holidayClub: [
      ["Summer", "Monday 11 January", "Tuesday 12 January"],
      ["Autumn", "Tuesday 23 March", "Monday 5 April"],
      ["Winter", "Monday 28 June", "Monday 19 July"],
      ["Spring", "Thursday 23 September", "Monday 4 October"],
      ["Summer", "Thursday 9 December", "Wednesday 15 December"],
    ],
  },
};

function DateTable({
  title,
  label,
  rows,
  year,
}: {
  title: string;
  label: string;
  rows: string[][];
  year: number;
}) {
  return (
    <section>
      <h3>{title}</h3>
      <table className={`tabular standout term-dates-table term-dates-table--${label.toLowerCase()}`} aria-label={title}>
        <thead>
          <tr>
            <th scope="col">{label}</th>
            <th scope="col">First Day</th>
            <th scope="col">Last Day</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, firstDay, lastDay]) => (
            <tr key={firstDay}>
              <td>{name}</td>
              <td>{firstDay} {year}</td>
              <td>{lastDay} {year}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function TermDates() {
  const [year, setYear] = useState<2026 | 2027>(2027);
  const schedule = termSchedules[year];
  const otherYear = year === 2027 ? 2026 : 2027;
  const leftside = (
    <>
      <H2 icon={<FaCalendarAlt />}>Little Explorers Term Dates {year}</H2>

      <button className="outerButton" onClick={() => setYear(otherYear)}>
        View {otherYear} dates
      </button>

      <p>
        The Term Dates for Little Explorers Aftercare and Preschool are
        established per the Government School Terms, specifically Fairmont High
        School.
      </p>

      <DateTable title="School Terms" label="Term" rows={schedule.terms} year={year} />
      <DateTable title="Holiday Club" label="Season" rows={schedule.holidayClub} year={year} />
    </>
  );

  const rightside = (
    <>
      <H2 icon={<FaCalendarAlt />}>Public Holidays {year}</H2>

      <p>
        The school is closed on ALL Public holidays as well as on a Friday or
        Monday should a Public Holiday fall on a Thursday or Tuesday.
      </p>

      {year === 2027 ? (
          <table className="tabular standout term-dates-table">
            <tbody>
              <tr className="date-tint-green">
                <td rowSpan={4}>Autumn / Term 1</td>
                <td>Sunday 21 March {year}</td>
                <td>Human Rights Day</td>
              </tr>
              <tr className="date-tint-green">
                <td>Monday 22 March {year}</td>
                <td>Public Holiday</td>
              </tr>
              <tr className="date-tint-green">
                <td>Friday 26 March {year}</td>
                <td>Good Friday</td>
              </tr>
              <tr className="date-tint-green">
                <td>Monday 29 March {year}</td>
                <td>Family Day</td>
              </tr>
              <tr className="date-tint-blue">
                <td rowSpan={4}>Term 2</td>
                <td>Monday 26 April {year}</td>
                <td>School Holiday</td>
              </tr>
              <tr className="date-tint-blue">
                <td>Tuesday 27 April {year}</td>
                <td>Freedom Day</td>
              </tr>
              <tr className="date-tint-blue">
                <td>Saturday 1 May {year}</td>
                <td>Workers Day</td>
              </tr>
              <tr className="date-tint-blue">
                <td>Wednesday 16 June {year}</td>
                <td>Youth Day</td>
              </tr>
              <tr className="date-tint-periwinkle">
                <td rowSpan={2}>Term 3</td>
                <td>Monday 9 August {year}</td>
                <td>National Women’s Day</td>
              </tr>
              <tr className="date-tint-periwinkle">
                <td>Friday 24 September {year}</td>
                <td>Heritage Day</td>
              </tr>
            </tbody>
          </table>
      ) : (
        <table className="tabular standout term-dates-table">
          <tbody>
            <tr className="date-tint-green">
              <td rowSpan={3}>Term 1</td>
              <td>Saturday 21 March {year}</td>
              <td>Human Rights Day</td>
            </tr>
            <tr className="date-tint-green">
              <td>Friday 3 April {year}</td>
              <td>Good Friday</td>
            </tr>
            <tr className="date-tint-green">
              <td>Monday 6 April {year}</td>
              <td>Family Day</td>
            </tr>

            <tr className="date-tint-blue">
              <td rowSpan={4}>Term 2</td>
              <td>Monday 27 April {year}</td>
              <td>Freedom Day</td>
            </tr>
            <tr className="date-tint-blue">
              <td>Friday 1 May {year}</td>
              <td>Workers Day</td>
            </tr>
            <tr className="date-tint-blue">
              <td>Monday 15 June {year}</td>
              <td>School Holiday</td>
            </tr>
            <tr className="date-tint-blue">
              <td>Tuesday 16 June {year}</td>
              <td>Youth Day</td>
            </tr>

            <tr className="date-tint-periwinkle">
              <td rowSpan={3}>Term 3</td>
              <td>Sunday 9 August {year}</td>
              <td>National Women’s Day</td>
            </tr>
            <tr className="date-tint-periwinkle">
              <td>Monday 10 August {year}</td>
              <td>Public Holiday</td>
            </tr>
            <tr className="date-tint-periwinkle">
              <td>Thursday 24 September {year}</td>
              <td>Heritage Day</td>
            </tr>
          </tbody>
        </table>
      )}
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
      <h3> A Generational Project </h3>
      <p>
        This website started as an ongoing labour of love by Douglas Reid, the
        husband of the school owner, who maintained it from its origin up until
        2026. As of early 2026, Dylan Reid, the son of the school owner,
        renovated the site and ported it to modern technologies.
      </p>
      <h3>Comments or Suggestions</h3>
      <p>
        If you have any comments or suggestions for improved or additional
        content please feel free to advise us using the email address published
        on this site or WhatsApp.
      </p>
    </>
  );

  return <Book left={leftside} right={rightside} />;
}
