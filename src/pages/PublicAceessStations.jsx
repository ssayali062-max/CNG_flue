import React, { useState } from "react";

import "../style/PublicAceessStations.css";
const PublicAceessStations = () => {
  const [step1, setStep1] = useState(true);
  const [step2, setStep2] = useState(false);
  const [step3, setStep3] = useState(false);
  const [step4, setStep4] = useState(false);
  const [step5, setStep5] = useState(false);
  const [step6, setStep6] = useState(false);
  return (
    <div>
      <div className="station-container">
        <img
          src="track1.png"
          alt="not found"
          className="station-image"
        />

        <div className="overlay"></div>

        <div className="station-content">
          <p className="station-tag">
            PUBLIC ACCESS STATIONS
          </p>

          <h1>
            Discover our refuelling stations
            <br />
            <i>all across the UK</i>
          </h1>

          <p className="station-desc">
            We have 16 public access stations across the UK,
            with 100% availability.
          </p>
        </div>
      </div>
      <div>
        <img src="graph.png" alt="" height={700} width={1110} />
      </div>

      <div className="station-list">

        <div className="station-column">

          <div className="station-row">
            <h3>Avonmouth</h3>
            <span className="status">● Operational</span>
            <div>
              <button>Google Maps</button>
              <button>What3words</button>
            </div>
          </div>

          <div className="station-row">
            <h3>Aylesford</h3>
            <span className="status">● Operational</span>
            <div>
              <button>Google Maps</button>
              <button>What3words</button>
            </div>
          </div>

          <div className="station-row">
            <h3>Bangor</h3>
            <span className="status">● Operational</span>
            <div>
              <button>Google Maps</button>
              <button>What3words</button>
            </div>
          </div>

          <div className="station-row">
            <h3>Bellshill</h3>
            <span className="status">● Operational</span>
            <div>
              <button>Google Maps</button>
              <button>What3words</button>
            </div>
          </div>

        </div>

        <div className="station-column">

          <div className="station-row">
            <h3>Knowsley</h3>
            <span className="status">● Operational</span>
            <div>
              <button>Google Maps</button>
              <button>What3words</button>
            </div>
          </div>

          <div className="station-row">
            <h3>Leyland</h3>
            <span className="status">● Operational</span>
            <div>
              <button>Google Maps</button>
              <button>What3words</button>
            </div>
          </div>

          <div className="station-row">
            <h3>Livingston</h3>
            <span className="status">● Operational</span>
            <div>
              <button>Google Maps</button>
              <button>What3words</button>
            </div>
          </div>

          <div className="station-row">
            <h3>Major CNG Station</h3>
            <span className="construction">● In construction</span>
            <div>
              <button>Google Maps</button>
              <button>What3words</button>
            </div>
          </div>

        </div>

      </div>

      <div>
        <h2 className="refu"><i>Refuelling is fast and easy</i></h2>
        <h4 className="watch">Watch the video to see the full procedure.</h4>

        <div className="refuel-video-container">

          <img
            src="video10.png"
            alt=""
            className="bg-image"
          />

          <video
            className="refuel-video"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="video10.mp4" type="video/mp4" />
          </video>

          <div className="video-overlay"></div>

          <div className="play-content">
            <button className="play-btn">▶</button>
            <h3>HOW TO REFUEL</h3>
          </div>

        </div>
      </div>
      <div className="procedure-section">

        <div className="procedure-left">
          <h1><i>Refuelling procedure</i></h1>
        </div>

        <div className="procedure-right">

          <h2 className="step-title">
            <i>Step-by-step</i>
          </h2>


          <div className="step-item">
            <div
              className="step-header"
              onClick={() => setStep1(!step1)}
            >
              <h3>1. Check Pump Switch</h3>
              <span>{step1 ? "−" : "+"}</span>
            </div>

            {step1 && (
              <div className="step-content">
                Check that the pump switch is turned to the
                "STOP" position. A green light should be visible
                on the top of the pump.
              </div>
            )}
          </div>


          <div className="step-item">
            <div
              className="step-header"
              onClick={() => setStep2(!step2)}
            >
              <h3>2. Attach Nozzle</h3>
              <span>{step2 ? "−" : "+"}</span>
            </div>

            {step2 && (
              <div className="step-content">
                Attach the nozzle securely to the vehicle.
              </div>
            )}
          </div>


          <div className="step-item">
            <div
              className="step-header"
              onClick={() => setStep3(!step3)}
            >
              <h3>3. Present Key Fob</h3>
              <span>{step3 ? "−" : "+"}</span>
            </div>

            {step3 && (
              <div className="step-content">
                Present your authorised key fob to begin.
              </div>
            )}
          </div>


          <div className="step-item">
            <div
              className="step-header"
              onClick={() => setStep4(!step4)}
            >
              <h3>4. Begin Refuelling</h3>
              <span>{step4 ? "−" : "+"}</span>
            </div>

            {step4 && (
              <div className="step-content">
                Start the refuelling process.
              </div>
            )}
          </div>


          <div className="step-item">
            <div
              className="step-header"
              onClick={() => setStep5(!step5)}
            >
              <h3>5. Refuelling Complete</h3>
              <span>{step5 ? "−" : "+"}</span>
            </div>

            {step5 && (
              <div className="step-content">
                Wait until the system confirms completion.
              </div>
            )}
          </div>


          <div className="step-item">
            <div
              className="step-header"
              onClick={() => setStep6(!step6)}
            >
              <h3>6. Turn Pump Switch</h3>
              <span>{step6 ? "−" : "+"}</span>
            </div>

            {step6 && (
              <div className="step-content">
                Turn the pump switch back and disconnect.
              </div>
            )}
          </div>

        </div>

      </div>




    </div>
  );
};

export default PublicAceessStations;