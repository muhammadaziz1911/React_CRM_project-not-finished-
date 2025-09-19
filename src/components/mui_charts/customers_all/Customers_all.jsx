import React, { useState } from 'react';
import './Customers_all.css';
import { IoSearchOutline } from "react-icons/io5";
import { HiOutlineChevronDown } from "react-icons/hi2";
import { HiOutlinePencil } from "react-icons/hi2";
import { HiArrowRight } from "react-icons/hi2";
import { HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi2";

const CustomersTable = () => {
  const [sortBy, setSortBy] = useState('Last update (newest)');
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [selectedCustomers, setSelectedCustomers] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState('');

  const customers = [
    {
      id: 1,
      name: 'Carson Darrin',
      email: 'carson.darrin@devias.io',
      location: 'Cleveland, Ohio, USA',
      orders: 3,
      spent: '$300.00',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face'
    },
    {
      id: 2,
      name: 'Fran Perez',
      email: 'fran.perez@devias.io',
      location: 'Atlanta, Georgia, USA',
      orders: 0,
      spent: '$0.00',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=40&h=40&fit=crop&crop=face'
    },
    {
      id: 3,
      name: 'Jie Yan Song',
      email: 'jie.yan.song@devias.io',
      location: 'North Canton, Ohio, USA',
      orders: 6,
      spent: '$5,600.00',
      avatar: 'https://images.unsplash.com/photo-1507101105822-7472b28e22ac?w=40&h=40&fit=crop&crop=face'
    },
    {
      id: 4,
      name: 'Anika Visser',
      email: 'anika.visser@devias.io',
      location: 'Madrid, Madrid, Spain',
      orders: 1,
      spent: '$500.00',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face'
    },
    {
      id: 5,
      name: 'Miron Vitold',
      email: 'miron.vitold@devias.io',
      location: 'San Diego, California, USA',
      orders: 0,
      spent: '$0.00',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
    }
  ];

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedCustomers(new Set(customers.map(c => c.id)));
    } else {
      setSelectedCustomers(new Set());
    }
  };

  const handleSelectCustomer = (customerId) => {
    const newSelected = new Set(selectedCustomers);
    if (newSelected.has(customerId)) {
      newSelected.delete(customerId);
    } else {
      newSelected.add(customerId);
    }
    setSelectedCustomers(newSelected);
  };

  const sortOptions = [
    'Last update (newest)',
    'Last update (oldest)',
    'Name (A-Z)',
    'Name (Z-A)',
    'Orders (highest)',
    'Orders (lowest)'
  ];

  const rowsOptions = [5, 10, 25, 50];

  return (
    <div className="customers-table-container">
      {/* Header */}
      <div className="table-header">
        <div className="search-container">
          <IoSearchOutline className="search-icon" />
          <input
            type="text"
            placeholder="Search customers"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="sort-container">
          <span className="sort-label">Sort By</span>
          <div className="sort-dropdown">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              {sortOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            <HiOutlineChevronDown className="dropdown-icon" />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="customers-table">
          <thead>
            <tr>
              <th className="checkbox-column">
                <input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={selectedCustomers.size === customers.length}
                  className="checkbox"
                />
              </th>
              <th className="name-column">NAME</th>
              <th className="location-column">LOCATION</th>
              <th className="orders-column">ORDERS</th>
              <th className="spent-column">SPENT</th>
              <th className="actions-column">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id} className="table-row">
                <td className="checkbox-cell">
                  <input
                    type="checkbox"
                    checked={selectedCustomers.has(customer.id)}
                    onChange={() => handleSelectCustomer(customer.id)}
                    className="checkbox"
                  />
                </td>
                <td className="name-cell">
                  <div className="customer-info">
                    <img
                      src={customer.avatar}
                      alt={customer.name}
                      className="customer-avatar"
                    />
                    <div className="customer-details">
                      <div className="customer-name">{customer.name}</div>
                      <div className="customer-email">{customer.email}</div>
                    </div>
                  </div>
                </td>
                <td className="location-cell">{customer.location}</td>
                <td className="orders-cell">{customer.orders}</td>
                <td className="spent-cell">{customer.spent}</td>
                <td className="actions-cell">
                  <div className="action-buttons">
                    <button className="action-btn edit-btn">
                      <HiOutlinePencil />
                    </button>
                    <button className="action-btn view-btn">
                      <HiArrowRight />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="table-footer">
        <div className="rows-per-page">
          <span className="rows-label">Rows per page:</span>
          <div className="rows-dropdown">
            <select
              value={rowsPerPage}
              onChange={(e) => setRowsPerPage(Number(e.target.value))}
              className="rows-select"
            >
              {rowsOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            <HiOutlineChevronDown className="dropdown-icon" />
          </div>
        </div>
        
        <div className="pagination-info">
          1-5 of 10
        </div>
        
        <div className="pagination-controls">
          <button className="pagination-btn">
            <HiOutlineChevronLeft />
          </button>
          <button className="pagination-btn">
            <HiOutlineChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomersTable;