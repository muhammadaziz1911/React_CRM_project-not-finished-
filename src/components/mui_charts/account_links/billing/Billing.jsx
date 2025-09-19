import React from 'react'
import SVG from "./../../../../assets/SVG.png"
import "./Billling.css"


// icon
import { MdEdit } from "react-icons/md";



const Billing = () => {
  return (
    <div>
      
      <div className="account_billing">

        <h3>
          Change Plan
        </h3>

        <p>
          You can upgrade and downgrade whenever you want
        </p>

        <div className="startup_main">

          <div className="startup_box">

            <img src={SVG} alt="img" />

            <div className="h4_p">

              <h4>
                $0.00
              </h4>

              <p>
                /mo
              </p>

            </div>

            <h3>
              STARTUP
            </h3>

          </div>

          <div className="startup_box2">

            <img src={SVG} alt="img" />

            <div className="h4_p1">

              <h4>
                $4.99
              </h4>

              <p>
                /mo
              </p>

            </div>

            <h3>
              STANDART
            </h3>

            <h4 className='using_h4'>
              Using now
            </h4>

          </div>

          <div className="startup_box3">

            <img src={SVG} alt="img" />

            <div className="h4_p2">

              <h4>
                $29.99
              </h4>

              <p>
                /mo
              </p>

            </div>

            <h3>
              BUSSINES
            </h3>

          </div>


        </div>

        <div className="billing_details">

          <div className="header_d">

            <h2>
              Billing details
            </h2>

            <button className='billing_btn' type='submit'>
              <div className="icon">
                <MdEdit />  
              </div>

              <div className="btn_text">
                Edit
              </div>

            </button>

          </div>

          <div className="table_panel">

            <div className="line1">

              <h3>
                Billing name
              </h3>

              <p>
                John Doe
              </p>

            </div>

            <div className="line2">

              <h3>
                Card number
              </h3>

              <p>
                **** 1111
              </p>

            </div>

            <div className="line3">

              <h3>
                Country
              </h3>

              <p>
                Germany
              </p>

            </div>

            <div className="line4">

              <h3>
                Zip / Postal code
              </h3>

              <p>
                667123
              </p>

            </div>


          </div>

          <div className="text_btn">

            <p>
              We cannot refund once you purchased a subscription, but you can always <span>
                Cancel
              </span>
            </p>

            <button type='submit'>
              Upgrade Plan 
            </button>

          </div>

        </div>

        <div className="invoice_history">

          <h3>
            Invoice history
          </h3>

          <p>
            You can view and download all your previous invoices here. If you've just made a payment, it may take a few hours for it to appear in the table below.
          </p>

        </div>

        <div className="data_total">

          <div className="data_h3">

            <h3>
              DATE
            </h3>

            <h3>
              TOTAL (INCL. TAX)
            </h3>

          </div>

          <div className="table_text">

            <div className="jan_usd">

              <h4>
                01 Jan 2024
              </h4>

              <h4>
                $4.99
              </h4>

            </div>

            <div className="link_voice">

              <p>
                View Invoice
              </p>

            </div>

          </div>

          <div className="table_text2">

            <div className="jan_usd">

              <h4>
                01 Dec 2023
              </h4>

              <h4>
                $4.99
              </h4>

            </div>

            <div className="link_voice">

              <p>
                View Invoice
              </p>

            </div>

          </div>

          <div className="table_text3">

            <div className="jan_usd">

              <h4>
                01 Nov 2023
              </h4>

              <h4>
                $4.99
              </h4>

            </div>

            <div className="link_voice">

              <p>
                View Invoice
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Billing
