import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

const EmployeeRegister = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    employeeId: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const response = await fetch('http://localhost:8080/api/auth/register/employee', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        navigate('/login?role=employee');
      } else {
        const errData = await response.text();
        setError(errData || 'Registration failed');
      }
    } catch (err) {
      setError('Network error, please try again');
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center position-relative overflow-hidden py-5">
      {/* Background elements */}
      <div className="position-absolute top-0 start-0 bg-primary rounded-circle" style={{ width: '400px', height: '400px', filter: 'blur(100px)', opacity: 0.2, transform: 'translate(-30%, -30%)' }}></div>
      <div className="position-absolute bottom-0 end-0 bg-info rounded-circle" style={{ width: '400px', height: '400px', filter: 'blur(100px)', opacity: 0.2, transform: 'translate(30%, 30%)' }}></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-card p-5 w-100"
        style={{ maxWidth: '500px', zIndex: 1 }}
      >
        <div className="text-center mb-4">
          <Link to="/" className="text-decoration-none text-gradient fw-bold fs-3">LIONIX LLP</Link>
          <h4 className="mt-3 fw-bold">Employee Registration</h4>
          <p className="text-muted small">Create your employee account</p>
        </div>

        <form onSubmit={handleRegister}>
          {error && <div className="alert alert-danger small py-2">{error}</div>}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label text-muted small">First Name</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0"><i className="bi bi-person text-muted"></i></span>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="form-control border-start-0 ps-0" placeholder="First Name" required />
              </div>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label text-muted small">Last Name</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0"><i className="bi bi-person text-muted"></i></span>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="form-control border-start-0 ps-0" placeholder="Last Name" required />
              </div>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label text-muted small">Email Address</label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-end-0"><i className="bi bi-envelope text-muted"></i></span>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-control border-start-0 ps-0" placeholder="Enter your email" required />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label text-muted small">Employee ID (Optional)</label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-end-0"><i className="bi bi-badge-ad text-muted"></i></span>
              <input type="text" name="employeeId" value={formData.employeeId} onChange={handleChange} className="form-control border-start-0 ps-0" placeholder="Enter your ID if you have one" />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-4">
              <label className="form-label text-muted small">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0"><i className="bi bi-lock text-muted"></i></span>
                <input type="password" name="password" value={formData.password} onChange={handleChange} className="form-control border-start-0 ps-0" placeholder="Password" required />
              </div>
            </div>
            <div className="col-md-6 mb-4">
              <label className="form-label text-muted small">Confirm Password</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0"><i className="bi bi-lock-fill text-muted"></i></span>
                <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="form-control border-start-0 ps-0" placeholder="Confirm" required />
              </div>
            </div>
          </div>

          <button type="submit" className="custom-btn w-100 mb-3">
            Register as Employee
          </button>

          <div className="text-center mt-3">
            <p className="text-muted small">
              Already have an account? <Link to="/login?role=employee" className="text-primary text-decoration-none">Login here</Link>
            </p>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default EmployeeRegister;
