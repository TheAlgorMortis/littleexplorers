import React from "react";

export default function Ages() {
  const title = "Little Explorers Preschool School Hours";
  const desc = "Little Explorers Aftercare and Preschool Durbanville";

  return (
    <>
      <div className="pnllefthalf">
        <h1>Prechool Ages</h1>
        <h2 className="largetext">
          We cater for English and Afrikaans preschoolers aged 18 months to 5
          years old
        </h2>

        <ul className="expanded">
          <li>
            Our staff are exprienced at looking after toddlers including nappy
            changing
          </li>
          <li>
            We offer a safe and quiet seperate space for younger toddlers to
            rest during nap time
          </li>
          <li>
            We have a toddler friendly toilet seat and also a separate toddler
            toilet to assist with toilet training
          </li>
        </ul>
      </div>
      <div className="ring"></div>
      <div className="pnlrighthalf"></div>
    </>
  );
}
