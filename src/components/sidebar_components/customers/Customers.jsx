import React, { useState } from "react";
import "./Customers.css"
import Customers_tabs from "./../../mui_charts/customers_tabs/Customers_tabs"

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
import { IoIosArrowForward, IoIosArrowDown } from "react-icons/io";

import { IoSearchOutline } from "react-icons/io5";

import { CiImport } from "react-icons/ci";
import { CiExport } from "react-icons/ci";

// images
import main_link from "./../../../assets/main_link.png"
import england from "./../../../assets/england.png"
import notification from "./../../../assets/notification.png"
import contacts from "./../../../assets/contacts.png" 
import user_icon from "./../../../assets/user_icon.png"

import { Link } from 'react-router-dom'

const Customers = () => {
  const [open, setOpen] = useState(false);
  const [customersExpanded, setCustomersExpanded] = useState(false);
  const [productsExpanded, setProductsExpanded] = useState(false);

  const toggleSidebar = () => {
    setOpen(!open);
  };

  const toggleCustomers = () => {
    setCustomersExpanded(!customersExpanded);
  };

  const toggleProducts = () => {
    setProductsExpanded(!productsExpanded);
  };

  const SidebarItem = ({ icon, text, open, link, arrow, onClick, isExpandable }) => (
    <div onClick={onClick} className={`sidebar-item-container ${isExpandable ? 'expandable' : ''}`}>
      {link && !isExpandable ? (
        <Link to={link} className="sidebar-item-link">
          <div className="sidebar_items">
            <div className="icon">{icon}</div>
            {open && <span className="text">{text}</span>}
            {arrow && open && <div className="arrow">{arrow}</div>}
          </div>
        </Link>
      ) : (
        <div className="sidebar_items">
          <div className="icon">{icon}</div>
          {open && <span className="text">{text}</span>}
          {arrow && open && <div className="arrow">{arrow}</div>}
        </div>
      )}
    </div>
  );

  const SubMenuItem = ({ text, link }) => (
    <Link to={link} className="sub-menu-item">
      <div className="sub-menu-content">
        <div className="sub-menu-dot"></div>
        <span className="sub-menu-text">{text}</span>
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
                link={"/dashboard"}
              />
              <SidebarItem
                className="box"
                icon={<MdAnalytics />}
                text="Analytics"
                open={open}
              />
              <SidebarItem
                className="box"
                icon={<IoMdAnalytics />}
                text="E-Commerce"
                open={open}
                link={"/e_commerce"}
              />
              <SidebarItem
                className="box"
                icon={<SiBitcoinsv />}
                text="Crypto"
                open={open}
                link={"/crypto"}
              />
              <SidebarItem
                className="box"
                icon={<RiHomeSmile2Line />}
                text="Account"
                open={open}
                link={"/account"}
              />
              <SidebarItem
                className="box1"
                text="CONCEPTS"
                open={open}
              />

              {/* Customers with expandable functionality */}
              <SidebarItem
                className="box"
                icon={<HiOutlineUsers />}
                text="Customers"
                open={open}
                arrow={customersExpanded ? <IoIosArrowDown /> : <IoIosArrowForward />}
                onClick={toggleCustomers}
                isExpandable={true}
              />

              {/* Sub-menu for Customers */}
              {customersExpanded && open && (
                <div className="sub-menu">
                  <SubMenuItem text="List" link="/customers" />
                  <SubMenuItem text="Details" link="/customer_details" />
                  <SubMenuItem text="Edit" link="/customer_edit" />
                </div>
              )}

              {/* Products with expandable functionality */}
              <SidebarItem
                className="box"
                icon={<RiShoppingBag2Fill />}
                text="Products"
                open={open}
                arrow={productsExpanded ? <IoIosArrowDown /> : <IoIosArrowForward />}
                onClick={toggleProducts}
                isExpandable={true}
              />

              {/* Sub-menu for Products */}
              {productsExpanded && open && (
                <div className="sub-menu">
                  <SubMenuItem text="List" link="/product_list" />
                  <SubMenuItem text="Create" link="/product_create" />
                </div>
              )}

              <SidebarItem
                className="box"
                icon={<BsCart2 />}
                text="Orders"
                open={open}
              />

              <SidebarItem
                className="box"
                icon={<BsCardText />}
                text="Invoices"
                open={open}
              />

              <SidebarItem
                className="box"
                icon={<FiTruck />}
                text="Logistics"
                open={open}
              />

              <SidebarItem
                className="box"
                icon={<HiOutlineAcademicCap />}
                text="Academy"
                open={open}
              />

              <SidebarItem
                className="box"
                icon={<LiaClipboardListSolid />}
                text="Job Listings"
                open={open}
              />

              <SidebarItem
                className="box"
                icon={<IoShareSocialSharp />}
                text="Social Media"
                open={open}
              />

              <SidebarItem
                className="box"
                icon={<IoMdListBox />}
                text="Blog"
                open={open}
              />

              <SidebarItem
                className="box"
                icon={<LuCircleFadingArrowUp />}
                text="File Manager"
                open={open}
              />

              <SidebarItem
                className="box"
                icon={<TbCopyCheck />}
                text="Kanban"
                open={open}
              />

              <SidebarItem
                className="box"
                icon={<LuMail />}
                text="Mail"
                open={open}
              />

              <SidebarItem
                className="box"
                icon={<PiChatsBold />}
                text="Chat"
                open={open}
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

          <div className="customers_link">
            {/* Main content goes here */}

            <div className="c_header">

              <div className="customers_import">

                <h2>
                  Customers
                </h2>

                <h3>
                  <p>
                    <CiImport /> Import
                  </p>
                  <p>
                    <CiExport /> Export
                  </p>
                </h3>

                </div>

                <div className="button">

                  <button type='submit'>
                    +  Add
                  </button>

                </div>

            </div>

            <div className="all">

              <Customers_tabs />

            </div>


          </div>

        </div>
      </div>
    </div>
  );
};

export default Customers;