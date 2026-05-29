import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Layouts
import MainLayout from './components/layout/MainLayout';
import DashboardLayout from './components/layout/DashboardLayout';

// Public Pages
import Home from './pages/public/Home';
import Services from './pages/public/Services';
import ServiceDetail from './pages/public/ServiceDetail';
import About from './pages/public/About';
import Contact from './pages/public/Contact';
import Careers from './pages/public/Careers';
import Blog from './pages/public/Blog';

// Auth Pages
import Login from './pages/auth/Login';
import EmployeeRegister from './pages/auth/EmployeeRegister';
import EmployerRegister from './pages/auth/EmployerRegister';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import Inventory from './pages/admin/Inventory';
import AdminEmployees from './pages/admin/AdminEmployees';
import AdminAttendance from './pages/admin/AdminAttendance';
import AdminPayroll from './pages/admin/AdminPayroll';
import AdminLeaves from './pages/admin/AdminLeaves';
import AdminMeetings from './pages/admin/AdminMeetings';
import AdminApplications from './pages/admin/AdminApplications';
import AdminTickets from './pages/admin/AdminTickets';

// Employee Pages
import EmployeeDashboard from './pages/employee/EmployeeDashboard';
import Attendance from './pages/employee/Attendance';
import Payroll from './pages/employee/Payroll';
import Tickets from './pages/employee/Tickets';
import MedicalBilling from './pages/employee/MedicalBilling';
import EmployeeDirectory from './pages/employee/EmployeeDirectory';
import EmployeeLeaves from './pages/employee/EmployeeLeaves';
import EmployeeMeetings from './pages/employee/EmployeeMeetings';

function App() {
  return (
    <Routes>
      {/* Public Routes with MainLayout */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        {/* Placeholders for other public pages */}
        <Route path="/services" element={<Services />} />
        <Route path="/services/:id" element={<ServiceDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/blog" element={<Blog />} />
      </Route>

      {/* Auth Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register-employee" element={<EmployeeRegister />} />
      <Route path="/register-employer" element={<EmployerRegister />} />

      {/* Employee Dashboard Routes */}
      <Route path="/employee-dashboard" element={<DashboardLayout role="employee" />}>
        <Route index element={<EmployeeDashboard />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="payroll" element={<Payroll />} />
        <Route path="medical-billing" element={<MedicalBilling />} />
        <Route path="tickets" element={<Tickets />} />
        <Route path="directory" element={<EmployeeDirectory />} />
        <Route path="leaves" element={<EmployeeLeaves />} />
        <Route path="meetings" element={<EmployeeMeetings />} />
      </Route>

      {/* Admin Dashboard Routes */}
      <Route path="/admin-dashboard" element={<DashboardLayout role="admin" />}>
        <Route index element={<AdminDashboard />} />
        <Route path="employees" element={<AdminEmployees />} />
        <Route path="attendance" element={<AdminAttendance />} />
        <Route path="payroll" element={<AdminPayroll />} />
        <Route path="tickets" element={<AdminTickets />} />
        <Route path="meetings" element={<AdminMeetings />} />
        <Route path="inventory" element={<Inventory />} />
        <Route path="leaves" element={<AdminLeaves />} />
        <Route path="applications" element={<AdminApplications />} />
      </Route>
    </Routes>
  );
}

export default App;
