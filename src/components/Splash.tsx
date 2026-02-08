import React from "react";

export default function Splash() {
  const [rows, setRows] = React.useState([]);

  React.useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/sticky.csv");
        const text = await res.text();
        const parsed = text
          .split(/\r?\n/)
          .filter(Boolean)
          .map((line) => line.split(","));
        setRows(parsed);
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error(err);
      }
    })();
  }, []);

  const row = (i) => rows?.[i] ?? [];
  const has = (i, j) => {
    const v = row(i)?.[j];
    return typeof v === "string" && v.trim().length > 0;
  };

  return (
    <>
      {/* NEWSFLASH (row 7) */}
      {has(7, 2) && (
        <div className="newsflash">
          <img alt="" src="Images/newsflash.png" />
          <div className="news">
            {has(7, 0) && <span className="newsh1">{row(7)[0]}</span>}
            {has(7, 0) && <br />}
            {has(7, 1) && <span className="newsh2">{row(7)[1]}</span>}
            {has(7, 1) && <br />}
            <span className="newsitem">{row(7)[2]}</span>
          </div>
        </div>
      )}

      {/* LEFT HALF */}
      <div className="pnllefthalf">
        <div className="board">
          <div className="boardcontent">
            <div className="centext">
              <div className="chalkpieces">
                <img className="imgchalk" alt="Chalk" src="Images/chalk2.png" />
              </div>

              <h1 className="chalk chalkh1">i AM iN PRESCHOOL</h1>
              <h2 className="chalk chalkh2">I am not built to:</h2>

              <p className="pfont chalk chalkp">
                sit still,
                <br /> keep my hands to myself,
                <br /> take turns,
                <br />
                be patient,
                <br />
                stand in line,
                <br />
                or keep quiet
              </p>

              <h3 className="extralargetext chalk chalkh3">all of the time.</h3>

              <h2 className="chalk chalkh2">I need:</h2>

              <p className="pfont chalk chalkp">
                motion,
                <br /> novelty,
                <br /> adventure,
                <br /> and to
                <br />
                engage the world
                <br />
                with my whole body.
              </p>

              <h1 className="chalk chalkh1">LET ME PLAY.</h1>
              <h2 className="chalk chalkh2">Trust me, I’m learning!</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="ring"></div>

      {/* RIGHT HALF */}
      <div className="pnlrighthalf">
        {/* BALLOON (row 6) */}
        {has(6, 2) && (
          <div className="balloon">
            <img alt="" src="Images/balloon.png" />
            <div className="bday">
              {has(6, 0) && <span className="bdh1">{row(6)[0]}</span>}
              {has(6, 0) && <br />}
              {has(6, 1) && (
                <>
                  {row(6)[1]}
                  <br />
                </>
              )}
              {row(6)[2]}
            </div>
          </div>
        )}

        <div className="magnify">
          <h1 className="bulletin">Snippets</h1>
          {has(8, 1) && <h4 className="bulletin2">{row(8)[1]}</h4>}

          <img
            className="magnifylens"
            alt="Focus on"
            src="Images/magnifying-lens.png"
          />

          <ul className="stickymag">
            <li>
              <div>
                {has(1, 0) && (
                  <>
                    <span className="sth1">{row(1)[0]}</span>
                    <br />
                  </>
                )}
                {has(1, 1) && (
                  <>
                    <span className="sth2">{row(1)[1]}</span>
                    <br />
                  </>
                )}
                {has(1, 2) && (
                  <>
                    <span className="stitem">{row(1)[2]}</span>
                    <br />
                  </>
                )}
              </div>
            </li>
          </ul>
        </div>

        <div className="clear"></div>

        <div className="stickydiv">
          <ul className="sticky">
            {[2, 3, 4, 5].map((i) => (
              <li key={i}>
                <div>
                  {has(i, 0) && (
                    <>
                      <span className="sth1">{row(i)[0]}</span>
                      <br />
                    </>
                  )}
                  {has(i, 1) && (
                    <>
                      <span className="sth2">{row(i)[1]}</span>
                      <br />
                    </>
                  )}
                  {has(i, 2) && (
                    <>
                      <span className="stitem">{row(i)[2]}</span>
                      <br />
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="clear"></div>
      </div>
    </>
  );
}
