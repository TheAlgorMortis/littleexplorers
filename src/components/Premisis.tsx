import "./Bodies.css";

/**
 * The Premisis component for the littleexplorers website
 */
export default function Premisis() {
  return (
    <div>
      <h2 className="sectionHeading">Where are we located?</h2>
      <div className="sectionBlock">
        <p>
          Little Explorers in located centrally in Durbanville, close to many
          prep schools and on the same road as Durbanville Prep.
        </p>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3314.1042998123817!2d18.654922234850854!3d-33.83542076330104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1dcc57188a46db3b%3A0x6ba3a687996051e7!2sLittle%20Explorers%20Aftercare%20%26%20Preschool!5e0!3m2!1sen!2sza!4v1761346303845!5m2!1sen!2sza"
          width="600"
          height="450"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}
