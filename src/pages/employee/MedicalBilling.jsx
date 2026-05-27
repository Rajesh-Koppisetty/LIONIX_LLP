import React, { useState } from 'react';
import { motion } from 'framer-motion';

const MedicalBilling = () => {
  const [showClaimForm, setShowClaimForm] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container-fluid"
    >
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold m-0">Medical <span className="text-gradient">& Billing</span></h3>
        <button className="custom-btn" onClick={() => setShowClaimForm(!showClaimForm)}>
          <i className="bi bi-file-earmark-medical me-2"></i> {showClaimForm ? 'Cancel Claim' : 'Submit New Claim'}
        </button>
      </div>

      {showClaimForm && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="glass-card p-4 mb-4 border-primary"
        >
          <h5 className="mb-3 fw-bold text-primary">New Medical Claim</h5>
          <form className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Patient Name</label>
              <input type="text" className="form-control bg-transparent" placeholder="Self / Dependent Name" />
            </div>
            <div className="col-md-6">
              <label className="form-label">Treatment Type</label>
              <select className="form-select bg-transparent">
                <option>General Checkup</option>
                <option>Dental</option>
                <option>Vision</option>
                <option>Hospitalization</option>
                <option>Pharmacy / Medication</option>
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label">Bill Amount ($)</label>
              <input type="number" className="form-control bg-transparent" placeholder="0.00" />
            </div>
            <div className="col-md-4">
              <label className="form-label">Date of Service</label>
              <input type="date" className="form-control bg-transparent" />
            </div>
            <div className="col-md-4">
              <label className="form-label">Upload Invoice (PDF/JPG)</label>
              <input type="file" className="form-control bg-transparent" />
            </div>
            <div className="col-12 mt-4 text-end">
              <button type="button" className="btn btn-secondary me-2" onClick={() => setShowClaimForm(false)}>Cancel</button>
              <button type="button" className="custom-btn">Submit Claim</button>
            </div>
          </form>
        </motion.div>
      )}

      <div className="row g-4 mb-4">
        {/* Insurance Coverage Overview */}
        <div className="col-lg-8">
          <div className="glass-card p-4 h-100 bg-gradient-primary text-white position-relative overflow-hidden">
            <div className="position-relative z-1">
              <h5 className="mb-4 text-white-50">Annual Medical Allowance (2026)</h5>
              <div className="d-flex align-items-end gap-3 mb-4">
                <h1 className="display-4 fw-bold m-0">$2,450.00</h1>
                <span className="badge bg-white text-primary rounded-pill mb-2 px-3 py-2">
                  Remaining Balance
                </span>
              </div>
              <div className="row g-3">
                <div className="col-md-4">
                  <p className="text-white-50 mb-1 small">Total Allocated</p>
                  <h5 className="fw-bold">$5,000.00</h5>
                </div>
                <div className="col-md-4">
                  <p className="text-white-50 mb-1 small">Total Claimed</p>
                  <h5 className="fw-bold">$2,550.00</h5>
                </div>
                <div className="col-md-4">
                  <div className="progress mt-3 bg-white bg-opacity-25" style={{ height: '8px' }}>
                    <div className="progress-bar bg-white" style={{ width: '51%' }}></div>
                  </div>
                  <p className="text-white-50 mt-2 small">51% Utilized</p>
                </div>
              </div>
            </div>
            <i className="bi bi-heart-pulse position-absolute" style={{ fontSize: '15rem', right: '-10px', bottom: '-40px', opacity: 0.1, transform: 'rotate(15deg)' }}></i>
          </div>
        </div>

        {/* Insurance Details Card */}
        <div className="col-lg-4">
          <div className="glass-card p-4 h-100 d-flex flex-column justify-content-center">
            <h5 className="mb-4 fw-bold">Insurance Provider</h5>
            <div className="p-3 border rounded border-secondary mb-3">
              <div className="d-flex align-items-center mb-2">
                <i className="bi bi-shield-plus fs-4 text-primary me-3"></i>
                <div>
                  <h6 className="m-0 fw-bold">BlueCross HealthCare</h6>
                  <p className="text-muted small m-0">Premium Corporate Plan</p>
                </div>
              </div>
              <div className="mt-3">
                <p className="small mb-1 text-muted">Policy Number</p>
                <p className="font-monospace fs-6 m-0 letter-spacing-1">POL-9823-7741</p>
              </div>
            </div>
            <button className="btn btn-outline-secondary w-100"><i className="bi bi-download me-2"></i> Download e-Card</button>
          </div>
        </div>
      </div>

      {/* Claims History */}
      <div className="glass-card p-4">
        <h5 className="mb-4 fw-bold">Recent Claims History</h5>
        <div className="table-responsive">
          <table className="table table-hover table-borderless align-middle">
            <thead className="border-bottom border-secondary">
              <tr>
                <th className="text-muted">Claim ID</th>
                <th className="text-muted">Date</th>
                <th className="text-muted">Treatment</th>
                <th className="text-muted">Amount</th>
                <th className="text-muted">Status</th>
                <th className="text-muted">Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: 'CLM-1042', date: 'May 12, 2026', type: 'Dental Fillings', amount: '$450.00', status: 'Approved', color: 'success' },
                { id: 'CLM-0988', date: 'April 28, 2026', type: 'Pharmacy', amount: '$120.00', status: 'Pending', color: 'warning' },
                { id: 'CLM-0812', date: 'March 05, 2026', type: 'General Checkup', amount: '$200.00', status: 'Approved', color: 'success' },
                { id: 'CLM-0750', date: 'January 15, 2026', type: 'Vision (Glasses)', amount: '$350.00', status: 'Rejected', color: 'danger' },
              ].map((claim, i) => (
                <tr key={i}>
                  <td className="font-monospace text-muted">{claim.id}</td>
                  <td>{claim.date}</td>
                  <td className="fw-medium">{claim.type}</td>
                  <td className="fw-bold">{claim.amount}</td>
                  <td>
                    <span className={`badge bg-${claim.color} bg-opacity-10 text-${claim.color} rounded-pill px-3 py-2`}>
                      {claim.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-sm btn-link text-primary"><i className="bi bi-file-earmark-text"></i> Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default MedicalBilling;
