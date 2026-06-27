import React from "react";
import "../style/Contact.css";

const Contact = () => {
  return (
    <div className="login-container">
      {/* Left Side */}
      <div className="left-panel">
        <div className="logo-content">
          <h1>FUEL SIGHT</h1>

          <div className="logo">
            <h2>CNG</h2>
            <p>FUELS</p>
          </div>

          <div className="contact-info">
            <p>
              Phone Number: <strong>(+44) 07971 541 000</strong>
            </p>

            <p>E-mail: info@cngfuels.com</p>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="right-panel">
        <div className="login-form">
          <h1>Sign In</h1>

          <input type="email" placeholder="Email" />

          <input type="password" placeholder="Password" />

          <div className="options">
            <label>
              <input type="checkbox" />
              Remember me?
            </label>

            <a href="/">Forgot password?</a>
          </div>

          <button className="signin-btn">
            Sign in
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;