import React from 'react'
import "./Security.css"
import { GoDotFill } from "react-icons/go";

// images
import r_arrow from "./../../../../assets/r_arrow.png"



const Security = () => {
  return (
    <div>
      
      <div className="security">

        <div className="change_password">

          <h3>
            Change password
          </h3>

          <input type="text" placeholder='Thebestpasswordever123#' />

          <button type='submit'>
            Edit
          </button>

        </div>

        <div className="multi_factor">

          <h3>
            Multi Factor Authentication
          </h3>

          <div className="app_boxes">

            <div className="app_box1">

            <div className="icon">

              <h4 className='icon_h4'>
                <GoDotFill />
              </h4>

              <h4 className='icon2_h4'>
                Off
              </h4>

            </div>

            <div className="app">

              <h4>
                Authenticator App
              </h4>

            </div>

            <div className="text_p">

              <p>
                Use an authenticator app to generate one time security codes.
              </p>

            </div>

            <button type='submit'> 
              <p>
              Set up
              </p>
               <img src={r_arrow} alt="img" />
            </button>

          </div>

          <div className="app_box2">

            <div className="icon">

              <h4 className='icon_h4'>
                <GoDotFill />
              </h4>

              <h4 className='icon2_h4'>
                Off
              </h4>

            </div>

            <div className="app">

              <h4>
                Text Message
              </h4>

            </div>

            <div className="text_p">

              <p>
                Use an authenticator app to generate one time security codes.
              </p>

            </div>

            <button type='submit'> 
              <p>
              Set up
              </p>
               <img src={r_arrow} alt="img" />
            </button>

          </div>

          </div>


        </div>

        <div className="login_history">

          <div className="history_header">

            <h3>
              Login history
            </h3>

            <h4>
              Your recent login activity
            </h4>

          </div>

          <div className="login_type">

            <div className="type_header">

              <h3>
                LOGIN TYPE
              </h3>

              <h3>
                IP ADDRESS
              </h3>

              <h3>
                CLIENT
              </h3>

            </div>

            <div className="credit_login1">

              <h4>
                <p>
                  Credential login
                </p>
                  
                <p>
                  on 08:14 AM 01/31/2024
                </p>
              </h4>

              <h4>
                95.130.17.84
              </h4>

              <h4>
                Chrome, Mac OS 10.15.7
              </h4>

            </div>

            <div className="credit_login1">

              <h4>
                <p>
                  Credential login
                </p>
                  
                <p>
                  on 08:14 AM 01/31/2024
                </p>
              </h4>

              <h4>
                95.130.17.84
              </h4>

              <h4>
                Chrome, Mac OS 10.15.7
              </h4>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Security
