import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const AdminLeaves = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/leaves`);
      setLeaves(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching leaves:', err);
      setError('Failed to load leave requests');
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await axios.put(`${API_BASE_URL}/leaves/${id}/status`, { status });
      
      // Update local state
      setLeaves(leaves.map(leave => 
        leave.id === id ? { ...leave, status } : leave
      ));
      
      alert(`Leave request ${status.toLowerCase()} successfully`);
    } catch (err) {
      console.error('Error updating status:', err);
      alert('Failed to update status');
    }
  };

  return (
    <div className="container-fluid py-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="text-gradient fw-bold m-0">Employee Leave Requests</h2>
          <button className="btn btn-outline-primary" onClick={fetchLeaves}>
            <i className="bi bi-arrow-clockwise me-2"></i> Refresh
          </button>
        </div>

        <div className="glass-card p-4">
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
                    <th>Emp ID</th>
                    <th>Employee Name</th>
                    <th>Type</th>
                    <th>Duration</th>
                    <th>Reason</th>
                    <th>Applied On</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leaves.map((leave) => (
                    <tr key={leave.id}>
                      <td className="fw-bold">{leave.empId}</td>
                      <td>{leave.employeeName}</td>
                      <td>{leave.leaveType}</td>
                      <td>{leave.startDate} to {leave.endDate}</td>
                      <td className="text-wrap" style={{maxWidth: '200px'}}>{leave.reason}</td>
                      <td>{new Date(leave.createdAt).toLocaleDateString()}</td>
                      <td>
                        <span className={`badge ${
                          leave.status === 'Approved' ? 'bg-success' : 
                          leave.status === 'Rejected' ? 'bg-danger' : 'bg-warning text-dark'
                        }`}>
                          {leave.status}
                        </span>
                      </td>
                      <td>
                        {leave.status === 'Pending' ? (
                          <div className="d-flex gap-2">
                            <button 
                              className="btn btn-sm btn-success" 
                              onClick={() => handleUpdateStatus(leave.id, 'Approved')}
                            >
                              <i className="bi bi-check-lg"></i>
                            </button>
                            <button 
                              className="btn btn-sm btn-danger" 
                              onClick={() => handleUpdateStatus(leave.id, 'Rejected')}
                            >
                              <i className="bi bi-x-lg"></i>
                            </button>
                          </div>
                        ) : (
                          <span className="text-muted small">Processed</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLeaves;
