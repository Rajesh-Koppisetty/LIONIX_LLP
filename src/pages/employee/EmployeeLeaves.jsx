import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const EmployeeLeaves = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [formData, setFormData] = useState({
    leaveType: '',
    startDate: '',
    endDate: '',
    reason: ''
  });

  // Mock employee data for now. In a real app, this comes from auth context.
  const employeeData = {
    empId: 'EMP001',
    employeeName: 'John Doe'
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/leaves/employee/${employeeData.empId}`);
      setLeaves(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching leaves:', err);
      setError('Failed to load leave requests');
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        empId: employeeData.empId,
        employeeName: employeeData.employeeName,
        ...formData
      };
      
      const response = await axios.post(`${API_BASE_URL}/leaves`, payload);
      setLeaves([response.data, ...leaves]);
      setFormData({ leaveType: '', startDate: '', endDate: '', reason: '' });
      alert('Leave request submitted successfully');
    } catch (err) {
      console.error('Error submitting leave:', err);
      alert('Failed to submit leave request');
    }
  };

  return (
    <div className="container-fluid py-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-gradient fw-bold mb-4">Leave Requests</h2>

        <div className="row g-4">
          <div className="col-12 col-lg-4">
            <div className="glass-card p-4">
              <h5 className="mb-4 text-main">Apply for Leave</h5>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label text-main">Leave Type</label>
                  <select 
                    className="form-select bg-dark text-light border-secondary" 
                    name="leaveType" 
                    value={formData.leaveType} 
                    onChange={handleInputChange} 
                    required
                  >
                    <option value="">Select Type</option>
                    <option value="Sick Leave">Sick Leave</option>
                    <option value="Vacation">Vacation</option>
                    <option value="Personal">Personal</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label text-main">Start Date</label>
                  <input 
                    type="date" 
                    className="form-control bg-dark text-light border-secondary" 
                    name="startDate" 
                    value={formData.startDate} 
                    onChange={handleInputChange} 
                    required 
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label text-main">End Date</label>
                  <input 
                    type="date" 
                    className="form-control bg-dark text-light border-secondary" 
                    name="endDate" 
                    value={formData.endDate} 
                    onChange={handleInputChange} 
                    required 
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label text-main">Reason</label>
                  <textarea 
                    className="form-control bg-dark text-light border-secondary" 
                    rows="3" 
                    name="reason" 
                    value={formData.reason} 
                    onChange={handleInputChange} 
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100 fw-bold">Submit Request</button>
              </form>
            </div>
          </div>

          <div className="col-12 col-lg-8">
            <div className="glass-card p-4 h-100">
              <h5 className="mb-4 text-main">My Leave History</h5>
              
              {loading ? (
                <div className="text-center p-5"><div className="spinner-border text-primary" role="status"></div></div>
              ) : error ? (
                <div className="alert alert-danger">{error}</div>
              ) : leaves.length === 0 ? (
                <div className="text-center p-5 text-muted">No leave requests found.</div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover table-dark align-middle">
                    <thead>
                      <tr>
                        <th>Type</th>
                        <th>From</th>
                        <th>To</th>
                        <th>Reason</th>
                        <th>Status</th>
                        <th>Applied On</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leaves.map((leave) => (
                        <tr key={leave.id}>
                          <td>{leave.leaveType}</td>
                          <td>{leave.startDate}</td>
                          <td>{leave.endDate}</td>
                          <td className="text-truncate" style={{maxWidth: '150px'}} title={leave.reason}>{leave.reason}</td>
                          <td>
                            <span className={`badge ${
                              leave.status === 'Approved' ? 'bg-success' : 
                              leave.status === 'Rejected' ? 'bg-danger' : 'bg-warning text-dark'
                            }`}>
                              {leave.status}
                            </span>
                          </td>
                          <td>{new Date(leave.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default EmployeeLeaves;
