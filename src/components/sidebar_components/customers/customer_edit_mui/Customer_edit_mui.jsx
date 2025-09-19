import React from 'react'
import "./Customer_edit_mui.css"


import { FaArrowLeftLong } from "react-icons/fa6";

import avatar from "./../../../../assets/avatar.png"

import Switch1 from "./../../../../components/mui_charts/switch/Switch1"

import Switch from '@mui/material/Switch';






const Customer_edit_mui = () => {
  return (
    <div>
      
    
      <div className="customer_edit">

        <div className="cd_header">

          <h3>
            <FaArrowLeftLong />
          </h3>

          <h3 className='customer_h3'>
            Customers
          </h3>

        </div>

        <div className="user_box">

          <div className="box1">
          
            <div className="user_img">
          
              <img src={avatar} alt="img" />
          
            </div>
          
            <div className="miron_text">
          
              <h3>
                miron.vitold@devias.io
              </h3>
          
              <h4>
                user_id: <span>
                  5e86805e2bafd54f66cc95c3
                </span>
              </h4>
          
            </div>
          
          </div>

        </div>

      </div>

      <div className="edit_customer">

        <h3>
          Edit Customer
        </h3>

        <div className="label_inp">

          <div className="input1">

            <input type="text" placeholder='Full name *' />

          </div>

          <div className="input2">

            <input type="text" placeholder='Email address *' />

          </div>

        </div>

        <div className="label_inp">

          <div className="input1">

            <input type="text" placeholder='Country ' />

          </div>

          <div className="input2">

            <input type="text" placeholder='State / Region ' />

          </div>

        </div>

        <div className="label_inp">

          <div className="input1">

            <input type="text" placeholder='Address 1' />

          </div>

          <div className="input2">

            <input type="text" placeholder='Address 2' />

          </div>

        </div>

        <div className="label_inp">

          <div className="input1">

            <input type="number" placeholder='Phone number' />

          </div>

          

        </div>

        <div className="contact_info">

          <div className="text_h3">

            <h3>
              Make Contact Info Public
            </h3>

            <p>
              Means that anyone viewing your profile will be able to see your contacts details
            </p>

          </div>

          <div className="switch_mui">

            <Switch1 />

          </div>

        </div>

        <div className="contact_info">

          <div className="text_h3">

            <h3>
              Available to hire
            </h3>

            <p>
              Toggling this will let your teammates know that you are available for acquiring new projects
            </p>

          </div>

          <div className="switch_mui">

            <Switch />

          </div>

        </div>

        <div className="buttons">

          <button className='update_button' type='submit'> Update</button>

          <button className='cancel_button' type='submit'>Cancel</button>

        </div>

      </div>

    </div>
  )
}

export default Customer_edit_mui
