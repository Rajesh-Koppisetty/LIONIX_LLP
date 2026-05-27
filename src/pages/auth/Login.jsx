import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const role = queryParams.get('role') || 'employee';

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        const data = await response.json();
        // Save user data to localStorage so we know who is logged in
        localStorage.setItem('user', JSON.stringify(data));

        if (role === 'admin' || data.role === 'EMPLOYER') {
          navigate('/admin-dashboard');
        } else {
          navigate('/employee-dashboard');
        }
      } else {
        const errData = await response.text();
        setError(errData || 'Login failed');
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
        style={{ maxWidth: '450px', zIndex: 1 }}
      >
        <div className="text-center mb-4">
          <Link to="/" className="text-decoration-none text-gradient fw-bold fs-3">LIONIX LLP</Link>
          <h4 className="mt-3 fw-bold text-capitalize">Welcome Back, {role}</h4>
          <p className="text-muted small">Sign in to access your dashboard</p>
        </div>

        <form onSubmit={handleLogin}>
          {error && <div className="alert alert-danger small py-2">{error}</div>}
              <div className="mb-3">
                <label className="form-label text-muted small">Email or Employee ID</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0"><i className="bi bi-person text-muted"></i></span>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-control border-start-0 ps-0" placeholder="Enter your email" required />
                </div>
              </div>
              <div className="mb-4">
                <label className="form-label text-muted small">Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0"><i className="bi bi-lock text-muted"></i></span>
                  <input type="password" name="password" value={formData.password} onChange={handleChange} className="form-control border-start-0 ps-0" placeholder="Enter your password" required />
                </div>
              </div>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="rememberMe" />
                  <label className="form-check-label text-muted small" htmlFor="rememberMe">Remember me</label>
                </div>
                <a href="#" className="text-primary text-decoration-none small">Forgot password?</a>
              </div>

          <button type="submit" className="custom-btn w-100 mb-3">
            Login
          </button>

          <div className="text-center mt-4">
            <p className="text-muted small mb-2">Or continue with</p>
            <div className="d-flex gap-2 justify-content-center mb-3">
              <button type="button" className="btn btn-outline-secondary rounded-circle" style={{ width: '40px', height: '40px' }}>
                <i className="bi bi-google"></i>
              </button>
              <button type="button" className="btn btn-outline-secondary rounded-circle" style={{ width: '40px', height: '40px' }}>
                <i className="bi bi-microsoft"></i>
              </button>
            </div>
          </div>

          <div className="text-center mt-3">
            <p className="text-muted small">
              Don't have an account?{' '}
              {role === 'admin' ? (
                <Link to="/register-employer" className="text-primary text-decoration-none fw-bold">Register as Employer</Link>
              ) : (
                <Link to="/register-employee" className="text-primary text-decoration-none fw-bold">Register as Employee</Link>
              )}
            </p>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;
