import React from "react";

export default function Aftercare() {
  const title = "Little Explorers Preschool What We Offer";
  const desc = "Little Explorers Aftercare and Preschool Durbanville";

  return (
    <>
      <div className="pnllefthalf">
        <div className="floatleft">
          <h1>Aftercare</h1>
          <h2>
            An aftercare facility offering afternoon care and homework
            assistance for children who are in grades R, RR, 1, 2 and 3
          </h2>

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
      </div>
      <div className="ring"></div>
      <div className="pnlrighthalf"></div>
    </>
  );
}
