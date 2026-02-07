import React from "react";

export default function AcHomework() {
  const title = "Little Explorers Preschool Web Site Information";
  const desc = "Little Explorers Aftercare and Preschool Durbanville";

  return (
    <>
      <div className="pnllefthalf">
        <h1>
          Little Explorers Homework Hub / Aftercare <br />
          Homework information
        </h1>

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
            recalled to complete one-on-one activities such as reading,
            counting, times tables
          </li>
          <li>
            Group sessions are repeated for children returning from sports
            pracices or exra murals
          </li>
        </ul>
      </div>
      <div className="ring"></div>
      <div className="pnlrighthalf">
        <h1>General Info</h1>

        <ul className="expanded">
          <li>
            If your child is disruptive in the group they will be asked twice to
            behave and then asked to leave on a 3rd occurance. The child then
            will need to complete the group activites on their own, either at
            aftercare or at home
          </li>
          <li>
            We continue homework assistance until 5:00-5:15. Often children are
            collected before they have completed all activities. In this case
            the child is expected to complete the acivities at home
          </li>
          <li>
            All homework performed at aftercare will be marked and corrections
            listed and each activity will be ticked off and signed by our staff
          </li>
          <li>
            Parents are required to check their child/ren's homework daily and
            to co-sign the activity list
          </li>
          <li>
            Parents need to supervise and/or assist with incomplete activities
          </li>
          <li>
            Aftercare staff do make comments on activities your child may be
            struggling with as well as give positive/afirming feedback{" "}
          </li>
          <li>
            From time to time general feedback may be communicated on the
            parents WhatsApp group and individual feedback directly to parents
            on WhatsApp
          </li>
          <li>
            We do not assist children to prepare oral presentations, but will
            assist by practicing these with them once the parent has created the
            presnetation
          </li>
        </ul>
      </div>
    </>
  );
}
