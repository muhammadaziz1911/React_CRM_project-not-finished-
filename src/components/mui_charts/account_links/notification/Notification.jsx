import React from 'react'
import "./Notification.css"
import Switch1 from "./../../../mui_charts/switch/Switch1"
// import { Switch } from '@mui/material';


const Notification = () => {
  return (
    <div>
      
      <div className="notification">

        <div className="email">

          <div className="email_h2">

            <h2>
              Email
            </h2>

          </div>

          <div className="product_updates">

            <h3>
              Product updates
            </h3>

            <h4>
              News, announcements, and product updates.
            </h4>

          </div>

          <div className="switch">

            <Switch1 />

          </div>

        </div>

        <div className="security_updates">

          <div className="update_h">

            <h3>
              Security updates
            </h3>

            <h4>
              Important notifications about your account security.
            </h4>

          </div>

          <div className="switch">

            <Switch1 />

          </div>

        </div>

        {/* security_updates */}

        <div className="email2">

          <div className="email_h2">

            <h2>
              Email
            </h2>

          </div>

          <div className="product_updates">

            <h3>
              Product updates
            </h3>

            <h4>
              News, announcements, and product updates.
            </h4>

          </div>

          <div className="switch">

            <Switch1 />

          </div>

        </div>

      </div>

    </div>
  )
}

export default Notification
