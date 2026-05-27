import React from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Link } from 'react-router-dom';

const data = [
  { name: 'Jan', revenue: 4000, users: 2400 },
  { name: 'Feb', revenue: 3000, users: 1398 },
  { name: 'Mar', revenue: 2000, users: 9800 },
  { name: 'Apr', revenue: 2780, users: 3908 },
  { name: 'May', revenue: 1890, users: 4800 },
  { name: 'Jun', revenue: 2390, users: 3800 },
  { name: 'Jul', revenue: 3490, users: 4300 },
];

const AdminDashboard = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container-fluid"
    >
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h3 className="fw-bold m-0">Admin <span className="text-gradient">Overview</span></h3>
          <p className="text-muted m-0">LIONIX LLP metrics and recent activities.</p>
        </div>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary"><i className="bi bi-download me-2"></i>Export Report</button>
          <button className="custom-btn"><i className="bi bi-plus-lg me-2"></i>New Employee</button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="row g-4 mb-4">
        {[
          { title: 'Total Revenue', value: '$124,500', icon: 'bi-currency-dollar', color: 'success', trend: '+14%' },
          { title: 'Active Employees', value: '1,204', icon: 'bi-people', color: 'primary', trend: '+2%' },
          { title: 'Open Tickets', value: '34', icon: 'bi-ticket-detailed', color: 'warning', trend: '-5%' },
          { title: 'System Status', value: '99.9%', icon: 'bi-hdd-network', color: 'info', trend: 'Online' },
        ].map((stat, i) => (
          <div key={i} className="col-md-3">
            <div className="glass-card p-4 position-relative overflow-hidden h-100">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <p className="text-muted m-0 small fw-bold text-uppercase">{stat.title}</p>
                  <h4 className="fw-bold m-0 mt-1">{stat.value}</h4>
                </div>
                <div className={`bg-${stat.color} bg-opacity-10 text-${stat.color} p-2 rounded`}>
                  <i className={`bi ${stat.icon} fs-4`}></i>
                </div>
              </div>
              <div className="d-flex align-items-center gap-1">
                <i className={`bi ${stat.trend.includes('-') ? 'bi-arrow-down-right text-danger' : stat.trend === 'Online' ? 'bi-check-circle text-success' : 'bi-arrow-up-right text-success'}`}></i>
                <span className={`small ${stat.trend.includes('-') ? 'text-danger' : 'text-success'}`}>{stat.trend}</span>
                <span className="text-muted small ms-1">vs last month</span>
              </div>
              {/* Background Decoration */}
              <i className={`bi ${stat.icon} position-absolute text-${stat.color}`} style={{ fontSize: '6rem', right: '-10px', bottom: '-20px', opacity: 0.05 }}></i>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        {/* Main Chart */}
        <div className="col-lg-8">
          <div className="glass-card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold m-0">Revenue & User Growth</h5>
              <select className="form-select form-select-sm w-auto bg-transparent border-secondary">
                <option>This Year</option>
                <option>Last 6 Months</option>
              </select>
            </div>
            <div style={{ height: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                  <XAxis dataKey="name" stroke="var(--text-muted)" />
                  <YAxis yAxisId="left" orientation="left" stroke="var(--text-muted)" />
                  <YAxis yAxisId="right" orientation="right" stroke="var(--text-muted)" />
                  <Tooltip contentStyle={{backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-main)'}} cursor={{fill: 'var(--border-color)', opacity: 0.4}} />
                  <Bar yAxisId="left" dataKey="revenue" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                  <Bar yAxisId="right" dataKey="users" fill="var(--secondary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="col-lg-4">
          <div className="glass-card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold m-0">System Alerts</h5>
              <Link to="/admin-dashboard/tickets" className="text-primary small text-decoration-none">View All</Link>
            </div>
            
            <div className="d-flex flex-column gap-3">
              {[
                { title: 'New Employee Onboarded', time: '10 mins ago', type: 'success', icon: 'bi-person-plus' },
                { title: 'Server CPU Usage High', time: '1 hour ago', type: 'danger', icon: 'bi-cpu' },
                { title: 'Payroll Processed', time: '2 hours ago', type: 'primary', icon: 'bi-cash-coin' },
                { title: 'Inventory Low: Laptops', time: '5 hours ago', type: 'warning', icon: 'bi-box-seam' },
              ].map((alert, i) => (
                <div key={i} className="d-flex gap-3 align-items-start">
                  <div className={`bg-${alert.type} bg-opacity-10 text-${alert.type} p-2 rounded-circle mt-1`}>
                    <i className={`bi ${alert.icon}`}></i>
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">{alert.title}</h6>
                    <p className="text-muted small m-0">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminDashboard;
