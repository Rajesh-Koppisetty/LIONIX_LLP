import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Payroll = () => {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Get real user from localStorage
  const userStr = localStorage.getItem('user');
  const userData = userStr ? JSON.parse(userStr) : null;
  
  const currentUser = {
    empId: userData?.userId ? `EMP-${userData.userId}` : 'EMP-001'
  };

  useEffect(() => {
    fetchMyPayroll();
  }, []);

  const fetchMyPayroll = async () => {
    try {
      const res = await fetch(`http://localhost:8080/api/payroll/employee/${currentUser.empId}`);
      const data = await res.json();
      setRecords(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  // Get the most recent record for the top overview card
  const latestRecord = records.length > 0 ? records[0] : null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container-fluid"
    >
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold m-0">My Personal <span className="text-gradient">Payroll</span></h3>
        <button className="custom-btn" disabled={!latestRecord || latestRecord.status === 'Pending'}>
          <i className="bi bi-download me-2"></i> Download Latest Payslip
        </button>
      </div>

      <div className="row g-4 mb-4">
        {/* Salary Overview Card */}
        <div className="col-lg-8">
          <div className="glass-card p-4 h-100 bg-gradient-primary text-white position-relative overflow-hidden">
            <div className="position-relative z-1">
              {latestRecord ? (
                <>
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="text-white-50 mb-0">Current Month Salary ({latestRecord.payDate})</h5>
                    <span className={`badge ${latestRecord.status === 'Processed' ? 'bg-success' : 'bg-warning'} px-3 py-2 rounded-pill`}>
                      {latestRecord.status}
                    </span>
                  </div>
                  <div className="d-flex align-items-end gap-3 mb-4">
                    <h1 className="display-4 fw-bold m-0">${latestRecord.netAmount?.toLocaleString()}</h1>
                    <span className="badge bg-success bg-opacity-25 text-white rounded-pill mb-2 px-3 py-2">
                      <i className="bi bi-arrow-up-circle me-1"></i> Salary Credited
                    </span>
                  </div>
                  <div className="row g-3">
                    <div className="col-md-4">
                      <p className="text-white-50 mb-1 small">Basic Pay</p>
                      <h5 className="fw-bold">${latestRecord.basicPay?.toLocaleString()}</h5>
                    </div>
                    <div className="col-md-4">
                      <p className="text-white-50 mb-1 small">Allowances</p>
                      <h5 className="fw-bold">${latestRecord.allowances?.toLocaleString()}</h5>
                    </div>
                    <div className="col-md-4">
                      <p className="text-white-50 mb-1 small">Deductions (Tax)</p>
                      <h5 className="fw-bold text-danger">-${latestRecord.deductions?.toLocaleString()}</h5>
                    </div>
                  </div>
                </>
              ) : (
                <div className="d-flex flex-column align-items-center justify-content-center h-100 text-white-50 py-5">
                  <i className="bi bi-cash-stack display-4 mb-3"></i>
                  <h5>No salary records generated yet.</h5>
                  <p className="small">Your payroll history will appear here once processed by HR.</p>
                </div>
              )}
            </div>
            {/* Background Decoration */}
            <i className="bi bi-wallet2 position-absolute" style={{ fontSize: '15rem', right: '-20px', bottom: '-40px', opacity: 0.1, transform: 'rotate(-15deg)' }}></i>
          </div>
        </div>

        {/* Bank Details Card */}
        <div className="col-lg-4">
          <div className="glass-card p-4 h-100 d-flex flex-column justify-content-center">
            <h5 className="mb-4 fw-bold">Primary Account</h5>
            <div className="p-3 border rounded border-secondary mb-3">
              <div className="d-flex align-items-center mb-2">
                <i className="bi bi-bank fs-4 text-primary me-3"></i>
                <div>
                  <h6 className="m-0 fw-bold">Chase Bank</h6>
                  <p className="text-muted small m-0">Checking Account</p>
                </div>
              </div>
              <p className="font-monospace fs-5 m-0 mt-3 letter-spacing-1">**** **** **** 4289</p>
            </div>
            <button className="btn btn-outline-secondary w-100">Manage Accounts</button>
          </div>
        </div>
      </div>

      {/* Payslip History */}
      <div className="glass-card p-4">
        <h5 className="mb-4 fw-bold">My Salary History</h5>
        <div className="table-responsive">
          <table className="table table-hover table-borderless align-middle">
            <thead className="border-bottom border-secondary">
              <tr>
                <th className="text-muted">Transaction ID</th>
                <th className="text-muted">Pay Date</th>
                <th className="text-muted">Net Salary</th>
                <th className="text-muted">Status</th>
                <th className="text-muted">Action</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-muted">Loading your payroll history...</td>
                </tr>
              ) : records.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-muted">No records found.</td>
                </tr>
              ) : (
                records.map((slip) => (
                  <tr key={slip.id}>
                    <td className="fw-bold text-primary">{slip.transactionId}</td>
                    <td className="fw-medium">{slip.payDate}</td>
                    <td className="fw-bold text-success">${slip.netAmount?.toLocaleString()}</td>
                    <td>
                      <span className={`badge ${slip.status === 'Processed' ? 'bg-success' : 'bg-warning'} bg-opacity-10 text-${slip.status === 'Processed' ? 'success' : 'warning'} rounded-pill px-3`}>
                        {slip.status}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-link text-primary" disabled={slip.status === 'Pending'}>
                        <i className="bi bi-download"></i> PDF
                      </button>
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

export default Payroll;
