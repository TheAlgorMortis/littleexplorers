import React from "react";

export default function ContactDetails() {
  return (
    <>
      <div className="pnllefthalf">
        <h1>Contact Information</h1>

        <div className="floatleft">
          <div className="contactitem">web</div>
          <div className="contactdescr">
            <a className="grey" href="http://www.littleexplorers.co.za">
              www.littleexplorers.co.za
            </a>
          </div>
        </div>
        <div className="floatleft">
          <div className="contactitem">email</div>
          <div className="contactdescr">
            <a className="grey" href="mailto:vanessa@littleexplorers.co.za">
              Vanessa@littleexplorers.co.za
            </a>
          </div>
        </div>

        <div className="floatleft">
          <div className="contactitem">cell</div>
          <div className="contactdescr">
            <a className="grey" href="tel:+27 (0)83 384 0914">
              Vanessa Reid (Mrs) Owner and Principal 083 384 0914
            </a>
          </div>
        </div>

        <div className="floatleft">
          <h2>Contactable hours:</h2>
          <h3>7:00am – 6:00pm Mon-Fri (School Term)</h3>
          <h3>7:00am – 5:30pm Mon-Fri (Holiday Care)</h3>
          <p>
            I am usually busy with children so I respecthully request that you
            use email or preferably WhatsApp.
          </p>
          <p>
            If you really need to get hold of me out of the aforementioned
            hours, please send a WhatsApp and I will do my best to get back to
            you on the same day.
          </p>
          <p>
            Should you need to get hold of me URGENTLY and I do not answer,
            PLEASE phone one of the other teaching assistants.
          </p>
          <h1>School Visits by appointment only</h1>
        </div>
        <div className="floatleft">
          <h2>
            {/* <!-- <a href="contact-form.php"><img alt="" src="Images/email.png" /> SEND US A MESSAGE</a>--> */}
          </h2>
        </div>
        <div className="floatleft locbottom">
          <p className="grey">
            <a
              href="https://www.facebook.com/Little-Explorers-Early-Education-Centre-427600340612608/?ref=br_rs"
              target="_blank"
            >
              <img
                className="fblink"
                alt="See our Facebook Page"
                src="Images/fblink.png"
              />
            </a>
            Please visit my Facebook Page
          </p>
        </div>
      </div>
      <div className="ring"></div>
      <div className="pnlrighthalf">
        <h2>map</h2>

        <iframe
          className="gmap standout"
          width="410"
          height="350"
          frameborder="0"
          scrolling="no"
          marginheight="0"
          marginwidth="0"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3314.1157027198396!2d18.653709875572424!3d-33.835126673239664!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1dcc57188a46db3b%3A0x6ba3a687996051e7!2sLittle%20Explorers%20Aftercare%20%26%20Preschool!5e0!3m2!1sen!2sza!4v1770464996402!5m2!1sen!2sza"
        ></iframe>
        {/* <!--<iframe className="gmap standout" width="410" height="350" frameborder="0" scrolling="no" marginheight="0" marginwidth="0" src="http://maps.google.co.za/maps?f=q&amp;source=s_q&amp;hl=en&amp;geocode=&amp;q=36+Van+Der+Westhuizen+Street,+Durbanville,+Cape+Town,+Western+Cape&amp;aq=0&amp;oq=36+van+der+Westhuizen+Street,+Durban&amp;sll=-28.45,24.7&amp;sspn=34.138552,67.631836&amp;ie=UTF8&amp;hq=&amp;hnear=36+Van+Der+Westhuizen+St,+Durbanville,+Cape+Town,+Western+Cape+7550&amp;t=m&amp;ll=-33.833136,18.654099&amp;spn=0.014259,0.025749&amp;z=15&amp;iwloc=A&amp;output=embed&amp;iwloc=near"></iframe>--> */}
        <p>
          <a
            className="grey"
            href="http://maps.google.co.za/maps?f=q&amp;source=embed&amp;hl=en&amp;geocode=&amp;q=36+Van+Der+Westhuizen+Street,+Durbanville,+Cape+Town,+Western+Cape&amp;aq=0&amp;oq=36+van+der+Westhuizen+Street,+Durban&amp;sll=-28.45,24.7&amp;sspn=34.138552,67.631836&amp;ie=UTF8&amp;hq=&amp;hnear=36+Van+Der+Westhuizen+St,+Durbanville,+Cape+Town,+Western+Cape+7550&amp;t=m&amp;ll=-33.833136,18.654099&amp;spn=0.014259,0.025749&amp;z=15&amp;iwloc=A"
          >
            View Larger Map
          </a>
        </p>
      </div>
    </>
  );
}
