import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Inventory = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container-fluid"
    >
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold m-0">Inventory <span className="text-gradient">Management</span></h3>
        <button className="custom-btn">
          <i className="bi bi-plus-lg me-2"></i> Add Item
        </button>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="glass-card p-4 text-center border-start border-primary border-4">
            <h5 className="text-muted m-0">Total Items</h5>
            <h2 className="fw-bold mt-2">1,245</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="glass-card p-4 text-center border-start border-success border-4">
            <h5 className="text-muted m-0">In Stock</h5>
            <h2 className="fw-bold mt-2">1,100</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="glass-card p-4 text-center border-start border-warning border-4">
            <h5 className="text-muted m-0">Low Stock</h5>
            <h2 className="fw-bold mt-2">120</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="glass-card p-4 text-center border-start border-danger border-4">
            <h5 className="text-muted m-0">Out of Stock</h5>
            <h2 className="fw-bold mt-2">25</h2>
          </div>
        </div>
      </div>

      <div className="glass-card p-4">
        <div className="d-flex justify-content-between mb-4">
          <h5 className="fw-bold m-0">Inventory List</h5>
          <div className="d-flex gap-2">
            <select className="form-select border-secondary bg-transparent" style={{ width: '150px' }}>
              <option>All Categories</option>
              <option>Electronics</option>
              <option>Furniture</option>
              <option>Stationery</option>
            </select>
            <div className="input-group" style={{ maxWidth: '250px' }}>
              <span className="input-group-text bg-transparent border-secondary"><i className="bi bi-search text-muted"></i></span>
              <input type="text" className="form-control border-secondary border-start-0 ps-0" placeholder="Search item..." />
            </div>
          </div>
        </div>
        
        <div className="table-responsive">
          <table className="table table-hover table-borderless align-middle">
            <thead className="border-bottom border-secondary">
              <tr>
                <th className="text-muted">Item ID</th>
                <th className="text-muted">Product Name</th>
                <th className="text-muted">Category</th>
                <th className="text-muted">Stock</th>
                <th className="text-muted">Status</th>
                <th className="text-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: 'INV-001', name: 'MacBook Pro 16"', category: 'Electronics', stock: 45, status: 'In Stock', color: 'success' },
                { id: 'INV-002', name: 'Ergonomic Chair', category: 'Furniture', stock: 12, status: 'Low Stock', color: 'warning' },
                { id: 'INV-003', name: 'Logitech Mouse', category: 'Electronics', stock: 0, status: 'Out of Stock', color: 'danger' },
                { id: 'INV-004', name: 'A4 Printing Paper', category: 'Stationery', stock: 500, status: 'In Stock', color: 'success' },
                { id: 'INV-005', name: 'Dell XPS 15', category: 'Electronics', stock: 8, status: 'Low Stock', color: 'warning' },
              ].map((item, i) => (
                <tr key={i}>
                  <td className="fw-bold text-muted">{item.id}</td>
                  <td className="fw-medium">{item.name}</td>
                  <td>{item.category}</td>
                  <td>{item.stock}</td>
                  <td><span className={`badge bg-${item.color} bg-opacity-10 text-${item.color} rounded-pill px-3`}>{item.status}</span></td>
                  <td>
                    <button className="btn btn-sm btn-link text-secondary"><i className="bi bi-pencil-square"></i></button>
                    <button className="btn btn-sm btn-link text-danger"><i className="bi bi-trash"></i></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default Inventory;
