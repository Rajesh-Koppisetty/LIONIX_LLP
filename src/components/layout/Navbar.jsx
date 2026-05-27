import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../../context/ThemeContext';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="navbar navbar-expand-lg glass-nav sticky-top"
    >
      <div className="container">
        <Link className="navbar-brand fw-bold text-gradient fs-3" to="/">LIONIX LLP</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/services">Services</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">About Us</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/careers">Careers</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/blog">Blog</Link>
            </li>
            {/* <li className="nav-item ms-lg-3">
              <button className="btn btn-link text-decoration-none" onClick={toggleTheme}>
                {theme === 'light' ? <i className="bi bi-moon-fill fs-5 text-dark"></i> : <i className="bi bi-sun-fill fs-5 text-warning"></i>}
              </button>
            </li> */}
            <li className="nav-item dropdown ms-lg-2 mt-2 mt-lg-0">
              <button 
                className="btn custom-btn dropdown-toggle d-flex align-items-center gap-2" 
                id="portalDropdown" 
                data-bs-toggle="dropdown" 
                aria-expanded="false"
              >
                <i className="bi bi-box-arrow-in-right"></i> Sign In
              </button>
              <ul 
                className="dropdown-menu dropdown-menu-end glass-card p-3 border-0 shadow-lg" 
                style={{ minWidth: '320px', transform: 'translateY(10px)' }}
                aria-labelledby="portalDropdown"
              >
                {/* Employee Card */}
                <li>
                  <Link 
                    to="/login?role=employee" 
                    className="dropdown-item rounded-3 p-3 mb-2 d-flex align-items-start gap-3 hover-bg-glass"
                  >
                    <div className="bg-primary bg-opacity-10 text-primary p-2 rounded-3">
                      <i className="bi bi-person-workspace fs-4"></i>
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">Employee Workspace</h6>
                      <small className="text-muted text-wrap d-block" style={{ fontSize: '0.75rem', whiteSpace: 'normal' }}>
                        Log attendance, view payroll, and submit support tickets.
                      </small>
                    </div>
                  </Link>
                </li>
                
                <hr className="dropdown-divider border-secondary border-opacity-25 my-2" />
                
                {/* Employer Card */}
                <li>
                  <Link 
                    to="/login?role=admin" 
                    className="dropdown-item rounded-3 p-3 d-flex align-items-start gap-3 hover-bg-glass"
                  >
                    <div className="bg-secondary bg-opacity-10 text-secondary p-2 rounded-3">
                      <i className="bi bi-shield-lock fs-4"></i>
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">Employer Portal</h6>
                      <small className="text-muted text-wrap d-block" style={{ fontSize: '0.75rem', whiteSpace: 'normal' }}>
                        Manage staff, run payroll audits, and check inventory.
                      </small>
                    </div>
                  </Link>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
