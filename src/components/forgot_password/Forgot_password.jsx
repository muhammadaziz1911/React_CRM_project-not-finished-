import React from 'react'
import "./Forgot_password.css"
import { FaArrowLeft } from "react-icons/fa6";
import image from "./../../assets/image.png"
import link_svg from "./../../assets/link_svg.png"
import settings from "./../../assets/settings.png"

import { Link } from "react-router-dom"



const Forgot_password = () => {
  return (
    <div>
      
      <div className="log_in_page">

          <div className="page1">

            <h2>
              Welcome to Devias Kit PRO
            </h2>

            <p>
              A professional kit that comes with ready-to-use MUI components developed with one common goal in
            mind, help you build faster & beautiful applications
            </p>

            <h3>
              Join 6,000+ forward-thinking companies:
            </h3>

            <img src={image} alt="img" />

          </div>

         <div className="page2">
          
          <div className="devias_kit_pro">

            <img src={link_svg} alt="img" />
            <h3>
              Devias Kit PRO
            </h3>

          </div>

          <div className="dashboard">

            <div className="icon">
              <FaArrowLeft />
            </div>

            <h3>
              Dashboard
            </h3>

          </div>

          <div className="log_in">

            <h2>
              Forgot password
            </h2>
    
            {/* <h3>
            Already have an account?  
              
              <span>
                <Link className='log_in_span' to="/Log_in_page">
                  Log in
                </Link>
              </span>
              
            </h3> */}

          </div>

          <div className="input_buttons">

            

            {/* <input className='input1' type="password" placeholder='Password' required /> */}

            <input className='input2' type="email" placeholder='Email Addres' required />

            <button type='submit'>
              
              <Link className='submit_link' to="/Reset_password">
                Send reset link
              </Link>

            </button>

          </div>

          

          

          <img className='settings' src={settings} alt="img" />

         </div> 

      </div>

    </div>
  )
}

export default Forgot_password
