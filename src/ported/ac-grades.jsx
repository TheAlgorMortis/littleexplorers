import React from "react";

export default function AcGrades() {
  const title = "Little Explorers Preschool Web Site Information";
  const desc = "Little Explorers Aftercare and Preschool Durbanville";

  return (
    <>
      <div className="pnllefthalf">
        <h1>
          Little Explorers Homework Hub / Aftercare <br />
          Grades information
        </h1>

        <h2>
          <br />
          We currenlty offer aftercare facilities to children attending
          Durbanville Preprimary School
        </h2>

        <p>
          This covers grades R and RR and we cater for both English and
          Afrikaans children.
        </p>

        <h2>
          <br />
          We also currently offer a home work hub and aftercare facility to
          children attending Durbanville Preparatory School
        </h2>

        <p>
          This covers grades 1, 2 and 3. Homework assistance is mainly for
          English children but we also cater for Afrikaans children.
        </p>

        <h2>
          <br />
          In 2027 we intend to extend our home work hub and aftercare facility
          to children attending Durbanville Primary School
        </h2>

        <p>
          This will only cover grade 4. Homework assistance will be mainly for
          English children.
        </p>
      </div>
      <div className="ring"></div>
      <div className="pnlrighthalf">
        <h1>General Info</h1>

        <ul className="expanded">
          <li>Excludes all public holidays</li>
          <li>Closed from mid-December to mid-January</li>
          <li>Fees include Holiday Club attendance</li>
          <li>Holiday club runs from 7:00am to 5:30pm</li>
          <li>See Term Dates, under Info for Holiday Club dates</li>
        </ul>
      </div>
    </>
  );
}
