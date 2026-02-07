import "./Bodies.css";
import "../dad_one.css";
// Ported PHP components
import { FaChildReaching } from "react-icons/fa6";
import Aftercare from "../ported/aftercare";
import Activities from "../ported/activities";
import Ages from "../ported/ages";
import AcGrades from "../ported/ac-grades";
import AcHomework from "../ported/ac-homework";
import AcTransport from "../ported/ac-transport";
import ContactDetails from "../ported/contact-details";
import ContactForm from "../ported/contact-form";
import DailyRoutine from "../ported/daily-routine";
import ImportantStuff1 from "../ported/important-stuff-1";
import ImportantStuff2 from "../ported/important-stuff-2";
import Preschool from "../ported/preschool";
import SchoolHours from "../ported/school-hours";
import Sticky from "../ported/sticky";

/**
 * The home component for the Dylan Reid Personal website.
 */
export default function Home() {
  return (
    <div>
      <h2 className="sectionHeading">
        <FaChildReaching />
        Welcome to Little Explorers Aftercare and Preschool
      </h2>
      <div className="sectionBlock">
        <h3 className="sectionSubHeading">About us</h3>
      </div>

      <WhatWeOffer />

      <Aftercare />
      <Activities />
      <Ages />
      <AcGrades />
      <AcHomework />
      <AcTransport />
      <DailyRoutine />
      <Preschool />
      <SchoolHours />
      <ImportantStuff1 />
      <ImportantStuff2 />
      <Sticky />
      <ContactDetails />
      <ContactForm />
    </div>
  );
}

export function WhatWeOffer() {
  // In React, “include _top/_bottom” usually becomes a Layout component + head/meta.
  // Here I’m keeping it simple and just rendering the page content.
  return (
    <div>
      {/* If you use something like react-helmet, you’d set <title> and meta description with title/desc */}
      {/* <Helmet><title>{title}</title><meta name="description" content={desc} /></Helmet> */}

      <div className="pnllefthalf">
        <h1>What does Little Explorers offer?</h1>

        <div className="quote">
          <p>
            &ldquo;Little Explorers is a Christian based Preschool and Aftercare
            where our morals, values and ethos seek to align with the Christian
            way of life through our actions, engagement and our uniquely
            designed curriculum which is presented to our Little Explorers.
            <br />
            <br />
            We endeavour to incorporate this in an engaging, hands-on
            environment of a unified community of love, learning and mutual
            respect between parents, children, educators and those following
            differing faiths. We welcome families of all faiths, and we respect
            and modify our programme accordingly.&rdquo;
          </p>
        </div>

        <ul className="compressed">
          <li>Qualified &amp; passionate Educators with 1st Aid training</li>
          <li>Quality care in a happy &amp; welcoming home based setting</li>
          <li>
            A holistic approach where children are inspired to learn, play &amp;
            socialise
          </li>
          <li>
            A structured, stimulating, theme based educational curriculum where
            we encourage children to experiment, explore &amp; experience the
            sheer joy of being a child
          </li>
          <li>
            Language: Mainly English but we do cater for a small number of
            Afrikaans children
          </li>
          <li>
            All correspondence is done via WhatsApp. WhatsApp groups will be
            created which will be used for general correspondence, and
            individual/private correspondence will be done directly to the
            parents.
          </li>
        </ul>
      </div>

      <div className="ring" />

      <div className="pnlrighthalf">
        <div className="floatleft">
          <h1>Little Explorers operates two distinct services namely</h1>

          <div className="smallspacer" />

          <h1>Aftercare</h1>
          <h2>
            An aftercare facility offering afternoon care and homework
            assistance for children who are in grades R, RR, 1, 2 and 3
          </h2>

          <ul className="compressed">
            <li>Transport at day end back to Little Explorers</li>
            <li>
              Transport back to Aftercare after sport practices &amp; extra
              classes (not to and from sport matches)
            </li>
            <li>Nutritious home cooked lunch, with a few options</li>
            <li>4pm afternoon snack</li>
            <li>
              One-on-one homework assistance, 45 minutes to max 1 hour per day.
              Fridays are no homework days
            </li>
            <li>Enrichment activities</li>
            <li>Outdoor play &amp; exploration encouraged</li>
          </ul>

          <div className="smallspacer" />

          <h1>Preschool</h1>
          <h2>A preschool facility for children aged 18 months to 5 years</h2>

          <ul className="compressed">
            <li>
              A structured, stimulating, theme based educational curriculum
              where we encourage children to experiment, explore &amp;
              experience the sheer joy of being a child
            </li>
            <li>
              Rate includes breakfast for early morning arrivals and ends at
              8.30am
            </li>
            <li>Rate includes lunch for 3/4 and full day attendees</li>
            <li>
              Rate includes a snack for the full day attendees which is served
              at 4:00pm
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
