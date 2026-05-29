import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminPayroll = () => {
  const [payrollData, setPayrollData] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);

  // Modals state
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showPayslipModal, setShowPayslipModal] = useState(false);
  const [selectedPayslip, setSelectedPayslip] = useState(null);

  // New Payroll Form State
  const [newRecord, setNewRecord] = useState({
    empId: '',
    employeeName: '',
    role: '',
    basicPay: '',
    allowances: '',
    deductions: '',
    payDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  });

  useEffect(() => {
    fetchPayroll();
    fetchEmployees();
  }, []);

  const fetchPayroll = async () => {
    try {
      const res = await fetch('http://localhost:8080/api/payroll');
      const data = await res.json();
      setPayrollData(data);
    } catch (err) {
      console.error("Failed to fetch payroll records:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await fetch('http://localhost:8080/api/employees');
      const data = await res.json();
      setEmployees(data);
    } catch (err) {
      console.error("Failed to fetch employees:", err);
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
      console.error("Failed to process payment:", err);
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
      console.error("Failed to process batch payroll:", err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleEmployeeSelect = (e) => {
    const selectedId = e.target.value;
    if (!selectedId) {
      setNewRecord(prev => ({ ...prev, empId: '', employeeName: '', role: '' }));
      return;
    }
    const emp = employees.find(emp => emp.id.toString() === selectedId);
    if (emp) {
      const formattedEmpId = emp.employeeId || `EMP-${emp.id}`;
      setNewRecord(prev => ({
        ...prev,
        empId: formattedEmpId,
        employeeName: `${emp.firstName} ${emp.lastName}`,
        role: emp.role || 'Software Engineer'
      }));
    }
  };

  const handleCreatePayrollSubmit = async (e) => {
    e.preventDefault();
    const basic = parseFloat(newRecord.basicPay) || 0;
    const allow = parseFloat(newRecord.allowances) || 0;
    const deduct = parseFloat(newRecord.deductions) || 0;
    const net = basic + allow - deduct;

    const payload = {
      transactionId: `PAY-${Math.floor(1000 + Math.random() * 9000)}`,
      empId: newRecord.empId,
      employeeName: newRecord.employeeName,
      role: newRecord.role,
      basicPay: basic,
      allowances: allow,
      deductions: deduct,
      netAmount: net,
      payDate: newRecord.payDate,
      status: 'Pending'
    };

    try {
      const res = await fetch('http://localhost:8080/api/payroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        setShowCreateModal(false);
        // Reset form
        setNewRecord({
          empId: '',
          employeeName: '',
          role: '',
          basicPay: '',
          allowances: '',
          deductions: '',
          payDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
        });
        fetchPayroll(); // Refresh list
      }
    } catch (err) {
      console.error("Failed to create payroll record:", err);
    }
  };

  const handlePrint = () => {
    window.print();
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

  // Live calculations for form
  const formBasic = parseFloat(newRecord.basicPay) || 0;
  const formAllow = parseFloat(newRecord.allowances) || 0;
  const formDeduct = parseFloat(newRecord.deductions) || 0;
  const formNet = formBasic + formAllow - formDeduct;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h3 className="fw-bold m-0">Payroll Management</h3>
          <p className="text-muted m-0">Review, generate, and process employee salaries.</p>
        </div>
        <div className="d-flex gap-2">
          <button 
            className="custom-btn-outline d-flex align-items-center"
            onClick={() => setShowCreateModal(true)}
          >
            <i className="bi bi-plus-circle me-2"></i> Generate Payroll
          </button>
          <button 
            className="custom-btn d-flex align-items-center" 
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
              <h4 className="fw-bold m-0">${totalProcessed.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h4>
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
              <h4 className="fw-bold m-0">${totalPending.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h4>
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
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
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
                    <td className="fw-bold text-success">${record.netAmount?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    <td>{record.payDate}</td>
                    <td>
                      <span className={`badge ${record.status === 'Processed' ? 'bg-success' : 'bg-warning'} bg-opacity-10 text-${record.status === 'Processed' ? 'success' : 'warning'} rounded-pill px-3`}>
                        {record.status}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        {record.status === 'Pending' ? (
                          <button 
                            className="btn btn-sm btn-primary"
                            onClick={() => processPayment(record.id)}
                          >
                            <i className="bi bi-check-circle me-1"></i> Process
                          </button>
                        ) : null}
                        <button 
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() => {
                            setSelectedPayslip(record);
                            setShowPayslipModal(true);
                          }}
                        >
                          <i className="bi bi-file-earmark-text me-1"></i> Details
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE PAYROLL MODAL */}
      <AnimatePresence>
        {showCreateModal && (
          <div 
            className="modal d-block" 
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
                <div className="modal-header border-bottom border-secondary d-flex justify-content-between p-3">
                  <h5 className="modal-title fw-bold text-gradient">Generate Employee Payroll</h5>
                  <button type="button" className="btn-close btn-close-white" onClick={() => setShowCreateModal(false)}></button>
                </div>
                <form onSubmit={handleCreatePayrollSubmit}>
                  <div className="modal-body p-4">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label text-muted small fw-bold">Select Employee</label>
                        <select 
                          className="form-select border-secondary" 
                          onChange={handleEmployeeSelect} 
                          required
                        >
                          <option value="">-- Choose Employee --</option>
                          {employees.map(emp => (
                            <option key={emp.id} value={emp.id}>
                              {emp.firstName} {emp.lastName} ({emp.employeeId || `EMP-${emp.id}`})
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-md-6">
                        <label className="form-label text-muted small fw-bold">Employee ID</label>
                        <input 
                          type="text" 
                          className="form-control border-secondary" 
                          value={newRecord.empId} 
                          readOnly 
                          placeholder="Select an employee first"
                          required 
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label text-muted small fw-bold">Employee Name</label>
                        <input 
                          type="text" 
                          className="form-control border-secondary" 
                          value={newRecord.employeeName} 
                          readOnly 
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label text-muted small fw-bold">Role / Designation</label>
                        <input 
                          type="text" 
                          className="form-control border-secondary" 
                          value={newRecord.role} 
                          readOnly 
                        />
                      </div>

                      <hr className="border-secondary my-3" />

                      <div className="col-md-4">
                        <label className="form-label text-muted small fw-bold">Basic Salary ($)</label>
                        <input 
                          type="number" 
                          step="0.01" 
                          className="form-control border-secondary text-success fw-bold" 
                          placeholder="e.g. 5000"
                          value={newRecord.basicPay}
                          onChange={(e) => setNewRecord(prev => ({ ...prev, basicPay: e.target.value }))}
                          required 
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label text-muted small fw-bold">Allowances ($)</label>
                        <input 
                          type="number" 
                          step="0.01" 
                          className="form-control border-secondary text-info fw-bold" 
                          placeholder="e.g. 500"
                          value={newRecord.allowances}
                          onChange={(e) => setNewRecord(prev => ({ ...prev, allowances: e.target.value }))}
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label text-muted small fw-bold">Deductions (Tax/Other) ($)</label>
                        <input 
                          type="number" 
                          step="0.01" 
                          className="form-control border-secondary text-danger fw-bold" 
                          placeholder="e.g. 200"
                          value={newRecord.deductions}
                          onChange={(e) => setNewRecord(prev => ({ ...prev, deductions: e.target.value }))}
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label text-muted small fw-bold">Pay Date / Period</label>
                        <input 
                          type="text" 
                          className="form-control border-secondary" 
                          value={newRecord.payDate}
                          onChange={(e) => setNewRecord(prev => ({ ...prev, payDate: e.target.value }))}
                          required 
                        />
                      </div>

                      <div className="col-md-6 d-flex align-items-end">
                        <div className="p-3 border rounded border-secondary w-100 bg-black bg-opacity-20 d-flex justify-content-between align-items-center">
                          <span className="fw-bold text-muted">Computed Net Amount:</span>
                          <span className="fs-5 fw-bold text-success">${formNet.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="modal-footer border-top border-secondary p-3">
                    <button type="button" className="btn btn-outline-secondary" onClick={() => setShowCreateModal(false)}>Cancel</button>
                    <button type="submit" className="custom-btn"><i className="bi bi-file-plus me-2"></i> Save & Generate</button>
                  </div>
                </form>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* DETAIL / PRINT PAYSLIP MODAL */}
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
                  <button type="button" className="custom-btn" onClick={handlePrint}><i className="bi bi-printer me-2"></i> Print payslip</button>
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

export default AdminPayroll;
