import React from "react";
import { useNavigate } from "react-router-dom";
import "../style/New.css";

const New = () => {
  const navigate = useNavigate();

  return (
    <div>
      <div className="news-container">
        <h1 className="all">
          Read all the <b><i>latest news</i></b> about…
        </h1>

        <div className="btn-group">
          <button
            className="filter-btn"
            onClick={() => navigate("/filter")}
          >
            Filter ▼
          </button>

          <button
            className="filter-btn"
            onClick={() => navigate("/sort")}
          >
            Sort by ▼
          </button>
        </div>
      </div>





      <div className="height">
        <div>
          <img src="i1.png" alt="" height={200} width={500} />
        </div>

        <div>
          <img src="i1.png" alt="" height={200} width={500} />
        </div>

      </div>


      <div className="height">
        <div>
          <img src="i1.png" alt="" height={200} width={500} />
        </div>

        <div>
          <img src="i1.png" alt="" height={200} width={500} />
        </div>

      </div>

      <div className="height">
        <div>
          <img src="i1.png" alt="" height={200} width={500} />
        </div>

        <div>
          <img src="i1.png" alt="" height={200} width={500} />
        </div>

      </div>

      <div className="height">
        <div>
          <img src="i1.png" alt="" height={200} width={500} />
        </div>

        <div>
          <img src="i1.png" alt="" height={200} width={500} />
        </div>

      </div>





      <div className="color">
        <h1 className="sustainable">Discover how we can transform fleet operations, <br /> making them more <i>sustainable, efficient, and cost effective.</i></h1>
        <button className="last-btn"
          onClick={() => navigate("/getintouch")}
        >Contact Us</button>
      </div>


    </div>
  );
};

export default New;