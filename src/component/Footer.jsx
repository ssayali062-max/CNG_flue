// import React from 'react'
// import "../style/Footer.css";
// const Footer = () => {
//     return (
//         <div>
//             <div className='footer'>
//                 <div className='footer1'>
//                     <h3 className='fleet'>Driving fleet <br />emissions to<br /><i>Zero</i></h3>
//                 </div>
//                 <div className='footer1'>
//                     <h4 className='home'> Find your way</h4>
//                     <p className='home'>Home<br />About Bio-CNG<br /> Our Company <br />
//                         Public  Access Station <br />Refuelling Procedure
//                         <br />Mobile Refuelling Stations</p>


//                 </div>
//                 <div className='footer1'>
//                     <h4 className='home'>Relevant information</h4>
//                     <p className='home'>For Haulage Operators<br />For HGV Drivers<br /> For Local residents <br />
//                         For Land owners </p>
//                 </div>
//                 <div className='footer1'>
//                     <h4 className='home'>Corporate office</h4>
//                     <p className='home'>Thomas House, 84 Eccleston Square<br />
//                         London, SW1V 1PX</p>
//                     <h4 className='home'>Operations Hub</h4>
//                     <p className='home'>Building 8, Glasshouse Business Park,<br />
//                         Wigan, WN3 6GL

//                     </p>
//                     <h4 className='home'>General enquiries</h4>
//                     <p className='home'>businessoperations@cngfuels.com</p>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default Footer


import React from "react";
import "../style/Footer.css";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-column">
                    <h2 className="fleet">
                        Driving fleet <br />
                        emissions to <br />
                        <span>zero</span>
                    </h2>
                </div>

                <div className="footer-column">
                    <h4>Find your way</h4>
                    <ul>
                        <li>Home</li>
                        <li>About Bio-CNG</li>
                        <li>Our Company</li>
                        <li>Public Access Stations</li>
                        <li>Refuelling Procedure</li>
                        <li>Mobile Refuelling Stations</li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h4>Relevant information</h4>
                    <ul>
                        <li>For Haulage Operators</li>
                        <li>For HGV Drivers</li>
                        <li>For Local Residents</li>
                        <li>For Land Owners</li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h4>Corporate Office</h4>
                    <p>
                        Thomas House, 84 Eccleston Square
                        <br />
                        London, SW1V 1PX
                    </p>

                    <h4>Operations Hub</h4>
                    <p>
                        Building 8, Glasshouse Business Park
                        <br />
                        Wigan, WN3 6GL
                    </p>

                    <h4>General Enquiries</h4>
                    <p>businessoperations@cngfuels.com</p>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© 2026 Copyright Bio CNG Fuels Ltd.</p>
                <div className="footer-links">
                    <span>Privacy Policy</span>
                    <span>Cookie Settings</span>
                    <span>Modern Slavery Statement</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
