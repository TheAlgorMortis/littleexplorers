import "./Bodies.css";
import Book from "./book";
import Collection from "./collection";

/**
 * The preschool component for the littleexplorers website
 */
export default function Preschool() {
  const contents = [
    { name: "Preschool", url: "home", content: <PrHome /> },
    { name: "Ages", url: "ages", content: <PrAges /> },
    { name: "Hours", url: "hours", content: <PrSchoolHours /> },
    { name: "Activities", url: "activities", content: <PrActivities /> },
  ];

  return (
    <div>
      <Collection base="preschool" contents={contents} />
    </div>
  );
}

function PrHome() {
  const leftside = (
    <>
      <div className="floatleft">
        <h2>Preschool</h2>
        <h3>A preschool facility for children aged 18 months to 5 years</h3>

        <ul className="expanded">
          <li>
            A structured, stimulating, theme based educational curriculum where
            we encourage children to experiment, explore & experience the sheer
            joy of being a child
          </li>
          <li>
            Rate includes breakfast for early morning arrivals and ends at
            8.30am
          </li>
          <li>Rate includes lunch for 3/4 and full day attendees</li>
          <li>
            Rate includes a snack for the full day attendees which is served at
            4:00pm
          </li>
        </ul>
      </div>
    </>
  );

  return <Book left={leftside} right={<></>} />;
}

function PrAges() {
  const leftside = (
    <>
      <h2>Prechool Ages</h2>
      <h3 className="largetext">
        We cater for English and Afrikaans preschoolers aged 18 months to 5
        years old
      </h3>

      <ul className="expanded">
        <li>
          Our staff are exprienced at looking after toddlers including nappy
          changing
        </li>
        <li>
          We offer a safe and quiet seperate space for younger toddlers to rest
          during nap time
        </li>
        <li>
          We have a toddler friendly toilet seat and also a separate toddler
          toilet to assist with toilet training
        </li>
      </ul>
    </>
  );

  return <Book left={leftside} right={<></>} />;
}

function PrSchoolHours() {
  const leftside = (
    <>
      <h2>Prechool Hours</h2>
      <h3 className="largetext">
        Children to PLEASE be at school by the LATEST 9:00am
      </h3>
      <p>
        Starting times are a "not-before" time, and ending times are a
        "not-after" time.{" "}
      </p>

      <h4>Morning Arrival</h4>
      <ul className="expanded">
        <li>7:00</li>
      </ul>

      <h4>HALF DAY DEPARTURE:</h4>
      <ul className="expanded">
        <li>12.00</li>
      </ul>

      <h4>3/4 DAY DEPARTURE:</h4>
      <ul className="expanded">
        <li>15.00</li>
      </ul>

      <h4>FULL DAY DEPARTURE:</h4>
      <ul className="expanded">
        <li>up to 18.00</li>
      </ul>

      <p>
        You may collect your child/ren at any time during the course of the
        afternoon but PLEASE send us a WhatsApp to let us know you are on your
        way so that we have sufficient time to prepare your child for home time.
      </p>
    </>
  );

  return <Book left={leftside} right={<></>} />;
}

function PrActivities() {
  const leftside = (
    <>
      <h2>SCHOOL ACTIVITIES</h2>
      <h3>Our School PROGRAMME includes, inter alia, the following:</h3>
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

      <ul className="standard">
        <li>Each New Term incorporates a General Knowledge Theme.</li>
        <li>
          If your child is absent or does not attend on the days we do the arts
          & crafts, we will do our best to catch up with them, otherwise the
          blank page will be placed into their Portfolios which you can then do
          with them at home.
        </li>
        <li>
          STEAM Table activities are set out from 7.00 – 8.45 daily. Vital
          skills together with the learning areas for the week are incorporated
          into these activities.
        </li>
        <li>
          If your child/ren only comes to school at 8.45 or later, they will
          miss out on these essential activities. Please try to get your child
          to school by 8.15/30 to take part in these activities.
        </li>
      </ul>
    </>
  );

  const rightside = (
    <>
      <h3>Examples of activies offered:</h3>
      <ul className="standard">
        <li>New General Theme and art/craft weekly.</li>
        <li>
          To encourage positive behaviour, each child will have a reward chart –
          once complete, they will have a chance to choose something from the
          surprise bag. Each child WILL have a turn!
        </li>
        <li>Water and sand play, weather dependant.</li>
        <li>Texture time (important for tactile/sensory development).</li>
        <li>Visual, auditory & oral activities.</li>
        <li>Role playing (e.g. washing babies, dishes, jobs).</li>
        <li>Dress Up days.</li>
        <li>Easter Dress Up and Easter Treat Hunt.</li>
        <li>Year End Christmas Party</li>
      </ul>
    </>
  );

  return <Book left={leftside} right={rightside} />;
}
