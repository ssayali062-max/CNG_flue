



import React, { useState } from "react";
import "../style/AboutUs.css";
import { Link } from "react-router-dom";
const AboutUs = () => {
  const [vision, setVision] = useState(false);
  const [mission, setMission] = useState(false);
  const [history, setHistory] = useState(false);
  const [member1, setMember1] = useState(false);
  const [member2, setMember2] = useState(false);
  const [member3, setMember3] = useState(false);
  const [member4, setMember4] = useState(false);
  const [img5, setImg5] = useState(false);
  const [img6, setImg6] = useState(false);
  const [img8, setImg8] = useState(false);
  return (
    <div>
      <div className="about-container">
        <img
          src="img1.png"
          alt="page not found"
          className="about-image"
        />

        <div className="about-content">
          <h1>We are <i> CNG Fuels</i></h1>
          <p>
            And we're dedicated to decarbonise commercial transport fleet.
          </p>
        </div>

        <div className="test-box1">
          <div className="top-navbar1">
            <div className="nav-links1">
              <Link to="/" className="nav-item active">
                General info
              </Link>

              <Link to="/" className="nav-item">
                Haulage operators
              </Link>

              <Link to="/" className="nav-item">
                HGV drivers
              </Link>

              <Link to="/" className="nav-item">
                Land owners
              </Link>

              <Link to="/" className="nav-item">
                Local residents
              </Link>
            </div>

            <button className="contact-btn">Contact</button>
          </div>
        </div>

      </div>
      <div>
        <div className="img1">
          <div>
            <img
              src="img2.png"
              alt="page not found"
              className="about-image1"
              height={500}
              width={500}
            />

          </div>
          <div>
            <h4 className="road">Road transport is one of the most <br />significant sources of the EU’s greenhouse<br /> gas emissions; 77% of EU transport<br /> emissions came from road transport in<br /> 2020.</h4>
            <p>We know that more than 2,000 companies have already set net zero <br />targets, but many find charting an ambitious, yet realistic, path towards<br /> decarbonisation challenging. Many businesses create emissions that<br /> simply cannot be avoided or absorbed.</p>
            <h4>Together however, we can <i className="i">navigate the transition.</i></h4>
          </div>
        </div>
      </div>

      <div>
        <div className="accordion-section">

          <h1 className="accordion-title">
            Driving fleet emissions to <br />
            <i>zero</i>
          </h1>

          <div className="accordion-item">
            <div
              className="accordion-header"
              onClick={() => setVision(!vision)}
            >
              <h3>Vision</h3>
              <span>{vision ? "−" : "+"}</span>
            </div>

            {vision && (
              <div className="accordion-content1">
                <p>

                  A future where we are the catalyst for all commercial transport fleets across Europe being powered by 100%<br /> renewable fuel. Through our growing network of public access CNG stations, we want to empower<br /> companies to switch to green, clean and sustainable fuel to play their part in reducing harmful emissions, <br />whilst reaping the benefits of our efficient, reliable and cost-effective service.
                </p>
              </div>
            )}
          </div>

          <div className="accordion-item">
            <div
              className="accordion-header"
              onClick={() => setMission(!mission)}
            >
              <h3>Mission</h3>
              <span>{mission ? "−" : "+"}</span>
            </div>

            {mission && (
              <div className="accordion-content1">
                <p>

                  To deliver emission reductions, cost savings, increased efficiencies, noise reduction,<br /> long-term sustainability, and a safe service to companies running commercial <br />transport fleets through our renewable biomethane product offering. Together, we<br /> can join the road to recovery.
                </p>
              </div>
            )}
          </div>

          <div className="accordion-item">
            <div
              className="accordion-header"
              onClick={() => setHistory(!history)}
            >
              <h3>History</h3>
              <span>{history ? "−" : "+"}</span>
            </div>

            {history && (
              <div className="accordion-content1">
                <p>

                  <p>      CNG Fuels was founded in 2014 and operates the UK’s largest CNG refuelling network, while ReFuels was founded in 2017 and is Europe’s largest supplier of unsupported biomethane to the transport sector. We’re proud to deliver biofuel to our loyal customer base across the UK, sourced from 100% renewable, sustainable waste feedstocks.</p>

                  <p>
                    Our biomethane is independently verified and approved by the UK Department for Transport’s Renewable Transport Fuel Obligation (RTFO), allowing our customers to accurately measure the carbon offsets within their transport fleet. This not only supports their green ambitions but also enables them to benefit from government incentives and communicate their commitment to a greener future to customers, thereby building a positive reputation.
                  </p>

                  <p>
                    Our sites are already the UK’s largest-capacity public-access CNG stations, and we are continuously expanding our network of public-access stations. This is to empower companies to make more low-carbon deliveries each day and reach their net-zero goals.
                  </p>

                </p>
              </div>
            )}
          </div>

        </div>
      </div>



      <div>
        <img src="img3.png" alt="page not found" width={1100} />
      </div>
      <div>
        <img src="img4.png" alt="not found" width={1110} />
      </div>

      <h3 className="our">
        Our <b><i>leadership team</i></b>
      </h3>

      <div className="img-four">

        <div className="card">
          <img src="image1.png" alt="" height={250} width={250} />
          <p className="ceo">CEO & Founder</p>
          <h3 className="phil">Philip Eystein Fjeld</h3>

          {member1 && (
            <p className="leader-content">
              22 years of experience in the gas industry.
              Founded FLEX LNG in 2006 and raised over
              USD 600 million in equity.
            </p>
          )}

          <p
            className="about-me"
            onClick={() => setMember1(!member1)}
          >
            About me
          </p>
        </div>

        <div className="card">
          <img src="image2.png" alt="" height={250} width={250} />
          <p className="ceo">CFO, Board of Directors</p>
          <h3 className="phil">Baden Gowrie-Smith</h3>

          {member2 && (
            <p className="leader-content">
              Investment advisor with UBS for six years
              managing AUD 750 million in assets.
            </p>
          )}

          <p
            className="about-me"
            onClick={() => setMember2(!member2)}
          >
            About me
          </p>
        </div>

        <div className="card">
          <img src="image3.png" alt="" height={250} width={250} />
          <p className="ceo">Head of Legal</p>
          <h3 className="phil">Alanna Flett</h3>

          {member3 && (
            <p className="leader-content">
              Over 10 years PQE as a solicitor qualified
              in Scotland and has spent the past eight
              years in clean energy.
            </p>
          )}

          <p
            className="about-me"
            onClick={() => setMember3(!member3)}
          >
            About me
          </p>
        </div>

        <div className="card">
          <img src="imgae4.png" alt="" height={250} width={250} />
          <p className="ceo">COO</p>
          <h3 className="phil">Mike Scott</h3>

          {member4 && (
            <p className="leader-content">
              Vast experience in civil engineering and
              construction. Joined CNG Fuels in 2018.
            </p>

          )}

          <p
            className="about-me"

            onClick={() => setMember4(!member4)}
          >
            About me
          </p>
        </div>

      </div>


      <div className="image-4">

        <div className="card">
          <img src="image5.png" alt="" height={250} width={250} />

          <h3 className="phil">Sales & Business Development Director</h3>

          {img5 && (
            <p className="leader-content">
              More than 10 years in UK Real Estate having started his career at Deloitte. Worked in front-end Land Acquisition and Planning elements of Real Estate.
            </p>
          )}

          <p
            className="about-me"
            onClick={() => setImg5(!img5)}
          >
            About me
          </p>
        </div>

        <div className="card">
          <img src="image6.png" alt="" height={250} width={250} />

          <h3 className="phil">Group Finance Director</h3>

          {img6 && (
            <p className="leader-content">
              More than 10 years in UK Real Estate having started his career at Deloitte. Worked in front-end Land Acquisition and Planning elements of Real Estate.

            </p>
          )}

          <p
            className="about-me"
            onClick={() => setImg6(!img6)}
          >
            About me
          </p>
        </div>

        <div className="card">
          <img src="image8.png" alt="" height={250} width={250} />

          <h3 className="phil">Land Director</h3>

          {img8 && (
            <p className="leader-content">
              More than 10 years in UK Real Estate having started his career at Deloitte. Worked in front-end Land Acquisition and Planning elements of Real Estate.
            </p>
          )}

          <p
            className="about-me"
            onClick={() => setImg8(!img8)}
          >
            About me
          </p>
        </div>

      </div>
      {/* <div className="image-5">
        <div>
          <img src="image10.png" alt="" height={500}
            width={500} className="image-10" />
        </div>
        <div>
          fghjk
        </div>
      </div> */}

      <div className="image-5">
        <div>
          <img
            src="image10.png"
            alt=""
            height={500}
            width={500}
            className="image-10"
          />
        </div>

        <div className="refuels-content">
          <p className="small-heading">
            CNG FUELS & REFUELS
          </p>

          <h1 className="refuels-title">
            Cross Border Trading with <i>ReFuels</i>
          </h1>

          <p className="refuels-text">
            CNG Fuels was founded in 2014 and operates the UK's largest CNG
            refuelling network, while ReFuels was founded in 2017 and is Europe's
            largest supplier of unsupported biomethane to the transport sector.
          </p>

          <ul className="refuels-list">
            <li>
              External parties produce biomethane compliant with the UK RTFO policy
              and ISCC Guidelines.
            </li>

            <li>
              ReFuels integrates upstream and downstream.
            </li>

            <li>
              CNG Fuels sells biomethane to end customers at Bio-CNG refuelling
              stations.
            </li>

            <li>
              Customers with biomethane-powered HGV truck fleets buy biomethane.
            </li>
          </ul>

          <Link to="/demo-route">
            <button className="refuels-btn">
              More about ReFuels
            </button>
          </Link>
        </div>
      </div>


      <div className="video-container">
        <video className="bg-video-bg" autoPlay muted loop playsInline>
          <source src="/video1.mp4" type="video/mp4" />
        </video>

        <div className="video-content">

          <p>Looking for a reliable partner to</p>
          <h2><i>de-carbonise your fleet and lower your<br /> footprint?</i></h2>
          <button>Learn More</button>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;

