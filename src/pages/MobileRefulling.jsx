import React from "react";
import { IoMdCheckmark } from "react-icons/io";
import { MdBuild } from "react-icons/md";
import { AiOutlineFileProtect } from "react-icons/ai";
import { BiGasPump } from "react-icons/bi";
import "../style/MobileRefulling.css";
import { useNavigate } from "react-router-dom";
const MobileRefulling = () => {
  const navigate = useNavigate();
  return (

    <div>
      <div className="mobile-container">

        <img
          src="image11.png"
          alt="page not found"
          className="mobile-image"
        />

        <div className="mobile-overlay"></div>

        <div className="mobile-content">
          <p className="mobile-tag">
            MOBILE REFUELLING STATIONS
          </p>

          <h1>
            <i>Versatile, trailer-based</i>
            <br />
            <i>solutions</i> wherever you need it,
            <br />
            commissioned within hours
          </h1>
        </div>

        <div className="bottom-bar">
          <div className="bottom-links">
            <span>Benefits</span>
            <span>How it works</span>
          </div>

          <button className="contact-btn"
            onClick={() => navigate("/getintouch")}>
            Questions? Contact us
          </button>
        </div>

      </div>

      <div>
        <h1 className="Delivered">Convenience <i>Delivered</i></h1>
        <h2 className="since">Since 2020, our in-house CNG Mobile Refuelling Stations <br /> have been ensuring a seamless, uninterrupted supply of <br /> fuel to our customers’ doorsteps, providing the ultimate in <br /> convenience and efficiency for your fleet.</h2>
      </div>
      <div className="flex">
        <div>
          <h1 className="icon"><IoMdCheckmark /></h1>
          <h3>Unparalleled Flexibility</h3>
          <p className="a">A trailer based system with is the <br /> perfect balance of flexibility and <br /> efficient fueling.</p>
        </div>
        <div>
          <h1 className="icon"><MdBuild /></h1>
          <h3>Quick Installation</h3>
          <p className="a">Installation can often be completed <br /> on the very same day with minimal <br /> site works.</p>
        </div>
        <div>
          <h1 className="icon"><AiOutlineFileProtect />

          </h1>
          <h3>Proven Track Record</h3>
          <p className="a">Our Mobile Refuelling Stations  <br />currently dispense around <br /> 340,000kg of Bio-CNG weekly.


          </p>
        </div>
        <div>
          <h1 className="icon"><BiGasPump />

          </h1>
          <h4>Consistent Delivery</h4>
          <p className="a">By maintaining a constant flow of <br /> in-house trailers, our supply is 24/7 <br /> and un-interrupted.

          </p>
        </div>
      </div>

      <section className="stats-section">
        <div className="stat-box">
          <h2>&gt;650</h2>
          <span>HGV’s</span>
          <p>
            Refuelled daily using our Mobile <br /> Refuelling Stations
          </p>
        </div>

        <div className="stat-box">
          <h2>5-7</h2>
          <span>MINUTES</span>
          <p>
            Time to fill a tank with 500+ <br /> miles range


          </p>
        </div>

        <div className="stat-box">
          <h2>30</h2>
          <span>TUBE TRAILERS</span>
          <p>
            In our in-house fleet, <br /> transporting Bio-CNG around the <br /> UK
          </p>
        </div>
      </section>
      <div>
        <i> <h1 className="how">How it works</h1></i>
        <p className="any">Refuelling at any CNG fuel station is effortless. Before starting the process, the dispenser <br /> performs an integrity check on the vehicle’s fuel storage system. Once the check is complete and<br /> the release of Bio-CNG is authorised, the fast and straightforward refuelling process begins. It’s <br />designed to be user-friendly, even allowing the driver to remain in their cab!</p>
      </div>
      <div>
        <img src="image54.png" alt="" width={1000} className="image-54"/>
      </div> 
    </div>
  );
};

export default MobileRefulling;