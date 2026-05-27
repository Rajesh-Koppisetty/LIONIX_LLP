import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const AdminEmployees = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8080/api/employees')
      .then(res => res.json())
      .then(data => {
        setEmployees(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch employees:", err);
        setIsLoading(false);
      });
  }, []);

  const filteredEmployees = employees.filter(emp => 
    (emp.firstName && emp.firstName.toLowerCase().includes(searchTerm.toLowerCase())) || 
    (emp.lastName && emp.lastName.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (emp.email && emp.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (emp.role && emp.role.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const formatDate = (isoString) => {
    if (!isoString) return 'N/A';
    return new Date(isoString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold m-0">Employee Management</h3>
          <p className="text-muted m-0">View, add, and manage company employees.</p>
        </div>
        <button className="custom-btn"><i className="bi bi-person-plus me-2"></i> Add Employee</button>
      </div>

      <div className="glass-card p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div className="input-group w-auto">
            <span className="input-group-text bg-transparent border-secondary"><i className="bi bi-search text-muted"></i></span>
            <input 
              type="text" 
              className="form-control border-secondary bg-transparent text-main" 
              placeholder="Search employees..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn btn-outline-secondary"><i className="bi bi-funnel me-2"></i> Filter</button>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="text-muted">
              <tr>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">
                    <div className="spinner-border spinner-border-sm me-2" role="status"></div> Loading employees...
                  </td>
                </tr>
              ) : filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">No employees found.</td>
                </tr>
              ) : (
                filteredEmployees.map((emp) => (
                  <tr key={emp.id}>
                    <td className="fw-bold">{emp.employeeId || `EMP-${emp.id}`}</td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <img src={`https://ui-avatars.com/api/?name=${emp.firstName}+${emp.lastName}&background=random`} alt={emp.firstName} className="rounded-circle" width="32" height="32" />
                        {emp.firstName} {emp.lastName}
                      </div>
                    </td>
                    <td className="text-muted">{emp.email}</td>
                    <td>{emp.role}</td>
                    <td>
                      <span className="badge bg-success bg-opacity-10 text-success rounded-pill px-3">
                        Active
                      </span>
                    </td>
                    <td>{formatDate(emp.createdAt)}</td>
                    <td>
                      <button className="btn btn-sm btn-link text-primary"><i className="bi bi-pencil-square"></i></button>
                      <button className="btn btn-sm btn-link text-danger"><i className="bi bi-trash"></i></button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminEmployees;
