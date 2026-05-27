import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const EmployeeDirectory = () => {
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

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container-fluid"
    >
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold m-0">Colleague <span className="text-gradient">Directory</span></h3>
          <p className="text-muted m-0 mt-1">Find and connect with people across the company.</p>
        </div>
      </div>

      <div className="glass-card p-4">
        <div className="mb-4">
          <div className="input-group" style={{ maxWidth: '400px' }}>
            <span className="input-group-text bg-transparent border-secondary"><i className="bi bi-search text-muted"></i></span>
            <input 
              type="text" 
              className="form-control border-secondary bg-transparent text-main" 
              placeholder="Search by name, email, or role..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status"></div>
            <p className="text-secondary mt-2">Loading directory...</p>
          </div>
        ) : filteredEmployees.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-people fs-1 text-secondary mb-3"></i>
            <h5 className="text-secondary">No colleagues found.</h5>
          </div>
        ) : (
          <div className="row g-4">
            {filteredEmployees.map((emp) => (
              <div key={emp.id} className="col-md-6 col-lg-4 col-xl-3">
                <div className="card h-100 bg-dark border-secondary border-opacity-25 shadow-sm text-center p-4 hover-primary transition">
                  <div className="mb-3 position-relative d-inline-block mx-auto">
                    <img 
                      src={`https://ui-avatars.com/api/?name=${emp.firstName}+${emp.lastName}&background=random&size=128`} 
                      alt={emp.firstName} 
                      className="rounded-circle border border-2 border-secondary" 
                      width="80" 
                      height="80" 
                    />
                    <span className="position-absolute bottom-0 end-0 p-2 bg-success border border-dark rounded-circle" title="Active">
                      <span className="visually-hidden">Active</span>
                    </span>
                  </div>
                  <h5 className="fw-bold text-white mb-1">{emp.firstName} {emp.lastName}</h5>
                  <p className="text-primary fw-medium small mb-3">{emp.role}</p>
                  
                  <div className="d-flex justify-content-center gap-2 mt-auto">
                    <a href={`mailto:${emp.email}`} className="btn btn-outline-secondary btn-sm rounded-pill px-3 flex-grow-1">
                      <i className="bi bi-envelope me-1"></i> Email
                    </a>
                    <button className="btn btn-outline-primary btn-sm rounded-pill px-3 flex-grow-1">
                      <i className="bi bi-chat-dots me-1"></i> Chat
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default EmployeeDirectory;
