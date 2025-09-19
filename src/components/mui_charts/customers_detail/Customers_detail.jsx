import React from 'react'
import "./Customers_detail.css"
import Customer_mui from "../../mui_charts/customer_mui/Customer_mui"




import avatar from "./../../../assets/avatar.png"







// icons
import { FaArrowLeftLong } from "react-icons/fa6";
import { MdOutlineModeEditOutline } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";




const Customers_detail = () => {


  

  return (
    <div>
      
      <div className="customer_detail">

        <div className="cd_header">

          <h3>
            <FaArrowLeftLong />
          </h3>

          <h3 className='customer_h3'>
            Customers
          </h3>

        </div>

        <div className="cd_main">

          <div className="main_boxes">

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

            <div className="box1">

              <button className='edit_button' type='submit'>
                <p>
                  Edit
                </p>  
                <div className="icon1">
                  <MdOutlineModeEditOutline />
                </div>
              </button>

              <button className='action_button' type='submit'>
                <p>
                  Actions  
                </p>  
                <div className="icon2">
                  <IoIosArrowDown />
                </div>
              </button>


            </div>


          </div>

          <div className="mui_main">

            <Customer_mui />

          </div>

        </div>

      </div>

    </div>
  )
}

export default Customers_detail
