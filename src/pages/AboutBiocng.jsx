import React from "react";
import "../style/AboutBiocng.css";
import { Link } from "react-router-dom";
import { LuCloudDownload } from "react-icons/lu";
import { PiHandCoinsLight } from "react-icons/pi";
import { FaHandHoldingWater } from "react-icons/fa";
import { LuWorkflow } from "react-icons/lu";
import { LiaTruckMovingSolid } from "react-icons/lia";
import { CiDeliveryTruck } from "react-icons/ci";
import { FaTruckMonster } from "react-icons/fa";
import { CiHome } from "react-icons/ci";
import { LiaMapMarkerSolid } from "react-icons/lia";
const AboutBiocng = () => {
  return (
    <>
      <section className="hero">
        <video className="bg-video" autoPlay muted loop playsInline>
          <source src="/video.mp4" type="video/mp4" />
        </video>

        <div className="hero-content">
          <h1 className="about-bio-cng">
            About <i>Bio-CNG</i>
          </h1>

          <p className="first-p">
            Bio-CNG is a clean, sustainable and cost-effective alternative to
            diesel, and is <br />the only available mass adoptable solution for
            decarbonising <br />heavy transport today.
          </p>
        </div>
      </section>


      <div className="test-box">
        <div className="top-navbar">
          <div className="nav-links">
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
      <div>
        <h1 className="CNG-Flue"><i>CNG Fuels supplies 100% sustainable and <br />renewable Bio-CNG at its stations</i></h1>

        <p className="gaseous">Bio-CNG (compressed biomethane) is a renewable gaseous fuel produced from<br /> organic feedstocks such as food waste, agricultural residues, and wastewater streams. <br />Unlike conventional CNG, which is derived from fossil natural gas, Bio-CNG is produced <br />by upgrading biogas from organic waste, making it a renewable alternative to natural <br />gas for transport and energy applications.</p>
      </div>

      <div className="display">
        <div className="card-item">
          <h1><LiaTruckMovingSolid className="icon" /></h1>
          <h3>90% CO₂ emission<br /> reduction</h3>
          <p className="font">Bio-CNG reduces lifecycle<br /> greenhouse gas emissions up <br />to 90% compared to diesel, <br />based on RTFO audited values, <br />making it a very sustainable<br /> choice.</p>
        </div>

        <div className="card-item">
          <h1><PiHandCoinsLight className="icon" /></h1>
          <h3>Cost-effective<br /> decarbonisation</h3>
          <p className="font">Bio-CNG enables emissions <br />reductions without requiring <br />high-cost investments in zero-<br />emission vehicles or an <br />infrastructure overhaul.</p>
        </div>

        <div className="card-item">
          <h1><FaHandHoldingWater className="icon" /></h1>
          <h3>Mass adoptable solution</h3>
          <p className="font">Mature vehicle and refuelling <br />technologies for CNG allow <br />rapid mass adoption across <br />fleets without technology risk<br /> today, enabling immediate <br />emissions reductions and <br />commercial feasibility.</p>
        </div>

        <div className="card-item">
          <h1><LuWorkflow className="icon" /></h1>
          <h3 >Reliability of supply</h3>
          <p className="font">UK Gas grid-connected <br />stations ensure our customers<br /> 100% availability of fuel supply.</p>
        </div>
      </div>
      <section className="stats-section">
        <div className="stat-box">
          <h2>&gt;90%</h2>
          <span>REDUCTION</span>
          <p>
            Up to 90% saving in GHG emissions and Well-to-Wheel
            Greenhouse Gas emissions, based on RTFO audited values
          </p>
        </div>

        <div className="stat-box">
          <h2>196,000</h2>
          <span>TONNES</span>
          <p>
            Total saved during January – December 2024
          </p>
        </div>

        <div className="stat-box">
          <h2>500+</h2>
          <span>MILES</span>
          <p>
            On today's HGVs with Bio-CNG fuel, with a refuelling
            time of 5-7 minutes
          </p>
        </div>
      </section>
      <div className="why-bio-png">
        <h4 className="why-bio-png1">Why bio-CNG for transport?</h4>
        <h2 className="why-bio-png2">If you are a…</h2>

        <div className="display1">
          <div className="card-item1">
            <h1><CiDeliveryTruck className="icon1" /></h1>
            <h3>90% CO₂ emission<br /> reduction</h3>
            <p className="font1">Bio-CNG reduces lifecycle<br /> greenhouse gas emissions up <br />to 90% compared to diesel, <br />based on RTFO audited values, <br />making it a very sustainable<br /> choice.</p>
            <button className="read-more">Read More</button>
          </div>

          <div className="card-item1">
            <h1><FaTruckMonster className="icon1" /></h1>
            <h3>Cost-effective<br /> decarbonisation</h3>
            <p className="font1">Bio-CNG enables emissions <br />reductions without requiring <br />high-cost investments in zero-<br />emission vehicles or an <br />infrastructure overhaul.</p>
            <button className="read-more">Read More</button>
          </div>

          <div className="card-item1">
            <h1><CiHome className="icon1" /></h1>
            <h3>Mass adoptable solution</h3>
            <p className="font1">Mature vehicle and refuelling <br />technologies for CNG allow <br />rapid mass adoption across <br />fleets without technology risk<br /> today, enabling immediate <br />emissions reductions and <br />commercial feasibility.</p>
            <button className="read-more">Read More</button>
          </div>

          <div className="card-item1">
            <h1><LiaMapMarkerSolid className="icon1" /></h1>
            <h3 >Reliability of supply</h3>
            <p className="font1">UK Gas grid-connected <br />stations ensure our customers<br /> 100% availability of fuel supply.</p>
            <button className="read-more">Read More</button>
          </div>
        </div>


        <div>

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
    </>
  );
};

export default AboutBiocng;
