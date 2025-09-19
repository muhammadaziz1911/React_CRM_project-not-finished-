import React from 'react'
import "./Details.css"



const Details = () => {
  return (
    <div>
      
      <div className="basic_details">

        <div className="detail">

          <h3>
            Basic Details
          </h3>

          <div className="text_h4">

            <h4>
              Email
            </h4>

            <p>
              miron.vitold@devias.io
            </p>

          </div>
          
          <div className="text_h4">

            <h4>
              Phone
            </h4>

            <p>
              +55 748 327 439
            </p>

          </div>
          
          <div className="text_h4">

            <h4>
              Country
            </h4>

            <p>
              USA
            </p>

          </div>
          
          <div className="text_h4">

            <h4>
              State/Region
            </h4>

            <p>
              New York
            </p>

          </div>
          
          <div className="text_h4">

            <h4>
              Address 1
            </h4>

            <p>
              New York
            </p>

          </div>
          
          <div className="text_h4">

            <h4>
              Address 2
            </h4>

            <p>
              House #25
            </p>

          </div>

          <div className="reset_p">

            <h4>
              Reset Password
            </h4>

          </div>
          

        </div>

        <div className="payment">

          <h3>
            Payment 
          </h3>

          <div className="card_h4">

            <h4>
              Credit Card
            </h4>

            <p>
              **** **** **** **** 4142
            </p>

          </div>

          <div className="card_h4">

            <h4>
              Paid
            </h4>

            <p>
              2 ($50.00)
            </p>

          </div>

          <div className="card_h4">

            <h4>
              Draft
            </h4>

            <p>
              1 ($5.00)
            </p>

          </div>

          <div className="card_h4">

            <h4>
              State/Region
            </h4>

            <p>
              2 ($50.00)
            </p>

          </div>

          <div className="card_h4">

            <h4>
              Unpaid/Due
            </h4>

            <p>
              1 ($12.00)
            </p>

          </div>

          <div className="card_h4">

            <h4>
              Refunded
            </h4>

            <p>
              0 ($0.00)
            </p>

          </div>

          <div className="card_h4">

            <h4>
              Gross Income
            </h4>

            <p>
              $1,200.00
            </p>

          </div>

          <div className="buttons">

            <button className='create_button' type='submit'>
              Create Invoice
            </button>

            <button className='send_button' type='submit'>
              Resend Due Invoices
            </button>

          </div>

          <div className="emails">

            <h3>
              Emails
            </h3>

            <div className="select">

              <select name="send">
                <option value="Resend last invoice">Resend last invoice</option>
                <option value="Resend last invoice">Forgot password</option>
                <option value="Resend last invoice">Use another way</option>
              </select>

              <br />

              <button type='submit'>
                Send email 
              </button>

            </div>

            <div className="type_date">

              <div className="mail">

              <h3>
                MAIL TYPE
              </h3>

              <h4>
                Order confirmation
              </h4>

              <h4>
                Order confirmation
              </h4>
              </div>

              <div className="date">

                <h3>
                  DATE
                </h3>

                <h4>
                  29/01/2024 | 09:45
                </h4>

                <h4>
                  28/01/2024 | 03:30
                </h4>

              </div>

              

            </div>

          </div>

          <div className="data">

            <h3>
              Data Management
            </h3>

            <button>
              Delete Account
            </button>

            <p>
              Remove this customer's chart if he requested that, if not please be aware that what has been deleted can never brought back
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Details
