import React from "react";

export default function DailyRoutine() {
  const title = "Little Explorers Preschool Daily Routine";
  const desc = "Little Explorers Aftercare and Preschool Durbanville";

  return (
    <>
      <div className="clock">
        <div className="pnllefthalf">
          <h1>Little Explorers Daily Routine</h1>

          <p>
            These times are a guide and the programme or times for the day /
            week could deviate from this.
          </p>

          <div className="wrap">
            <table className="tabular standout">
              <tbody>
                <tr className="backpurple">
                  <td width="90px">7:00am</td>
                  <td>School OPENS</td>
                </tr>
                <tr className="backgreen">
                  <td>7.00 - 8.30</td>
                  <td>Breakfast Served</td>
                </tr>
                <tr className="backblue">
                  <td>6.45 - 8.00</td>
                  <td>Early Morning Care – Supervised Indoor Free Play</td>
                </tr>
                <tr className="backorange">
                  <td>7.00 - 8.45</td>
                  <td>
                    STEAM and Cognitive Table Activities
                    <br />
                    (Science, Technology, Engineering, Art, Mathematics)
                  </td>
                </tr>
                <tr className="backred">
                  <td>8.45 - 9.00</td>
                  <td>Nappy, Toilet and Clean Up Time</td>
                </tr>
                <tr className="backpurple">
                  <td>9.00 - 9.15</td>
                  <td>Roll Call and Circle Time</td>
                </tr>
                <tr className="backgreen">
                  <td>9.15 - 9.30</td>
                  <td>Prayer, Praise and Worship</td>
                </tr>
                <tr className="backblue">
                  <td>9.30 - 9.45</td>
                  <td>Group Engagement / Interactive Topic Discussion</td>
                </tr>
                <tr className="backorange">
                  <td>9.45 - 10.15</td>
                  <td>Creative Exploration</td>
                </tr>
                <tr className="backred">
                  <td>10.15 - 10.30</td>
                  <td>Mid-Morning Snack Time (Provided by Parents)</td>
                </tr>
                <tr className="backpurple">
                  <td>10.30 - 11.30</td>
                  <td>Supervised Free Play (*)</td>
                </tr>
                <tr className="backgreen">
                  <td>11.15 - 11.30</td>
                  <td>
                    Commence Nappy, Toilet and Clean Up Time (* overlaps with
                    Free Play)
                  </td>
                </tr>
                <tr className="backblue">
                  <td>11.30 - 11.45</td>
                  <td>Instruments, Music and Movement or Playdough Time</td>
                </tr>
                <tr className="backorange">
                  <td>11.45 - 12.00</td>
                  <td>Story &amp; Quiet Time</td>
                </tr>
                <tr className="backred">
                  <td>12.00 - 12.30</td>
                  <td>HALF DAY CHILDREN GO HOME</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="ring"></div>

        <div className="pnlrighthalf">
          <div className="wrap">
            <table className="tabular standout">
              <tbody>
                <tr className="backpurple">
                  <td width="90px">12.30 - 12.45</td>
                  <td>
                    Aftercare Supervised Free Play whilst preparing lunch time
                    routine
                  </td>
                </tr>
                <tr className="backgreen">
                  <td>12.45 - 13.15</td>
                  <td>Aftercare Lunch Served</td>
                </tr>
                <tr className="backblue">
                  <td>13.15 - 13.30</td>
                  <td>
                    Nappy, Toilet and Clean Up Time (before and after sleep
                    time)
                  </td>
                </tr>
                <tr className="backorange">
                  <td>13.30 - 3.00</td>
                  <td>
                    Sleep Time for children who still sleep
                    <br />
                    Supervised Free Play for children who do not sleep
                  </td>
                </tr>
                <tr className="backred">
                  <td>3.00 - 3.30</td>
                  <td>3/4 DAY CHILDREN GO HOME</td>
                </tr>
                <tr className="backpurple">
                  <td>3.30 - 3.45</td>
                  <td>Aftercare Snack Served</td>
                </tr>
                <tr className="backgreen">
                  <td>9.15 - 9.30</td>
                  <td>Prayer, Praise and Worship</td>
                </tr>
                <tr className="backblue">
                  <td>3.45 - 5.00</td>
                  <td>
                    Indoor and Outdoor interactive activities until home time
                  </td>
                </tr>
                <tr className="backorange">
                  <td>5.00 – 5.30</td>
                  <td>FULL DAY CHILDREN GO HOME</td>
                </tr>
                <tr className="backred">
                  <td>5.30 - 6.00</td>
                  <td>Late Afternoon Care (on demand)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
