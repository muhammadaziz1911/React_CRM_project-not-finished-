import React from "react";
import "./General.css"
import { Switch } from '@mui/material';



import person_general from "./../../../../assets/person_general.png"



const General = () => {

  
  const handleSave = () => {
    alert("Full name saved!");
  };
  

  return (
    <div>
      
      <div className="general">

        <div className="basic_details">

          <div className="box1">

            <h3>
              Basic details
            </h3>

          </div>

          <div className="box2">

            <div className="img">

              <img src={person_general} alt="img" />

              <p>
                Change
              </p>

            </div>

            <div className="input1">

              <div class="container1">

                <input
                  type="text"
                  id="name"
                  autocomplete="off"
                  placeholder=" "
                  class="form__input"
                />
                <label for="name">Full Name</label>
              
              </div>

              <button onClick={handleSave} className='save' type='submit'>
                Save
              </button>

            </div>

            <div className="input2">

              <div className="input_edit">

              <input
                  type="text"
                  id="name"
                  autocomplete="off"
                  placeholder="anika.visser@devias.io"
                  class="form2__input"
                />
                

              </div>

              <button className='edit' type='submit'>
                Edit
              </button>

            </div>

          </div>


        </div>

        <div className="public_profile">

          <div className="show1">

            <h3>
              Public profile
            </h3>

          </div>
          
          <div className="show2">

            <div className="show2_box1">

              <div className="show2_text">

                <h3>
                  Make Contact Info Public
                </h3>

                <p>
                  Means that anyone viewing your profile will be able to see your contacts details.
                </p>

              </div>

              <div className="switch">

                <Switch />

              </div>

            </div>

            {/* show2_box2 */}

            <div className="show2_box2">

              <div className="show2_text">

                <h3>
                   Aviable to hire
                </h3>

                <p>
                  Toggling this will let your teammates know that you are available for acquiring new projects.
                </p>

              </div>

              <div className="switch">

                <Switch />

              </div>

            </div>

          </div>
          

        </div>

        <div className="delete_account">

          <div className="delete_box1">

            <h3>
              Delete Account
            </h3>

          </div>

          <div className="delete_box2">

            <h3>
              Delete your account and all of your source data. This is irreversible.
            </h3>

            <button type='submit'>
              Delete account
            </button>

          </div>


        </div>

      </div>

    </div>
  )
}

export default General
