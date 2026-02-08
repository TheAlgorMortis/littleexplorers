import "./Bodies.css";
import Book from "./book";
import Collection from "./collection";

/**
 * The Aftercare component for the littleexplorers website
 */
export default function Aftercare() {
  const contents = [
    { name: "Aftercare", url: "home", content: <AcHome /> },
    { name: "Grades", url: "grades", content: <AcGrades /> },
    { name: "Homework", url: "homework", content: <AcHomework /> },
    { name: "Transport", url: "transport", content: <AcTransport /> },
  ];

  return (
    <div>
      <Collection base="aftercare" contents={contents} />
    </div>
  );
}

function AcHome() {
  const leftside = (
    <>
      <div className="floatleft">
        <h2>Aftercare</h2>
        <h3>
          An aftercare facility offering afternoon care and homework assistance
          for children who are in grades R, RR, 1, 2 and 3
        </h3>

        <ul className="expanded">
          <li>Transport at day end back to Little Explorers</li>
          <li>
            Transport back to Aftercare after sport practices & extra classes
            (not to and from sport matches)
          </li>
          <li>Nutritious home cooked lunch, with a few options</li>
          <li>4pm afternoon snack</li>
          <li>
            One-on-one homework assistance, 45 minutes to max 1 hour per day.
            Fridays are no homework days
          </li>
          <li>Enrichment activitievs</li>
          <li>Outdoor play & exploration encouraged</li>
        </ul>
      </div>
    </>
  );

  return <Book left={leftside} right={<></>} />;
}

function AcGrades() {
  const leftside = (
    <>
      <h2>
        Little Explorers Homework Hub / Aftercare <br />
        Grades information
      </h2>

      <h3>
        <br />
        We currenlty offer aftercare facilities to children attending
        Durbanville Preprimary School
      </h3>

      <p>
        This covers grades R and RR and we cater for both English and Afrikaans
        children.
      </p>

      <h3>
        <br />
        We also currently offer a home work hub and aftercare facility to
        children attending Durbanville Preparatory School
      </h3>

      <p>
        This covers grades 1, 2 and 3. Homework assistance is mainly for English
        children but we also cater for Afrikaans children.
      </p>

      <h3>
        <br />
        In 2027 we intend to extend our home work hub and aftercare facility to
        children attending Durbanville Primary School
      </h3>

      <p>
        This will only cover grade 4. Homework assistance will be mainly for
        English children.
      </p>
    </>
  );

  const rightside = (
    <>
      <h2>General Info</h2>

      <ul className="expanded">
        <li>Excludes all public holidays</li>
        <li>Closed from mid-December to mid-January</li>
        <li>Fees include Holiday Club attendance</li>
        <li>Holiday club runs from 7:00am to 5:30pm</li>
        <li>See Term Dates, under Info for Holiday Club dates</li>
      </ul>
    </>
  );

  return <Book left={leftside} right={rightside} />;
}

function AcHomework() {
  const leftside = (
    <>
      <h2>
        Little Explorers Homework Hub / Aftercare <br />
        Homework information
      </h2>

      <ul className="expanded">
        <li>
          We provide homework assistance in both a group setting as well as
          one-on-one
        </li>
        <li>
          Each child will recieve 45 minutes up to a maximum of one hour of
          attention
        </li>
        <li>
          Group sessions of up to 6 or 7 children will be used for acivities
          that do not require one-on-one attention such as Grade2 speed tests,
          completion of worksheets, maths, dictation, spelling
        </li>
        <li>
          After all children have completed the group sessions, children are
          recalled to complete one-on-one activities such as reading, counting,
          times tables
        </li>
        <li>
          Group sessions are repeated for children returning from sports
          pracices or exra murals
        </li>
      </ul>
    </>
  );

  const rightside = (
    <>
      <h2>General Info</h2>

      <ul className="expanded">
        <li>
          If your child is disruptive in the group they will be asked twice to
          behave and then asked to leave on a 3rd occurance. The child then will
          need to complete the group activites on their own, either at aftercare
          or at home
        </li>
        <li>
          We continue homework assistance until 5:00-5:15. Often children are
          collected before they have completed all activities. In this case the
          child is expected to complete the acivities at home
        </li>
        <li>
          All homework performed at aftercare will be marked and corrections
          listed and each activity will be ticked off and signed by our staff
        </li>
        <li>
          Parents are required to check their child/ren&apos;s homework daily
          and to co-sign the activity list
        </li>
        <li>
          Parents need to supervise and/or assist with incomplete activities
        </li>
        <li>
          Aftercare staff do make comments on activities your child may be
          struggling with as well as give positive/afirming feedback{" "}
        </li>
        <li>
          From time to time general feedback may be communicated on the parents
          WhatsApp group and individual feedback directly to parents on WhatsApp
        </li>
        <li>
          We do not assist children to prepare oral presentations, but will
          assist by practicing these with them once the parent has created the
          presnetation
        </li>
      </ul>
    </>
  );

  return <Book left={leftside} right={rightside} />;
}

function AcTransport() {
  const leftside = (
    <>
      <h2>
        Little Explorers Homework Hub / Aftercare <br />
        Transport information
      </h2>

      <ul className="expanded">
        <li>
          We use a transport provider with a valid Professional Drivers Permit
          to transport children safely from the schools
        </li>
        <li>
          One of our staff members will meet your child/ren at the designated
          gates
        </li>
        <li>Your child will be escorted to the bus and assisted to board</li>
        <li>
          We transport children after classes end as well as from sports
          practices and agreed extramural acivities
        </li>
      </ul>
    </>
  );

  const rightside = (
    <>
      <h2>General Info</h2>

      <ul className="expanded">
        <li>A contract is signed with the transport provider for each child</li>
        <li>
          The cost is pre-paid for 5 days a week so we cannot refund or alter
          fees if the child skips days
        </li>
        <li>
          If your child forgets to go to an extramural and comes to the gate at
          end of school, we are unable to take them back to the school from
          aftercare
        </li>
        <li>
          If your child attends an extramural that does not start sraight after
          the end of school (Grade 3s), we are unable to take them back to the
          school from aftercare. Children that attend sports that start after
          the lower grade&apos;s sports must wait ar the school for their sports
          to start.
        </li>
        <li>
          We do not transport children from sports matches as they do not end at
          specific times
        </li>
        <li>
          Children are required to follow rules on the bus: wear seat belts,
          keep quiet, not hang out the windows, sit properly, not eat on the bus
        </li>
        <li>
          Children are required to esure their belongings are in their backpacks
          with the zips secured before leaving the school premises
        </li>
      </ul>
    </>
  );

  return <Book left={leftside} right={rightside} />;
}
