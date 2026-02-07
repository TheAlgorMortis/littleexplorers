import React from "react";

export default function ContactForm() {
  return (
    <>
      <div className="pnllefthalf">
        <h1>Contact Us</h1>

        <form
          className="contactform"
          onSubmit={(e) => {
            e.preventDefault();
            // TODO: send to your backend (email sending + captcha validation must happen server-side)
            // Example: fetch("/api/contact", { method: "POST", body: JSON.stringify(formData) })
          }}
        >
          <div className="formrow">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" required />
          </div>

          <div className="formrow">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required />
          </div>

          <div className="formrow">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={6} />
          </div>

          <div className="formrow">
            <label htmlFor="six_letters_code">Captcha</label>
            <div className="captcharow">
              <img
                src="/captcha_code_file.php"
                alt="Captcha"
                width={120}
                height={40}
              />
              <input
                id="six_letters_code"
                name="six_letters_code"
                type="text"
                required
              />
            </div>
            <p className="small">
              Note: in the original PHP, the captcha is validated on the server
              using the session. You’ll need a backend endpoint to validate this
              (or use a captcha provider).
            </p>
          </div>

          <button type="submit">Send</button>
        </form>
      </div>

      <div className="ring" />

      <div className="pnlrighthalf" />
    </>
  );
}
