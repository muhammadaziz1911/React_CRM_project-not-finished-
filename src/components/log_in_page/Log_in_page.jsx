import React from 'react'
import "./Log_in_page.css"
import { FaArrowLeft } from "react-icons/fa6";
import image from "./../../assets/image.png"
import link_svg from "./../../assets/link_svg.png"
import settings from "./../../assets/settings.png"

import { Link, useNavigate } from "react-router-dom"

const Log_in_page = () => {
  const navigate = useNavigate();
  
  // Bu yerda o'zingizning parolingizni belgilang
  const CORRECT_PASSWORD = "1911"; // Bu parolni o'zgartiring
  const CORRECT_EMAIL = "muhammadaziz"; // Bu emailni o'zgartiring

  const handleClick = (e) => {
    e.preventDefault(); // Sahifa yangilanishining oldini olish
    
    const email = document.querySelector('.input1').value;
    const password = document.querySelector('.input2').value;
    
    // Email bo'sh emasligini tekshirish
    if (!email) {
      alert("Emailni kiriting!");
      return;
    }
    
    // Parol bo'sh emasligini tekshirish
    if (!password) {
      alert("Parolni kiriting!");
      return;
    }
    
    // Email to'g'riligini tekshirish
    if (email !== CORRECT_EMAIL) {
      alert("Email xato!");
      return;
    }
    
    // Parol to'g'riligini tekshirish
    if (password !== CORRECT_PASSWORD) {
      alert("Parol xato!");
      return;
    }
    
    // Agar hammasi to'g'ri bo'lsa
    alert("Muvaffaqiyatli kirdingiz!");
    navigate("/Overview"); // Overview sahifasiga o'tish
  };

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
              Log in
            </h2>
    
            <h3>
              Don't have an account? 
              <span>
                <Link className='link_span' to="/Register">
                  Register
                </Link>
              </span>
            </h3>

          </div>

          <div className="input_buttons">

            <input className='input1' type="email" placeholder='Email Address' required />

            <input className='input2' type="password" placeholder='Password' required />

            <button onClick={handleClick} type='button'>
              Continue
            </button>

          </div>

          <span>
            <Link className='password_forgot' to="/forgot_password">
              Forgot Password?
            </Link>
          </span>

          <img className='settings' src={settings} alt="img" />

         </div> 

      </div>

    </div>
    // az11k_developer
  )
}

export default Log_in_page