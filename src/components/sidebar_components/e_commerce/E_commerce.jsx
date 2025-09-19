import React, { useState } from 'react'
import "./E_commerce.css"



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

import { IoIosRefresh } from "react-icons/io";
import { FaArrowRight } from "react-icons/fa6";

// import { FaArrowRight } from "react-icons/fa6";




import Line_chart from "./../../mui_charts/line_chart/Line_chart"
import CostBreakdownChart from '../../mui_charts/pie_chart/CostBreakdownChart';


import { Link } from 'react-router-dom'


// images
import main_link from "./../../../assets/main_link.png"
import contacts from "./../../../assets/contacts.png"
import notification from "./../../../assets/notification.png"
import user_icon from "./../../../assets/user_icon.png"
import england from "./../../../assets/england.png"

import box_icon1 from "./../../../assets/box_icon1.png"
import box_icon2 from "./../../../assets/box_icon2.png"
import box_icon3 from "./../../../assets/box_icon3.png"
import more from "./../../../assets/more.png"

import h_b1 from "./../../../assets/h_b1.png"
import h_n1 from "./../../../assets/h_n1.png"
import handle_img from "./../../../assets/handle_img.png"

// country imgs


import map from "./../../../assets/map.png"
import usa from "./../../../assets/usa.png"
import spain from "./../../../assets/spain.png"
import germany from "./../../../assets/germany.png"
import united_kingdom from "./../../../assets/united_kingdom.png"
import canada from "./../../../assets/canada.png"


import progressing from "./../../../assets/progressing.png"





const E_commerce = () => {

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

              <div className="e_commerce" >

                <div className="header">
                
                  <div className="input-search">
                
                              
                    <input type="text" placeholder='search' />
                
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

                <div className="main_header">

                  <div className="e_commerce_header">

                    <h2>
                      E-Commerce
                    </h2>

                    <button type='submit'>
                      <IoIosRefresh /> Sync Data
                    </button>

                  </div>

                </div>

                <div className="e_commerce_stars">

                  <div className="today_stars">
                    <h3 className='today_h3'>
                      Today's Stats
                    </h3>

                    <div className="box_stats">

                      <div className="box1">
                        
                        <div className="img">
                          <img src={box_icon1} alt="img" />
                        </div>

                        <div className="text">
                          <h3>
                            Sales
                          </h3>
                          <p>
                            $152K
                          </p>
                        </div>

                      </div>

                      <div className="box2">
                        
                        <div className="img">
                          <img src={box_icon2} alt="img" />
                        </div>

                        <div className="text">
                          <h3>
                            Cost
                          </h3>
                          <p>
                            $99.7K
                          </p>
                        </div>

                      </div>

                      <div className="box3">
                        
                        <div className="img">
                          <img src={box_icon3} alt="img" />
                        </div>

                        <div className="text">
                          <h3>
                            Profit
                          </h3>
                          <p>
                            $32.1K
                          </p>
                        </div>

                      </div>

                    </div>

                    <div className="mui_chart">

                      <h3>
                        Sales Ravenue
                      </h3>

                      <div className="line_chart">
                        <Line_chart />
                      </div>

                    </div>

                  </div>

                  <div className="selling_products">
                    
                    <div className="header_selling">

                      <h3>
                        Top Selling Products
                      </h3>

                      <img src={more} alt="" />

                    </div>

                    <div className="health_boxes">

                      <div className="h_box1">

                        <img src={handle_img} alt="img" />

                        <div className="h3_h4">
                          <h3>Healthcare Erbology</h3>
                          <h4>in Accessories</h4>
                        </div>

                        <p>
                          <span>
                            13, 153
                          </span>
                          <br />
                          in sales
                        </p>

                        <img src={h_n1} alt="img" />

                      </div>

                      <div className="h_box2">

                        <img src={handle_img} alt="img" />

                        <div className="h3_h4">
                          <h3>Makeup Lancome
                          Rouge</h3>
                          <h4>in Accessories</h4>
                        </div>

                        <p>
                          <span>
                            10,300
                          </span>
                          <br />
                          in sales
                        </p>

                        <img src={h_n1} alt="img" />

                      </div>

                      <div className="h_box3">

                        <img src={handle_img} alt="img" />

                        <div className="h3_h4">
                          <h3>Lounge Puff</h3>
                          <h4>in Accessories</h4>
                        </div>

                        <p>
                          <span>
                            5,300
                          </span>
                          <br />
                          in sales
                        </p>

                        <img src={h_n1} alt="img" />

                      </div>

                      <div className="h_box4">

                        <img src={h_b1} alt="img" />

                        <div className="h3_h4">
                          <h3>Skincare Necessaire</h3>
                          <h4>in Accessories</h4>
                        </div>

                        <p>
                          <span>
                            1,203
                          </span>
                          <br />
                          in sales
                        </p>

                        <img src={h_n1} alt="img" />

                      </div>

                      <div className="h_box5">

                        <img src={h_b1} alt="img" />

                        <div className="h3_h4">
                          <h3>Scincare Soja
                          CO</h3>
                          <h4>in Accessories</h4>
                        </div>

                        <p>
                          <span>
                            254
                          </span>
                          <br />
                          in sales
                        </p>

                        <img src={h_n1} alt="img" />

                      </div>

                      <div className="see_button">

                        <button type='submit'>
                          See All 
                        </button>
                          <FaArrowRight />

                      </div>

                    </div>

                  </div>

                </div>

                <div className="mui_map">

                  <div className="mui_chart">

                    <div className="mui_chart_header">

                      <h3>
                        Sales by Country
                      </h3>

                    </div>

                    <div className="mui_main">

                      <div className="map_img">
                        <img src={map} alt="img" />
                      </div>

                      <div className="mui_country">

                        <h2 className='total_h2'>
                          Total
                        </h2>
                        <h3 className='total_h3'>
                          $152K
                        </h3>

                        <div className="country_boxes">
                          
                          <div className="c_box1">

                            <img className='c_box1_img' src={usa} alt="img" />

                            <div className="line_img">
                              <h4>
                                United States
                              </h4>
                              <img src={progressing} alt="img" />
                            </div>

                            <p>
                              60%
                            </p>

                          </div>

                          {/* box2 */}

                          <div className="c_box2">

                            <img className='c_box2_img' src={spain} alt="img" />

                            <div className="line_img">
                              <h4>
                                Spain
                              </h4>
                              <img src={progressing} alt="img" />
                            </div>

                            <p>
                              20%
                            </p>

                          </div>

                          {/* box3 */}

                          <div className="c_box3">

                            <img className='c_box3_img' src={united_kingdom} alt="img" />

                            <div className="line_img">
                              <h4>
                                United Kingdom
                              </h4>
                              <img src={progressing} alt="img" />
                            </div>

                            <p>
                              10%
                            </p>

                          </div>

                          {/* box4 */}

                          <div className="c_box4">

                            <img className='c_box4_img' src={germany} alt="img" />

                            <div className="line_img">
                              <h4>
                                Germany
                              </h4>
                              <img src={progressing} alt="img" />
                            </div>

                            <p>
                              5%
                            </p>

                          </div>

                          {/* box5 */}

                          <div className="c_box5">

                            <img className='c_box5_img' src={canada} alt="img" />

                            <div className="line_img">
                              <h4>
                                Canada
                              </h4>
                              <img src={progressing} alt="img" />
                            </div>

                            <p>
                              5%
                            </p>

                          </div>

                        </div>

                      </div>

                    </div>

                  </div>

                  <div className="mui_pie">

                    <CostBreakdownChart />

                  </div>

                </div>

              </div>

            </div>

    </div>
  )
}

export default E_commerce
