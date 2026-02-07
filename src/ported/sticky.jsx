import React from "react";

export default function Sticky() {
  return (
    <>
      <div className="sticky">
        <StickyFromCsv />
      </div>
    </>
  );
}

function StickyFromCsv() {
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

  // Original PHP output:
  // echo "<h1>".$csvarray[0][0]."</h1>";
  // echo "<h1>".$csvarray[1][0]."</h1>";
  // echo "<h2>".$csvarray[1][1]."</h1>";

  return (
    <>
      <h1>{rows?.[0]?.[0] ?? ""}</h1>
      <h1>{rows?.[1]?.[0] ?? ""}</h1>
      <h2>{rows?.[1]?.[1] ?? ""}</h2>
    </>
  );
}
