
import "./Crypto.css";
import React, { useState } from 'react' 
import CryptoCards from "./../../mui_charts/crypto_chart/CryptoCards"

import BalanceChart from "./../../mui_charts/crypto_pie/BalanceChart"
  
import OperationCard from '../../mui_charts/crypto_operation/OperationCard';


import { Link } from 'react-router-dom'

// icons

import { RiHomeSmile2Line } from "react-icons/ri";
import { MdAnalytics } from "react-icons/md";
import { IoMdAnalytics } from "react-icons/io";
import { SiBitcoinsv } from "react-icons/si";

import { HiOutlineUsers } from "react-icons/hi2";
import { BsCart2 } from "react-icons/bs";
import { BsCardText } from "react-icons/bs";
import { FiTruck } from "react-icons/fi";
import { HiOutlineAcademicCap } from "react-icons/hi";
import { LiaClipboardListSolid } from "react-icons/lia";
import { IoShareSocialSharp } from "react-icons/io5";
import { IoMdListBox } from "react-icons/io";
import { LuCircleFadingArrowUp } from "react-icons/lu";
import { TbCopyCheck } from "react-icons/tb";
import { LuMail } from "react-icons/lu";
import { PiChatsBold } from "react-icons/pi";

import { RiShoppingBag2Fill } from "react-icons/ri";
import { IoIosArrowForward } from "react-icons/io";

import { IoSearchOutline } from "react-icons/io5";

import { IoIosRefresh } from "react-icons/io";
import { FaArrowRight } from "react-icons/fa6";

import { GoArrowUpRight } from "react-icons/go"; 
// import { GoArrowDownRight } from "react-icons/go";

import { MdOutlineArrowOutward } from "react-icons/md";
import { GoArrowDownRight } from "react-icons/go";

import { IoArrowForward } from "react-icons/io5";


// images
import main_link from "./../../../assets/main_link.png"
import england from "./../../../assets/england.png"
import contacts from "./../../../assets/contacts.png"
import notification from "./../../../assets/notification.png"
import user_icon from "./../../../assets/user_icon.png"

import visa_img1 from "./../../../assets/visa_img1.png"

import tick from "./../../../assets/tick.png"



const Crypto = () => {
  const [open, setOpen] = useState(false);

  const toggleSidebar = () => {
    setOpen(!open);
  };

  const SidebarItem = ({ icon, text, open, link, arrow }) => (
    <Link to={link} className="sidebar-item-link">
      <div className="sidebar_items">
        <div className="icon">{icon}</div>
        {open && <span className="text">{text}</span>}
      </div>
    </Link>
  );

  return (
    <div>

      <div className="container">

        <div className="side_bar">
          <div className={`sidebar ${open ? "open" : "closed"}`}>
            <div className="logo" onClick={toggleSidebar}>
              <img src={main_link} alt="logo" className="logo-img" />
              {open && <span className="logo-text">Devias</span>}
            </div>

            <div className="menu">
              <SidebarItem
                className="box"
                icon={<RiHomeSmile2Line />}
                text="Overview"
                open={open}
                // img={right}
                // link={"/dashboard"}
              />
              <SidebarItem
                className="box"
                icon={<MdAnalytics />}
                text="Analytics"
                open={open}
                // img={right}
                link={"/overview"}
              />
              <SidebarItem
                className="box"
                icon={<IoMdAnalytics />}
                text="E-Commerce"
                open={open}
                link={"/e_commerce"}
                // img={right}
              />
              <SidebarItem
                className="box"
                icon={<SiBitcoinsv />}
                text="Crypto"
                open={open}
                link={"/crypto"}
                // img={right}
              />
              <SidebarItem
                className="box"
                icon={<RiHomeSmile2Line />}
                text="Account"
                open={open}
                link={"/account"}
                // img={right}
              />
              <SidebarItem
                className="box1"
                // icon={<MdOutlineLiveHelp />}
                text="CONCEPTS"
                open={open}
                // img={right}
              />

              <SidebarItem
                className="box"
                icon={<HiOutlineUsers />}
                text="Customers"
                open={open}
                link={"/customers"}
                // img={right}
              />

              <SidebarItem
                className="box"
                icon={<RiShoppingBag2Fill />}
                text="Products"
                open={open}
                arrow={<IoIosArrowForward />}
                // img={right}
              />

              <SidebarItem
                className="box"
                icon={<BsCart2 />}
                text="Orders"
                open={open}
                // img={right}
              />

              <SidebarItem
                className="box"
                icon={<BsCardText />}
                text="Invoices"
                open={open}
                // img={right}
              />

              <SidebarItem
                className="box"
                icon={<FiTruck />}
                text="Logistics"
                open={open}
                // img={right}
              />

              <SidebarItem
                className="box"
                icon={<HiOutlineAcademicCap />}
                text="Academy"
                open={open}
                // img={right}
              />

              <SidebarItem
                className="box"
                icon={<LiaClipboardListSolid />}
                text="Job Listings"
                open={open}
                // img={right}
              />

              <SidebarItem
                className="box"
                icon={<IoShareSocialSharp />}
                text="Social Media"
                open={open}
                // img={right}
              />

              <SidebarItem
                className="box"
                icon={<IoMdListBox />}
                text="Blog"
                open={open}
                // img={right}
              />

              <SidebarItem
                className="box"
                icon={<LuCircleFadingArrowUp />}
                text="File Manager"
                open={open}
                // img={right}
              />

              <SidebarItem
                className="box"
                icon={<TbCopyCheck />}
                text="Kanban"
                open={open}
                // img={right}
              />

              <SidebarItem
                className="box"
                icon={<LuMail />}
                text="Mail"
                open={open}
                // img={right}
              />

              <SidebarItem
                className="box"
                icon={<PiChatsBold />}
                text="Chat"
                open={open}
                // img={right}
              />
            </div>
          </div>
        </div>

        <div className="crypto">
          
          <div className="header">
          
            <div className="input-search" style={{
              cursor:"pointer"
            }}>
          
              <IoSearchOutline /> 
           
            </div>
          
            <div className="header_logos">
          
              <div className="img1">
                <img src={england} alt="img" />
              </div>
          
              <div className="img1">
                <img src={notification} alt="img" />
              </div>
          
              <div className="img1">
                <img src={contacts} alt="img" />
              </div>
          
              <div className="img1">
                <img src={user_icon} alt="img" />
              </div>
          
            </div>
          
          </div>

          <div className="header_main">

            <div className="crypto_top">

              <h2>
                Crypto
              </h2>

              <button className='crypto_submit' type='submit'>
                <span>
                  +  
                </span> Add Wallet
              </button>

            </div>

            <div className="crypto_card">

              <div className="crypto_line">
                
                <CryptoCards />

              </div>

              <div className="visa_img">

                <img src={visa_img1} alt="img" />

              </div>

            </div>

            <div className="crypto_pie">

              <div className="balance_pie">

                <div className="current_text">

                  <h2>
                    Current Balance
                  </h2>

                  <h3>
                    Balance across all your accounts
                  </h3>

                </div>

                <div className="bitcoin_text">

                  <h3>
                    Total balance
                  </h3>

                  <p>
                    $35,916.81
                  </p>

                </div>

                <BalanceChart />

              </div>

              <div className="operation_chart">

                <OperationCard />

              </div>

            </div>

            <div className="arrow_funds">

              <h3>
                Add funds 
                <p> <GoArrowUpRight /></p>
              </h3>

              <h3>
                Transfer funds 
                <p> <GoArrowDownRight /></p>
              </h3>

            </div>

            <div className="footer_main">

              <div className="transactions">

                <div className="box">

                  <h3>
                    Transactions
                  </h3>

                  <div className="mini_t">

                    {/* mini_t = mini_text */}

                    <div className="img">

                      <MdOutlineArrowOutward />

                    </div>

                    <div className="buy_btc">

                      <h4>
                        Buy BTC
                      </h4>

                      <h5>
                        01.29.2024 / 09:36 AM
                      </h5>

                    </div>

                  </div>

                  {/* mini_t2 = mini_text2 */}

                  <div className="mini_t2">

                    {/* mini_t = mini_text */}

                    <div className="img">

                      <GoArrowDownRight />

                    </div>

                    <div className="sell_btc">

                      <h4>
                        Sell BTC
                      </h4>

                      <h5>
                        01.24.2024 / 08:47 AM
                      </h5>

                    </div>

                  </div>

                  <div className="btn_see">

                    <h3>
                      See all 
                    </h3>

                    <div className="icon">
                      <IoArrowForward />
                    </div>

                  </div>

                </div>

                <div className="box2">

                  <div className="green_btc">

                    <p style={{
                      color: "green"
                    }}>
                      + 0.1337 BTC
                    </p>

                    <p>
                      $4,805.00
                    </p>

                  </div>

                  <div className="red_btc">

                    <p style={{
                      color: "red"
                    }}> 
                      - 0.2105 BTC
                    </p>

                    <p>
                      $2,344.00
                    </p>

                  </div>

                </div>


              </div>

              <div className="upgrade">

                <img src={tick} alt="img" />

                <h3>
                  Upgrade your account to PRO.
                </h3>

                <h4>
                  Unlock exclusive features like Test Networks, Test
                  Swaps, and more.
                </h4>

                <button type='submit'>
                  Upgrade
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Crypto;
