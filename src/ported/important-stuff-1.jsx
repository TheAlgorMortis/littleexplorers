import React from "react";

export default function ImportantStuff1() {
  return (
    <>
      <div className="pnllefthalf">
        <h1>Some important issues to note</h1>

        <h2>Basic</h2>

        <ul className="expanded">
          <li>
            PLEASE do not bring your child to school if they are ill. There are
            so many infectious diseases and we really want to prevent the spread
            of any illnesses.
          </li>
          <li>
            Please let me know if your child will be absent for the day – an SMS
            will be sufficient.
          </li>
          <li>
            NO TOYS ARE ALLOWED AT SCHOOL – unless they are “comfort toys, theme
            related or requested by myself.
          </li>
          <li>NO HAT/SUNSCREEN NO OUTSIDE PLAY in summer!</li>
          <li>
            PLEASE apply sunscreen to your child BEFORE they come to
            school.{" "}
          </li>
          <li>
            Should your child be staying for aftercare we will reapply sunscreen
            if the children will be participating in water play.{" "}
          </li>
          <li>
            HATS must be clearly marked for hygienic reasons and placed on the
            hooks provided.
          </li>
        </ul>

        <h2>Birthdays</h2>

        <p>
          We celebrate your child’s birthday at school with a very special
          BIRTHDAY RING. We make it a special occasion and request that you
          please provide small cupcakes OR cake OR a small treat on the BIG day.
        </p>
      </div>
      <div className="ring"></div>
      <div className="pnlrighthalf">
        <h2>Car Parking</h2>

        <p>
          PLEASE do not park in or obstruct any of my neighbour’s driveways or
          pull onto their pavements, especially the home directly across the
          road. You are welcome to park in my driveway once the main gate is
          opened, but please <strong>never park in front of the gate </strong>
          blocking people from entering or leaving. When parking in the road,
          PLEASE park as close to the curb as possible to alleviate any problems
          with traffic flow.
        </p>

        <h2>Security Measures</h2>
        <p>
          No children will be allowed to go home with anybody else other than
          you the parent or the person authorized on your enrolment form. Should
          you wish your child to go home with another person on a “once off”
          basis, please let me know beforehand via WhatsApp.
        </p>

        <h3 className="medtext">
          Once we have handed your child to you at the end of the school day,
          they become your responsibility. Please ensure they do not run off
          unattended and use of the Jungle Gym and equipment as it is at your
          risk after school hours. We will be otherwise occupied with the other
          children awaiting their parent’s arrival.
        </h3>

        <div className="next_page">
          <a className="grey" href="important-stuff-2.php">
            <img alt="" src="Images/next-page.png" />
          </a>
        </div>
      </div>
    </>
  );
}
