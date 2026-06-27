import React from "react";
import "../style/GateInTouch.css";

const GateInTouch = () => {
  return (
    <div className="contact-container">
      {/* Left Side */}
      <div className="contact-left">
        <h1>
          Get in <span>touch</span>
        </h1>

        <p>
          Our committed team is always on hand to help you,
          answer questions and assist you.
        </p>

        <h3>General enquiries</h3>

        <p className="green">+44 (0) 1942 807 977</p>
        <p className="green">businessoperations@cngfuels.com</p>

        <br />

        <p>
          Emergency station contact:
          <span className="green"> +44 (0) 121 667 1259</span>
        </p>

        <p>
          Customer / Sales enquiries:
          <span className="green"> +44 (0) 7971 541 000</span>
        </p>
      </div>

      {/* Right Side */}
      <div className="contact-right">
        <form>
          <input type="text" placeholder="First name*" />
          <input type="text" placeholder="Last name*" />
          <input type="email" placeholder="Email*" />
          <input type="text" placeholder="Phone number" />

          <textarea
            rows="6"
            placeholder="Message"
          ></textarea>

          <div className="checkbox-section">
            <input type="checkbox" />

            <label>
              I have read the Privacy Policy and agree to
              receive occasional updates.
            </label>
          </div>

          <button type="submit" className="send-btn">
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default GateInTouch;