import React from 'react'
import { Routes , Route } from 'react-router-dom'
import Register from './components/register/Register'
import Home from './components/pages/home/Home'
import Log_in_page from './components/log_in_page/Log_in_page'
import Forgot_password from './components/forgot_password/Forgot_password'
import Reset_password from './components/reset_password/Reset_password'
import Verify_code from './components/verify_code/Verify_code'

import Overview from './components/sidebar_components/overview/Overview'
import E_commerce from "./components/sidebar_components/e_commerce/E_commerce"
import Crypto from './components/sidebar_components/crypto/Crypto'
import Account_general from "./components/sidebar_components/account/account_general/Account_general"
import Customers from "./components/sidebar_components/customers/Customers"
import Customer_details from "./components/mui_charts/customer_details/Customer_details"
import Customer_edit from "./components/sidebar_components/customers/customer_edit/Customer_edit"
import Product_list from "./components/sidebar_components/products/product_list/Product_list"



const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/Log_in_page" element={<Log_in_page />} />
        <Route path="/forgot_password" element={<Forgot_password />} />
        <Route path="/Reset_password" element={<Reset_password />} />
        <Route path="/verify_code" element={<Verify_code />} />

        <Route path="/Overview" element={<Overview />} />
        <Route path="/e_commerce" element={<E_commerce />} />
        <Route path="/crypto" element={<Crypto />} />
        <Route path="/account" element={<Account_general />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/customer_details" element={<Customer_details />} />
        <Route path="/customer_edit" element={<Customer_edit />} />
        <Route path="/product_list" element={<Product_list />} />

        
      </Routes>
      

    </div>
  )
}

export default App
