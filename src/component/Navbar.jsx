
import React from "react";
import { Link } from "react-router-dom";
import "../style/Navbar.css";
// import butterfly from "../assets/butterfly.png";
import { useNavigate } from "react-router-dom";
const Navbar = () => {
  const navigate = useNavigate();
  return (
    // <nav className="cng-navbar">
    //   <div className="nav-logo-box">

    //   </div>

    //   <ul className="nav-links-list">
    //     {/* <li><Link to=''><img src="butterflt.png" alt=""  height={50}/> CNG Fuels</Link></li>     */}
    //     <li><Link to="/">About Bio-CNG</Link></li>
    //     <li><Link to="/about-us">About us</Link></li>
    //     <li><Link to="/Public-Access_station">Public Access Stations</Link></li>
    //     <li><Link to="/mobile-redulling">Mobile Refuelling</Link></li>
    //     <li><Link to="/news">News</Link></li>
    //     <li><Link to="/event">Events</Link></li>
    //     <button className="contact-btn">
    //       <Link to="/getintouch">Get in Touch</Link>
    //     </button>

    //     <button className="portal-btn"
    //     onClick={() => navigate("/contact")}
    //     >
    //       <Link to="/fuelslightportal">Fuelsight Portal →</Link>
    //     </button>

    //     {/* <button
    //       className="login-btn"
    //       onClick={() => navigate("/contact")}
    //     >
    //       Login
    //     </button> */}
    //   </ul>

    // </nav>


    <nav className="cng-navbar">

      <div className="nav-logo-box">
        <Link to="/cng" className="logo-link">
          <img
            src="butterfly.png"
            alt="CNG Fuels"
            className="logo"
          />

          <div className="logo-text">
            <h2>CNG Fuels</h2>
            
          </div>
        </Link>
      </div>
      <ul className="nav-links-list">
        {/* <li><Link to='/cng'>CNG Fuels</Link></li> */}
        <li><Link to="/">About Bio-CNG</Link></li>
        <li><Link to="/about-us">About us</Link></li>
        <li><Link to="/Public-Access_station">Public Access Stations</Link></li>
        <li><Link to="/mobile-redulling">Mobile Refuelling</Link></li>
        <li><Link to="/news">News</Link></li>
        <li><Link to="/event">Events</Link></li>

        <button className="contact-btn">
          <Link to="/getintouch">Get in Touch</Link>
        </button>

        <button
          className="portal-btn"
          onClick={() => navigate("/contact")}
        >
          <Link to="/fuelslightportal">Fuelsight Portal →</Link>
        </button>

      </ul>

    </nav>
  );
};

export default Navbar;

