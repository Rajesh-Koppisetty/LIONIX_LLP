import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

const EmployerRegister = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    companyName: '',
    firstName: '',
    lastName: '',
    email: '',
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
      // Backend expects firstName to be Admin's first name, lastName for Admin's last name
      // If we want to store company name, we might need a separate field in backend. 
      // For now, we pass it but backend only maps firstName, lastName, email, password.
      const response = await fetch('http://localhost:8080/api/auth/register/employer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        navigate('/login?role=admin');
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
        style={{ maxWidth: '550px', zIndex: 1 }}
      >
        <div className="text-center mb-4">
          <Link to="/" className="text-decoration-none text-gradient fw-bold fs-3">LIONIX LLP</Link>
          <h4 className="mt-3 fw-bold">Employer Registration</h4>
          <p className="text-muted small">Create your company account</p>
        </div>

        <form onSubmit={handleRegister}>
          {error && <div className="alert alert-danger small py-2">{error}</div>}
          <div className="mb-3">
            <label className="form-label text-muted small">Company Name</label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-end-0"><i className="bi bi-building text-muted"></i></span>
              <input type="text" name="companyName" value={formData.companyName} onChange={handleChange} className="form-control border-start-0 ps-0" placeholder="Enter company name" required />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label text-muted small">Admin First Name</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0"><i className="bi bi-person text-muted"></i></span>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="form-control border-start-0 ps-0" placeholder="First Name" required />
              </div>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label text-muted small">Admin Last Name</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0"><i className="bi bi-person text-muted"></i></span>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="form-control border-start-0 ps-0" placeholder="Last Name" required />
              </div>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label text-muted small">Work Email Address</label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-end-0"><i className="bi bi-envelope text-muted"></i></span>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-control border-start-0 ps-0" placeholder="Enter work email" required />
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
            Register as Employer
          </button>

          <div className="text-center mt-3">
            <p className="text-muted small">
              Already have a company account? <Link to="/login?role=admin" className="text-primary text-decoration-none">Login here</Link>
            </p>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default EmployerRegister;
