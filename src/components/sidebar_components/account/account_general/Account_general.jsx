import React, { useState } from "react";
import "./Account_general1.css"
import Account_pages from "../../../mui_charts/account_pages/Account_pages"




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

// images
import main_link from "./../../../../assets/main_link.png";
// import england from "./../../../assets/england.png"
import england from "../../../../assets/england.png"
// import contacts from "./../../../assets/contacts.png"
import contacts from "../../../../assets/contacts.png"
import notification from "../../../../assets/notification.png"
import user_icon from "../../../../assets/user_icon.png"

import { Link } from 'react-router-dom'






const account_general = () => {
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

        <div className="account_general">

          <div className="header">

            <div
              className="input-search"
              style={{
                cursor: "pointer",
              }}
            >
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

          <div className="account_main">

            <h2>
              Account
            </h2>

            <Account_pages />

          </div>

        </div>

      </div>

    </div>
  );
};

export default account_general;
