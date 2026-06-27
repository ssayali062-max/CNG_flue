import React from "react";
import { useNavigate } from "react-router-dom";
import "../style/Event.css";

const Event = () => {
  const navigate = useNavigate();

  const events = [
    {
      date: "Apr 15 - 16",
      title: "Energy Transition Innovation Forum 2026",
      location: "Amsterdam, Netherlands",
    },
    {
      date: "Jul 20 - 02",
      title: "Road Transport Expo (RTX) 2026",
      location: "Warwickshire, UK",
    },
    {
      date: "Jul 08 - 09",
      title: "World Biogas Expo 2026",
      location: "Birmingham, UK",
    },
    {
      date: "Sep 16",
      title: "Pareto Securities Energy Conference",
      location: "Oslo, Norway",
    },
  ];

  return (
    <div>
      <div className="event-container">
      <div className="event-left">
        <h1>
          Meet us at the <br />
          following events
        </h1>

        <button
          className="contact-btn"
          onClick={() => navigate("/getintouch")}
        >
          Or contact us directly
        </button>
      </div>

      <div className="event-right">
        {events.map((event, index) => (
          <div className="event-item" key={index}>
            <div className="event-date">{event.date}</div>

            <div className="event-details">
              <h3>{event.title}</h3>
              <p>{event.location}</p>
            </div>
          </div>
        ))}
      </div>

      
    </div>
    
      <div className="color">
        <h1 className="sustainable">Discover how we can transform fleet operations, <br /> making them more <i>sustainable, efficient, and cost effective.</i></h1>
        <button className="last-btn">Contact Us</button>
      </div>
    </div>
  );
};

export default Event;