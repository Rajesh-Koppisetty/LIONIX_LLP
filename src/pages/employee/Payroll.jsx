import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Payroll = () => {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Modals state
  const [showPayslipModal, setShowPayslipModal] = useState(false);
  const [selectedPayslip, setSelectedPayslip] = useState(null);

  // Get real user from localStorage
  const userStr = localStorage.getItem('user');
  const userData = userStr ? JSON.parse(userStr) : null;
  
  const currentUser = {
    empId: userData?.employeeId || (userData?.userId ? `EMP-${userData.userId}` : 'EMP-001'),
    firstName: userData?.firstName || 'Employee',
    lastName: userData?.lastName || ''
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
      console.error("Failed to fetch personal payroll:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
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
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <h3 className="fw-bold m-0">My Personal <span className="text-gradient">Payroll</span></h3>
        <button 
          className="custom-btn" 
          disabled={!latestRecord || latestRecord.status === 'Pending'}
          onClick={() => {
            setSelectedPayslip(latestRecord);
            setShowPayslipModal(true);
          }}
        >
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
                    <h1 className="display-4 fw-bold m-0">${latestRecord.netAmount?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h1>
                    <span className="badge bg-success bg-opacity-25 text-white rounded-pill mb-2 px-3 py-2">
                      <i className="bi bi-arrow-up-circle me-1"></i> Salary Credited
                    </span>
                  </div>
                  <div className="row g-3">
                    <div className="col-md-4">
                      <p className="text-white-50 mb-1 small">Basic Pay</p>
                      <h5 className="fw-bold">${latestRecord.basicPay?.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h5>
                    </div>
                    <div className="col-md-4">
                      <p className="text-white-50 mb-1 small">Allowances</p>
                      <h5 className="fw-bold">${latestRecord.allowances?.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h5>
                    </div>
                    <div className="col-md-4">
                      <p className="text-white-50 mb-1 small">Deductions (Tax)</p>
                      <h5 className="fw-bold text-danger-light" style={{ color: '#FCA5A5' }}>-${latestRecord.deductions?.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h5>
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
            <i className="bi bi-wallet2 position-absolute" style={{ fontSize: '15rem', right: '-20px', bottom: '-40px', opacity: 0.1, transform: 'rotate(-15deg)', pointerEvents: 'none' }}></i>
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
                    <td className="fw-bold text-success">${slip.netAmount?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    <td>
                      <span className={`badge ${slip.status === 'Processed' ? 'bg-success' : 'bg-warning'} bg-opacity-10 text-${slip.status === 'Processed' ? 'success' : 'warning'} rounded-pill px-3`}>
                        {slip.status}
                      </span>
                    </td>
                    <td>
                      <button 
                        className="btn btn-sm btn-link text-primary d-flex align-items-center gap-1" 
                        onClick={() => {
                          setSelectedPayslip(slip);
                          setShowPayslipModal(true);
                        }}
                      >
                        <i className="bi bi-file-earmark-text"></i> View Statement
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* DYNAMIC / PRINTABLE PAYSLIP STATEMENT MODAL */}
      <AnimatePresence>
        {showPayslipModal && selectedPayslip && (
          <div 
            className="modal d-block print-section" 
            style={{ background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(8px)', zIndex: 1050 }}
            tabIndex="-1"
          >
            <div className="modal-dialog modal-dialog-centered modal-lg">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="modal-content glass-card p-2 border border-secondary"
                style={{ background: 'var(--bg-card)' }}
              >
                <div className="modal-header border-bottom border-secondary d-flex justify-content-between p-3 no-print">
                  <h5 className="modal-title fw-bold text-gradient">Payslip Statement</h5>
                  <button type="button" className="btn-close btn-close-white" onClick={() => setShowPayslipModal(false)}></button>
                </div>
                <div className="modal-body p-4" id="printable-payslip">
                  {/* Company Branding */}
                  <div className="d-flex justify-content-between align-items-start border-bottom border-secondary pb-4 mb-4">
                    <div>
                      <h3 className="fw-bold text-gradient m-0">LIONIX LLP</h3>
                      <p className="text-muted small m-0">Global Consulting & Development</p>
                      <p className="text-muted-50 small m-0" style={{ fontSize: '0.75rem' }}>100 Corporate Drive, Tech District, USA</p>
                    </div>
                    <div className="text-end">
                      <h4 className="fw-bold m-0 text-uppercase tracking-wider">Salary Payslip</h4>
                      <p className="fw-bold text-primary m-0 mb-1">{selectedPayslip.transactionId}</p>
                      <span className={`badge ${selectedPayslip.status === 'Processed' ? 'bg-success' : 'bg-warning'} bg-opacity-10 text-${selectedPayslip.status === 'Processed' ? 'success' : 'warning'} px-3 rounded-pill`}>
                        {selectedPayslip.status}
                      </span>
                    </div>
                  </div>

                  {/* Metadata fields */}
                  <div className="row g-4 mb-4 p-3 border rounded border-secondary bg-black bg-opacity-10">
                    <div className="col-sm-6">
                      <p className="text-muted small m-0">EMPLOYEE DETAILS</p>
                      <h5 className="fw-bold mb-1 mt-1 text-white">{selectedPayslip.employeeName}</h5>
                      <p className="text-muted small m-0">ID: <span className="text-white fw-bold">{selectedPayslip.empId}</span></p>
                      <p className="text-muted small m-0">Designation: <span className="text-white">{selectedPayslip.role}</span></p>
                    </div>
                    <div className="col-sm-6">
                      <p className="text-muted small m-0">PAYMENT DETAILS</p>
                      <p className="text-muted small m-0 mt-1">Pay Period: <span className="text-white fw-bold">{selectedPayslip.payDate}</span></p>
                      <p className="text-muted small m-0">Primary Bank Account: <span className="text-white font-monospace">**** **** **** 4289</span></p>
                      <p className="text-muted small m-0">Transaction Ref: <span className="text-white text-uppercase font-monospace">{selectedPayslip.transactionId.replace('PAY-', 'TXN-')}</span></p>
                    </div>
                  </div>

                  {/* Financial Breakdown Columns */}
                  <div className="row g-4 mb-4">
                    {/* Earnings */}
                    <div className="col-md-6 border-end border-secondary">
                      <h6 className="fw-bold text-success border-bottom border-secondary pb-2 mb-3">EARNINGS</h6>
                      <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted">Basic Salary</span>
                        <span className="fw-semibold">${selectedPayslip.basicPay?.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-3">
                        <span className="text-muted">Allowances</span>
                        <span className="fw-semibold">${selectedPayslip.allowances?.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                      </div>
                      <hr className="border-secondary border-opacity-50" />
                      <div className="d-flex justify-content-between fw-bold text-white fs-6">
                        <span>Total Earnings</span>
                        <span>${((selectedPayslip.basicPay || 0) + (selectedPayslip.allowances || 0)).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                      </div>
                    </div>

                    {/* Deductions */}
                    <div className="col-md-6">
                      <h6 className="fw-bold text-danger border-bottom border-secondary pb-2 mb-3">DEDUCTIONS</h6>
                      <div className="d-flex justify-content-between mb-3">
                        <span className="text-muted">Tax & Statutory Deductions</span>
                        <span className="fw-semibold text-danger">-${selectedPayslip.deductions?.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                      </div>
                      <hr className="border-secondary border-opacity-50" style={{ marginTop: '35px' }} />
                      <div className="d-flex justify-content-between fw-bold text-white fs-6">
                        <span>Total Deductions</span>
                        <span className="text-danger">-${(selectedPayslip.deductions || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                      </div>
                    </div>
                  </div>

                  {/* Final Net Summary Bar */}
                  <div className="p-4 border rounded border-secondary bg-gradient-primary text-white d-flex justify-content-between align-items-center mb-3">
                    <div>
                      <h5 className="fw-bold m-0 text-white">Net Pay Distributed</h5>
                      <small className="text-white-50">Directly deposited into banking checking account</small>
                    </div>
                    <div className="text-end">
                      <h2 className="fw-bold m-0 text-white">${selectedPayslip.netAmount?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h2>
                    </div>
                  </div>
                  
                  <div className="border-top border-secondary pt-3 text-center text-muted small mt-4">
                    <p className="m-0">This is a system-generated salary slip and does not require a physical signature.</p>
                  </div>
                </div>
                <div className="modal-footer border-top border-secondary p-3 no-print">
                  <button type="button" className="btn btn-outline-secondary" onClick={() => setShowPayslipModal(false)}>Close</button>
                  <button type="button" className="custom-btn" onClick={handlePrint}><i className="bi bi-printer me-2"></i> Print Statement</button>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Styled Printable section using dynamic head styles */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-section, .print-section * {
            visibility: visible;
          }
          .print-section {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background: #FFFFFF !important;
            color: #000000 !important;
          }
          .no-print {
            display: none !important;
          }
          .glass-card {
            background: #FFFFFF !important;
            border: none !important;
            box-shadow: none !important;
            color: #000000 !important;
            backdrop-filter: none !important;
          }
          .text-gradient {
            background: none !important;
            -webkit-text-fill-color: #000000 !important;
            color: #000000 !important;
          }
          .bg-gradient-primary {
            background: #F1F5F9 !important;
            color: #000000 !important;
            border: 1px solid #CBD5E1 !important;
          }
          .text-white, .text-muted, .text-success, .text-danger, .text-primary {
            color: #000000 !important;
          }
          .border-secondary {
            border-color: #E2E8F0 !important;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default Payroll;
