import React from 'react'
import "./Team.css"
import region from "./../../../../assets/region.png"



const Team = () => {
  return (
    <div>
      
      <div className="team">

        <div className="header_team">

          <div className="invite">

            <h3>
              Invite members
            </h3>

            <p>
              You currently pay for 2 Editor Seats
            </p>

          </div>

          <div className="input">

            <input type="text" placeholder='Email address' />

            <button type='submit'>
              Send Invite
            </button>

          </div>

        </div>

        <div className="member_role">

          <img src={region} alt="img" />

        </div>

      </div>

    </div>
  )
}

export default Team
