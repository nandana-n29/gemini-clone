import React from 'react'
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

      <div className ="main-container">
      <div className="greet"> <p>Hello , Nandana</p> </div>
      <div className="greet"> <p>How Can I Help You Today ?</p> </div>

      <div>
        <p>Suggest Some Place To Visit In India.</p>
        <AiOutlineCompass></AiOutlineCompass>
      </div>

      <div>
        <p></p>
        <AiOutlineBulb></AiOutlineBulb>
      </div>

      <div>
        <p></p>
        <BsChatLeft></BsChatLeft>
      </div>

      <div>
        <p></p>
        <CgCodeSlash/>
      </div>

      <div>
        <input type="text" placeholder='Enter the prompt here' value={} onChange={() => ()}/>
        <div><CgImage></CgImage></div>
        <div><CgMic></CgMic></div>
      </div>

      <div className="bottom-info">
						<p>
							Gemini may display inaccurate info, including about people, so double-check its responses. Your privacy & Gemini Apps
						</p>
					</div>
          </div>

      
    </div>
  )
}

export default Main
