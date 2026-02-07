import React from "react";

export default function CaptchaCodeFile() {
  return (
    <>
      <div className="captcha">
        <img
          src="/captcha_code_file.php"
          alt="Captcha"
          width={120}
          height={40}
        />
        <p className="small">
          If you’re keeping the PHP backend, this image will still be generated
          by <code>captcha_code_file.php</code>. In a pure React-only setup,
          you’d replace this with a captcha provider or a custom API endpoint.
        </p>
      </div>
    </>
  );
}
