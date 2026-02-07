import React from "react";

export default function Preschool() {
  const title = "Little Explorers Preschool What We Offer";
  const desc = "Little Explorers Aftercare and Preschool Durbanville";

  return (
    <>
      <div className="pnllefthalf">
        <div className="floatleft">
          <h1>Preschool</h1>
          <h2>A preschool facility for children aged 18 months to 5 years</h2>

          <ul className="expanded">
            <li>
              A structured, stimulating, theme based educational curriculum
              where we encourage children to experiment, explore & experience
              the sheer joy of being a child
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
      <div className="ring"></div>
      <div className="pnlrighthalf"></div>
    </>
  );
}
