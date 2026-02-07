import React from "react";

export default function SchoolHours() {
  const title = "Little Explorers Preschool School Hours";
  const desc = "Little Explorers Aftercare and Preschool Durbanville";

  return (
    <>
      <div className="pnllefthalf">
        <h1>Prechool Hours</h1>
        <h2 className="largetext">
          Children to PLEASE be at school by the LATEST 9:00am
        </h2>
        <p>
          Starting times are a "not-before" time, and ending times are a
          "not-after" time.{" "}
        </p>

        <h3>Morning Arrival</h3>
        <ul className="expanded">
          <li>7:00</li>
        </ul>

        <h3>HALF DAY DEPARTURE:</h3>
        <ul className="expanded">
          <li>12.00</li>
        </ul>

        <h3>3/4 DAY DEPARTURE:</h3>
        <ul className="expanded">
          <li>15.00</li>
        </ul>

        <h3>FULL DAY DEPARTURE:</h3>
        <ul className="expanded">
          <li>up to 18.00</li>
        </ul>

        <p>
          You may collect your child/ren at any time during the course of the
          afternoon but PLEASE send us a WhatsApp to let us know you are on your
          way so that we have sufficient time to prepare your child for home
          time.
        </p>
      </div>
      <div className="ring"></div>
      <div className="pnlrighthalf"></div>
    </>
  );
}
