// Home.tsx
import "./Bodies.css";
// Ported PHP components
import Book from "./book";
import Collection from "./collection";

export default function Home() {
  const contents = [
    {
      name: "What We Offer",
      url: "what-we-offer",
      content: <WhatWeOffer />,
    },
    {
      name: "Important Stuff",
      url: "important-stuff",
      content: <ImportantStuff />,
    },
    {
      name: "Term Dates",
      url: "term-dates",
      content: <TermDates />,
    },
    {
      name: "Website Info",
      url: "website-info",
      content: <WebsiteInfo />,
    },
  ];

  return (
    <div>
      <Collection base="home" contents={contents} />
    </div>
  );
}

function WhatWeOffer() {
  const leftside = (
    <>
      <h2>What does Little Explorers offer?</h2>

      <div className="quote">
        <p>
          &ldquo;Little Explorers is a Christian based Preschool and Aftercare
          where our morals, values and ethos seek to align with the Christian
          way of life through our actions, engagement and our uniquely designed
          curriculum which is presented to our Little Explorers.
          <br />
          <br />
          We endeavour to incorporate this in an engaging, hands-on environment
          of a unified community of love, learning and mutual respect between
          parents, children, educators and those following differing faiths. We
          welcome families of all faiths, and we respect and modify our
          programme accordingly.&rdquo;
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
          A structured, stimulating, theme based educational curriculum where we
          encourage children to experiment, explore &amp; experience the sheer
          joy of being a child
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
    </>
  );

  const rightside = (
    <>
      <h2>Aftercare</h2>
      <h3>
        An aftercare facility offering afternoon care and homework assistance
        for children who are in grades R, RR, 1, 2 and 3
      </h3>

      <ul className="compressed">
        <li>Transport at day end back to Little Explorers</li>
        <li>
          Transport back to Aftercare after sport practices &amp; extra classes
          (not to and from sport matches)
        </li>
        <li>Nutritious home cooked lunch, with a few options</li>
        <li>4pm afternoon snack</li>
        <li>
          One-on-one homework assistance, 45 minutes to max 1 hour per day.
          Fridays are no homework days
        </li>
        <li>Enrichment activitievs</li>
        <li>Outdoor play &amp; exploration encouraged</li>
      </ul>

      <div className="smallspacer"></div>

      <h2>Preschool</h2>
      <h3>A preschool facility for children aged 18 months to 5 years</h3>

      <ul className="compressed">
        <li>
          A structured, stimulating, theme based educational curriculum where we
          encourage children to experiment, explore &amp; experience the sheer
          joy of being a child
        </li>
        <li>
          Rate includes breakfast for early morning arrivals and ends at 8.30am
        </li>
        <li>Rate includes lunch for 3/4 and full day attendees</li>
        <li>
          Rate includes a snack for the full day attendees which is served at
          4:00pm
        </li>
      </ul>
    </>
  );

  return <Book left={leftside} right={rightside} />;
}

/**
 * IMPORTANT STUFF
 * Split into two Books: important-stuff-1 and important-stuff-2
 * (pnllefthalf => left page, pnlrighthalf => right page, ring ignored)
 */
function ImportantStuff() {
  return (
    <>
      <Book left={<ImportantStuff1Left />} right={<ImportantStuff1Right />} />
      <Book left={<ImportantStuff2Left />} right={<ImportantStuff2Right />} />
    </>
  );
}

function ImportantStuff1Left() {
  return (
    <>
      <h2>Some important issues to note</h2>

      <h3>Basic</h3>

      <ul className="expanded">
        <li>
          PLEASE do not bring your child to school if they are ill. There are so
          many infectious diseases and we really do not want them spreading.
        </li>
        <li>
          Please inform us if your child has been exposed to a contagious
          illness, or has a contagious illness. This includes headlice.
        </li>
        <li>
          If your child has a fever, they need to be fever free for 24 hours
          BEFORE returning to school.
        </li>
        <li>
          Please let us know if your child has any allergies, this includes
          food, animals etc.
        </li>
        <li>
          If your child has any medication that needs to be administered at
          school, it needs to be handed to the educator in charge with clear
          instructions on dosage.
        </li>
        <li>
          If your child has any medication in their bag or on their person, this
          needs to be removed and given to the educator in charge.
        </li>
        <li>
          In the event that we need to take your child to see a doctor or to the
          emergency room, the parents will be responsible for payment.
        </li>
        <li>Please let us know if any of your contact details change.</li>
        <li>
          Please ensure your child is clothed appropriately for the weather and
          activities. Children should wear shoes that they can run and play in.
        </li>
        <li>Please label ALL your child’s clothing items and belongings.</li>
        <li>
          Please supply a spare set of clothing for your child at all times.
        </li>
      </ul>
    </>
  );
}

function ImportantStuff1Right() {
  return (
    <>
      <h2>Important Stuff (continued)</h2>

      <h3>What to bring</h3>

      <ul className="expanded">
        <li>A labelled water bottle</li>
        <li>Spare clothes</li>
        <li>Nappies / wipes (if required)</li>
        <li>A blanket (if your child sleeps)</li>
        <li>A hat and sunscreen</li>
      </ul>

      <h3>Snacks</h3>

      <ul className="expanded">
        <li>A mid-morning snack is provided by parents.</li>
        <li>Please keep snacks healthy and nut-free.</li>
      </ul>
    </>
  );
}

function ImportantStuff2Left() {
  return (
    <>
      <h2>Car Parking</h2>

      <p>
        PLEASE do not park in our driveway unless you have been allocated a
        parking bay.
      </p>

      <p>
        If you are dropping off or collecting your child, please park on the
        street and walk them in.
      </p>

      <p>
        Please be mindful of our neighbours, their driveways and access to their
        properties.
      </p>
    </>
  );
}

function ImportantStuff2Right() {
  return (
    <>
      <h2>Fees</h2>

      <ul className="expanded">
        <li>Fees are payable in advance.</li>
        <li>Fees are due by the 1st of each month.</li>
        <li>Please contact us if you have any queries regarding fees.</li>
      </ul>
    </>
  );
}

/**
 * TERM DATES
 * pnllefthalf => left, pnlrighthalf => right, ring ignored
 */
function TermDates() {
  const leftside = (
    <>
      <h2>Little Explorers Term Dates 2026</h2>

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
      <h3>Public Holidays</h3>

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
 * WEBSITE INFO
 * pnllefthalf => left page; no pnlrighthalf in this file so right is blank
 */
function WebsiteInfo() {
  const leftside = (
    <>
      <h2>Little Explorers Web Site Information</h2>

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
        Little Explorers disclaims all liability for any loss, damage or expense
        however caused, arising from the use of or reliance upon the information
        on this web site, and does not guarantee the completeness or accuracy of
        this information.
      </p>

      <h3>Comments or suggestions</h3>
      <p>
        This web site aims to provide information to current and prospective
        parents of young Little Explorers. If you have any comments or
        suggestions for improved or additional content please feel free to
        advise us using the email address published on this site or WhatsApp.
      </p>
    </>
  );

  return <Book left={leftside} right={<></>} />;
}
