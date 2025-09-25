import React from 'react'
import { AiOutlineMenu, AiOutlineSetting } from "react-icons/ai";
import { AiOutlinePlus } from "react-icons/ai";
import { AiOutlineHistory } from "react-icons/ai";
import { AiFillSetting } from "react-icons/ai";
import { AiOutlineQuestionCircle } from "react-icons/ai";
import "./SideBar.css";
import { useState } from 'react';

const SideBar = () => {

    const[toggle , setToggle] = useState(false);

  return (
    <div className="sidebar">
        <div className="top">
            <AiOutlineMenu className="icon" onClick={() => (setToggle(prev => !prev))}></AiOutlineMenu>
        </div>

        <div className="new-chat">
            <div><AiOutlinePlus className="icon"></AiOutlinePlus></div>
           {toggle && <p>New Chat</p>}
        </div>
        <div className="recent">
            {toggle &&<p className="recent-title">Recent</p>}
        </div>

        <div className="bottom">
            <div className="bottom-item recent-entry">
               <AiOutlineQuestionCircle className="icon"></AiOutlineQuestionCircle>
               {toggle &&<p>Help</p>}
            </div>

            <div className="bottom-item recent-entry">
                <AiOutlineHistory className="icon"></AiOutlineHistory>
                {toggle &&<p>Activity</p>}
                </div>

            <div className="bottom-item recent-entry">
                <AiOutlineSetting className="icon"></AiOutlineSetting>
                {toggle &&<p>Settings</p>}

            </div>
        </div>
      
    </div>
  )
}

export default SideBar
