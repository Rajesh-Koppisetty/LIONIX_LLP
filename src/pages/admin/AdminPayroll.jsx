import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const AdminPayroll = () => {
  const [payrollData, setPayrollData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    fetchPayroll();
  }, []);

  const fetchPayroll = async () => {
    try {
      const res = await fetch('http://localhost:8080/api/payroll');
      const data = await res.json();
      setPayrollData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const processPayment = async (id) => {
    try {
      const res = await fetch(`http://localhost:8080/api/payroll/${id}/process`, {
        method: 'PUT'
      });
      if (res.ok) {
        fetchPayroll(); // Refresh the list
      }
    } catch (err) {
      console.error(err);
    }
  };

  const processBatch = async () => {
    setIsProcessing(true);
    try {
      const res = await fetch('http://localhost:8080/api/payroll/process-all', {
        method: 'PUT'
      });
      if (res.ok) {
        fetchPayroll(); // Refresh the list
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  // Calculate dynamic totals
  const totalProcessed = payrollData
    .filter(r => r.status === 'Processed')
    .reduce((sum, r) => sum + (r.netAmount || 0), 0);

  const totalPending = payrollData
    .filter(r => r.status === 'Pending')
    .reduce((sum, r) => sum + (r.netAmount || 0), 0);

  const filteredData = payrollData.filter(r => 
    (r.employeeName && r.employeeName.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (r.empId && r.empId.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold m-0">Payroll Management</h3>
          <p className="text-muted m-0">Review and process employee salaries and bonuses.</p>
        </div>
        <button 
          className="custom-btn" 
          onClick={processBatch} 
          disabled={isProcessing || totalPending === 0}
        >
          {isProcessing ? (
            <><span className="spinner-border spinner-border-sm me-2"></span>Processing...</>
          ) : (
            <><i className="bi bi-play-circle me-2"></i> Run Batch Payroll</>
          )}
        </button>
      </div>

      {/* Summary Cards */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="glass-card p-4 h-100 d-flex align-items-center gap-3 border-start border-4 border-primary">
            <div className="bg-primary bg-opacity-10 text-primary p-3 rounded-circle">
              <i className="bi bi-cash-stack fs-3"></i>
            </div>
            <div>
              <p className="text-muted small fw-bold text-uppercase m-0">Total Processed</p>
              <h4 className="fw-bold m-0">${totalProcessed.toLocaleString()}</h4>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="glass-card p-4 h-100 d-flex align-items-center gap-3 border-start border-4 border-warning">
            <div className="bg-warning bg-opacity-10 text-warning p-3 rounded-circle">
              <i className="bi bi-hourglass-split fs-3"></i>
            </div>
            <div>
              <p className="text-muted small fw-bold text-uppercase m-0">Pending Processing</p>
              <h4 className="fw-bold m-0">${totalPending.toLocaleString()}</h4>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="glass-card p-4 h-100 d-flex align-items-center gap-3 border-start border-4 border-danger">
            <div className="bg-danger bg-opacity-10 text-danger p-3 rounded-circle">
              <i className="bi bi-exclamation-triangle fs-3"></i>
            </div>
            <div>
              <p className="text-muted small fw-bold text-uppercase m-0">Anomalies Detected</p>
              <h4 className="fw-bold m-0">0</h4>
            </div>
          </div>
        </div>
      </div>

      {/* Payroll Table */}
      <div className="glass-card p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5 className="fw-bold m-0">Live Database Payroll Records</h5>
          <div className="input-group w-auto">
            <span className="input-group-text bg-transparent border-secondary"><i className="bi bi-search text-muted"></i></span>
            <input 
              type="text" 
              className="form-control border-secondary bg-transparent text-main" 
              placeholder="Search by name or ID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="text-muted">
              <tr>
                <th>Transaction ID</th>
                <th>Employee Name</th>
                <th>Role</th>
                <th>Net Amount</th>
                <th>Pay Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">
                    <div className="spinner-border spinner-border-sm me-2" role="status"></div> Loading live payroll...
                  </td>
                </tr>
              ) : filteredData.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">No records found.</td>
                </tr>
              ) : (
                filteredData.map((record) => (
                  <tr key={record.id}>
                    <td className="fw-bold text-primary">{record.transactionId}</td>
                    <td>
                      <div>
                        <span className="fw-bold d-block">{record.employeeName}</span>
                        <small className="text-muted">{record.empId}</small>
                      </div>
                    </td>
                    <td>{record.role}</td>
                    <td className="fw-bold text-success">${record.netAmount?.toLocaleString()}</td>
                    <td>{record.payDate}</td>
                    <td>
                      <span className={`badge ${record.status === 'Processed' ? 'bg-success' : 'bg-warning'} bg-opacity-10 text-${record.status === 'Processed' ? 'success' : 'warning'} rounded-pill px-3`}>
                        {record.status}
                      </span>
                    </td>
                    <td>
                      {record.status === 'Pending' ? (
                        <button 
                          className="btn btn-sm btn-primary"
                          onClick={() => processPayment(record.id)}
                        >
                          <i className="bi bi-check-circle me-1"></i> Process
                        </button>
                      ) : (
                        <button className="btn btn-sm btn-outline-secondary me-2">
                          <i className="bi bi-file-earmark-pdf"></i> View Payslip
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminPayroll;
