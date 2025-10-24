import "./Bodies.css";
import { FaChildReaching } from "react-icons/fa6";

/**
 * The home component for the Dylan Reid Personal website.
 */
export default function Home() {
  return (
    <div>
      <h2 className="sectionHeading">
        <FaChildReaching />
        Welcome to Little Explorers Aftercare and Preschool
      </h2>
      <div className="sectionBlock">
        <h3 className="sectionSubHeading">About us</h3>
        <p>Blah Blah Blah children and stuff</p>
      </div>
    </div>
  );
}
