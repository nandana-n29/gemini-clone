import React from "react";
import "./Main.css";
import { AiOutlineCompass } from "react-icons/ai";
import { AiOutlineBulb } from "react-icons/ai";
import { BsChatLeft } from "react-icons/bs";
import { CgCodeSlash } from "react-icons/cg";
import { CgMic } from "react-icons/cg";
import { CgImage } from "react-icons/cg";

const Main = () => {
  return (
    <div className="main">
      <div className="nav">
        <p>Gemini</p>
        {/* <img src={assets.user} alt="" /> */}
      </div>

      <div className="main-container">
        <div className="greet">
          {" "}
          <p>Hello , Nandana</p>{" "}
        </div>
        <div className="greet">
          {" "}
          <p>How Can I Help You Today ?</p>{" "}
        </div>
        <div className="cards">
          <div className="card">
            <p>Suggest Some Place To Visit In India.</p>
            <AiOutlineCompass></AiOutlineCompass>
          </div>

          <div className="card">
            <p>Explain the process of photosynthesis in simple terms</p>
            <AiOutlineBulb></AiOutlineBulb>
          </div>

          <div className="card">
            <p>How do you create a responsive navbar using CSS and JavaScript?</p>
            <BsChatLeft></BsChatLeft>
          </div>

          <div className="card">
            <p>What are some essential skills for becoming a front-end developer?</p>
            <CgCodeSlash />
          </div>
        </div>

        <div className="main-bottom">
          <div className="search-box">
            <input type="text" placeholder="Enter the prompt here" />
            <div>
              <CgImage></CgImage>
            </div>
            <div>
              <CgMic></CgMic>
            </div>
          </div>

          <div className="bottom-info">
            <p>
              Gemini may display inaccurate info, including about people, so
              double-check its responses. Your privacy & Gemini Apps
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
