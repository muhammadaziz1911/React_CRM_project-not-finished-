
import "./Verify_code.css";
import { FaArrowLeft } from "react-icons/fa6";
import image from "./../../assets/image.png";
import link_svg from "./../../assets/link_svg.png";
import settings from "./../../assets/settings.png";
import React, { useEffect } from 'react'


const Verify_code = () => {

  useEffect(() => {
    const inputs = document.querySelectorAll('.code-inputs input');

    inputs.forEach((input, index) => {
      input.addEventListener('input', () => {
        const value = input.value;
        if (value.length === 1 && index < inputs.length - 1) {
          inputs[index + 1].focus();
        }
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && input.value === '' && index > 0) {
          inputs[index - 1].focus();
        }
      });
    });

    // Tozalash (cleanup)
    return () => {
      inputs.forEach((input) => {
        input.replaceWith(input.cloneNode(true));
      });
    };
  }, []);

  return (
    <div>

      <div className="log_in_page">
        <div className="page1">
          <h2>Welcome to Devias Kit PRO</h2>

          <p>
            A professional kit that comes with ready-to-use MUI components
            developed with one common goal in mind, help you build faster &
            beautiful applications
          </p>

          <h3>Join 6,000+ forward-thinking companies:</h3>

          <img src={image} alt="img" />
        </div>

        <div className="page2">
          <div className="devias_kit_pro">
            <img src={link_svg} alt="img" />
            <h3>Devias Kit PRO</h3>
          </div>

          <div className="dashboard">
            <div className="icon">
              <FaArrowLeft />
            </div>

            <h3>Dashboard</h3>
          </div>

          
            
            <div className="verify-container">
              <h2>Verify code</h2>
              <label>Code</label>
              <div className="code-inputs">
                <input type="text" maxLength="1" />
                <input type="text" maxLength="1" />
                <input type="text" maxLength="1" />
                <input type="text" maxLength="1" />
                <input type="text" maxLength="1" />
                <input type="text" maxLength="1" />
              </div>
              <button className="verify-btn">Verify</button>
            </div>

          

          {/* <div className="input_buttons">
            <input
              className="input1"
              type="password"
              placeholder="Password"
              required
            />

            <input
              className="input2"
              type="password"
              placeholder="Password (Confirm)"
              required
            />

            <button type="submit">Reset</button>
          </div> */}

          <img className="settings" src={settings} alt="img" />
        </div>
      </div>
      
    </div>
  );
};

export default Verify_code;
