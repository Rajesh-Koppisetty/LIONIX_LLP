import React, { useState, useContext } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { ThemeContext } from '../../context/ThemeContext';
import { motion } from 'framer-motion';
import AIChatbot from '../common/AIChatbot';

const DashboardLayout = ({ role = 'employee' }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleLogout = () => {
    // Mock logout
    navigate('/');
  };

  return (
    <div className="d-flex vh-100 overflow-hidden">
      {/* Sidebar */}
      <motion.div 
        animate={{ width: sidebarOpen ? '250px' : '0px', opacity: sidebarOpen ? 1 : 0 }}
        className="glass-card m-2 d-flex flex-column"
        style={{ overflowY: 'auto' }}
      >
        <div className="p-3 border-bottom border-secondary d-flex align-items-center justify-content-between">
          <h4 className="m-0 text-gradient fw-bold">LIONIX LLP</h4>
        </div>
        <div className="p-3 flex-grow-1">
          <ul className="nav flex-column gap-2">
            <li className="nav-item">
              <Link to={`/${role}-dashboard`} className="nav-link text-main rounded hover-bg">
                <i className="bi bi-speedometer2 me-2"></i> Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link to={`/${role}-dashboard/attendance`} className="nav-link text-main rounded hover-bg">
                <i className="bi bi-calendar-check me-2"></i> Attendance
              </Link>
            </li>
            <li className="nav-item">
              <Link to={`/${role}-dashboard/payroll`} className="nav-link text-main rounded hover-bg">
                <i className="bi bi-cash-coin me-2"></i> Payroll
              </Link>
            </li>
            <li className="nav-item">
              <Link to={`/${role}-dashboard/leaves`} className="nav-link text-main rounded hover-bg">
                <i className="bi bi-calendar2-week me-2"></i> Leaves
              </Link>
            </li>
            {role === 'employee' && (
              <>
                <li className="nav-item">
                  <Link to="/employee-dashboard/meetings" className="nav-link text-main rounded hover-bg">
                    <i className="bi bi-camera-video me-2"></i> Meetings
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/employee-dashboard/medical-billing" className="nav-link text-main rounded hover-bg">
                    <i className="bi bi-heart-pulse me-2"></i> Medical Billing
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/employee-dashboard/directory" className="nav-link text-main rounded hover-bg">
                    <i className="bi bi-person-lines-fill me-2"></i> Directory
                  </Link>
                </li>
              </>
            )}
            {role === 'admin' && (
              <>
                <li className="nav-item">
                  <Link to="/admin-dashboard/employees" className="nav-link text-main rounded hover-bg">
                    <i className="bi bi-people me-2"></i> Employees
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/admin-dashboard/meetings" className="nav-link text-main rounded hover-bg">
                    <i className="bi bi-camera-video me-2"></i> Meetings
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/admin-dashboard/inventory" className="nav-link text-main rounded hover-bg">
                    <i className="bi bi-box-seam me-2"></i> Inventory
                  </Link>
                </li>
              </>
            )}
            <li className="nav-item">
              <Link to={`/${role}-dashboard/tickets`} className="nav-link text-main rounded hover-bg">
                <i className="bi bi-ticket-detailed me-2"></i> Tickets
              </Link>
            </li>
          </ul>
        </div>
        <div className="p-3 border-top border-secondary">
           <button onClick={handleLogout} className="btn btn-danger w-100 d-flex align-items-center justify-content-center">
             <i className="bi bi-box-arrow-right me-2"></i> Logout
           </button>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-grow-1 d-flex flex-column overflow-hidden">
        {/* Top Navbar */}
        <div className="glass-nav p-3 m-2 rounded d-flex align-items-center justify-content-between shadow-sm">
          <div className="d-flex align-items-center">
            <button className="btn btn-link text-main p-0 me-3" onClick={toggleSidebar}>
              <i className="bi bi-list fs-4"></i>
            </button>
            <h5 className="m-0 text-capitalize">{role} Portal</h5>
          </div>
          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-link text-decoration-none" onClick={toggleTheme}>
              {theme === 'light' ? <i className="bi bi-moon-fill fs-5 text-dark"></i> : <i className="bi bi-sun-fill fs-5 text-warning"></i>}
            </button>
            <div className="dropdown">
              <button className="btn btn-light rounded-circle p-0" type="button" data-bs-toggle="dropdown" style={{width: '40px', height:'40px'}}>
                <img src="https://ui-avatars.com/api/?name=User&background=random" alt="User" className="w-100 h-100 rounded-circle" />
              </button>
              <ul className="dropdown-menu dropdown-menu-end shadow">
                <li><a className="dropdown-item" href="#">Profile</a></li>
                <li><a className="dropdown-item" href="#">Settings</a></li>
                <li><hr className="dropdown-divider" /></li>
                <li><button className="dropdown-item text-danger" onClick={handleLogout}>Logout</button></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="flex-grow-1 p-3 overflow-auto">
          <Outlet />
        </div>
      </div>
      <AIChatbot />
      <style jsx="true">{`
        .hover-bg:hover { background-color: var(--glass-border); }
        .text-main { color: var(--text-main); }
      `}</style>
    </div>
  );
};

export default DashboardLayout;
