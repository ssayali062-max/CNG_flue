// import React from 'react'
// import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import AboutBiocng from './pages/AboutBiocng'
// import AboutUs from './pages/AboutUs'
// import PublicAceessStations from './pages/PublicAceessStations'
// import MobileRefulling from './pages/MobileRefulling'
// import New from './pages/New'
// import Event from './pages/Event'
// import GateInTouch from './pages/GateInTouch'
// import FuelslightPortal from './pages/FuelslightPortal'

// import CNGFlue from './pages/CNGFlue'
// import Navbar from './component/Navbar'
// import "../src/App.css";
// import Footer from './component/Footer'
// import Contact from './pages/Contact'
// const App = () => {
//   return (
//     <div>
//       <BrowserRouter>
//         <Navbar />
//         <div className='good'>
//           <Routes>
//             <Route path='/cngflue' element=<CNGFlue /> />
//             <Route path="/" element=<AboutBiocng /> />
//             <Route path='/about-us' element=<AboutUs /> />
//             <Route path='/Public-Access_station' element=<PublicAceessStations /> />
//             <Route path='/mobile-redulling' element=<MobileRefulling /> />
//             <Route path='/news' element=<New /> />
//             <Route path='/event' element=<Event /> />
//             <Route path='/getintouch' element=< GateInTouch /> />
//             <Route path='/fuelslightportal' element=<FuelslightPortal /> />
//             <Route path="/contact" element={<Contact />} />
//           </Routes>
//         </div>
//       </BrowserRouter>
//       <Footer />
//     </div>
//   )
// }

// export default App






import React from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import AboutBiocng from './pages/AboutBiocng'
import AboutUs from './pages/AboutUs'
import PublicAceessStations from './pages/PublicAceessStations'
import MobileRefulling from './pages/MobileRefulling'
import New from './pages/New'
import Event from './pages/Event'
import GateInTouch from './pages/GateInTouch'
import FuelslightPortal from './pages/FuelslightPortal'
import CNGFlue from './pages/CNGFlue'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import Contact from './pages/Contact'
import "../src/App.css";

function AppContent() {
  const location = useLocation();

  const hideNavbarFooter = location.pathname === "/contact";

  return (
    <>
      {!hideNavbarFooter && <Navbar />}

      <div className='good'>
        <Routes>
          <Route path='/cngflue' element={<CNGFlue />} />
          <Route path="/" element={<AboutBiocng />} />
          <Route path='/about-us' element={<AboutUs />} />
          <Route path='/Public-Access_station' element={<PublicAceessStations />} />
          <Route path='/mobile-redulling' element={<MobileRefulling />} />
          <Route path='/news' element={<New />} />
          <Route path='/event' element={<Event />} />
          <Route path='/getintouch' element={<GateInTouch />} />
          <Route path='/fuelslightportal' element={<FuelslightPortal />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
      </div>

      {!hideNavbarFooter && <Footer />}
    </>
  );
}

const App = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;

