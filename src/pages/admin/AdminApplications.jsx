import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminApplications = () => {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterJob, setFilterJob] = useState('All');
  const [selectedApplication, setSelectedApplication] = useState(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = () => {
    setIsLoading(true);
    fetch('http://localhost:8080/api/applications')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch job applications');
        return res.json();
      })
      .then(data => {
        setApplications(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Error fetching applications:', err);
        setIsLoading(false);
      });
  };

  const formatDate = (isoString) => {
    if (!isoString) return 'N/A';
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Extract unique job titles for filter dropdown
  const uniqueJobTitles = ['All', ...new Set(applications.map(app => app.jobTitle))];

  // Filters logic
  const filteredApplications = applications.filter(app => {
    const matchesSearch = 
      `${app.firstName} ${app.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (app.phone && app.phone.includes(searchTerm));
    
    const matchesJob = filterJob === 'All' || app.jobTitle === filterJob;

    return matchesSearch && matchesJob;
  });

  // KPI calculations
  const totalApps = applications.length;
  
  const recentApps = applications.filter(app => {
    if (!app.appliedAt) return false;
    const appliedTime = new Date(app.appliedAt).getTime();
    const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    return appliedTime > oneWeekAgo;
  }).length;

  const getMostPopularJob = () => {
    if (applications.length === 0) return 'N/A';
    const counts = {};
    let maxJob = 'N/A';
    let maxCount = 0;
    applications.forEach(app => {
      counts[app.jobTitle] = (counts[app.jobTitle] || 0) + 1;
      if (counts[app.jobTitle] > maxCount) {
        maxCount = counts[app.jobTitle];
        maxJob = app.jobTitle;
      }
    });
    return maxJob;
  };

  const handleDownloadResume = (id, lastName) => {
    const downloadUrl = `http://localhost:8080/api/applications/${id}/resume`;
    // Create an anchor element to download the file directly
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = `resume_${lastName}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container-fluid py-2"
    >
      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h3 className="fw-bold m-0">Job Applications</h3>
          <p className="text-muted m-0">Review resumes and candidates who applied through the careers page.</p>
        </div>
        <button className="btn btn-outline-secondary" onClick={fetchApplications}>
          <i className="bi bi-arrow-clockwise me-2"></i> Refresh
        </button>
      </div>

      {/* KPI stats */}
      <div className="row g-4 mb-4">
        {[
          { title: 'Total Applicants', value: totalApps, icon: 'bi-people-fill', color: 'primary', desc: 'All-time job applications' },
          { title: 'New This Week', value: recentApps, icon: 'bi-calendar-event-fill', color: 'success', desc: 'Applied in the last 7 days' },
          { title: 'Hot Position', value: getMostPopularJob(), icon: 'bi-fire', color: 'warning', desc: 'Role with most applications' },
        ].map((stat, i) => (
          <div key={i} className="col-md-4">
            <div className="glass-card p-4 position-relative overflow-hidden h-100 shadow-sm border border-secondary border-opacity-25">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <div>
                  <p className="text-muted m-0 small fw-bold text-uppercase">{stat.title}</p>
                  <h4 className="fw-bold m-0 mt-2 text-gradient">{stat.value}</h4>
                </div>
                <div className={`bg-${stat.color} bg-opacity-10 text-${stat.color} p-3 rounded-circle`}>
                  <i className={`bi ${stat.icon} fs-4`}></i>
                </div>
              </div>
              <p className="text-muted small m-0 mt-2">{stat.desc}</p>
              <i className={`bi ${stat.icon} position-absolute text-${stat.color}`} style={{ fontSize: '6rem', right: '-10px', bottom: '-20px', opacity: 0.05 }}></i>
            </div>
          </div>
        ))}
      </div>

      {/* Search & Filter section */}
      <div className="glass-card p-4 shadow-sm border border-secondary border-opacity-25">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
          <div className="input-group w-100 w-md-50">
            <span className="input-group-text bg-transparent border-secondary text-muted"><i className="bi bi-search"></i></span>
            <input 
              type="text" 
              className="form-control border-secondary bg-transparent text-light" 
              placeholder="Search by name, email, job, phone..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="d-flex gap-2 align-items-center w-100 w-md-auto">
            <span className="text-muted small text-nowrap"><i className="bi bi-funnel me-1"></i> Filter Role:</span>
            <select 
              className="form-select bg-dark border-secondary text-light w-auto"
              value={filterJob}
              onChange={(e) => setFilterJob(e.target.value)}
            >
              {uniqueJobTitles.map(job => (
                <option key={job} value={job}>{job}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Applications table */}
        <div className="table-responsive">
          <table className="table table-hover align-middle custom-table">
            <thead className="text-muted">
              <tr>
                <th scope="col" style={{ width: '25%' }}>Applicant</th>
                <th scope="col">Job Title</th>
                <th scope="col">Contact Info</th>
                <th scope="col">Applied Date</th>
                <th scope="col" className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="5" className="text-center py-5 text-muted">
                    <div className="spinner-border spinner-border-sm me-2 text-primary" role="status"></div> Loading applications...
                  </td>
                </tr>
              ) : filteredApplications.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-5 text-muted">
                    <div className="mb-2"><i className="bi bi-inbox fs-2"></i></div>
                    {applications.length === 0 ? 'No job applications submitted yet.' : 'No candidates match your search.'}
                  </td>
                </tr>
              ) : (
                filteredApplications.map((app) => (
                  <tr 
                    key={app.id} 
                    className="clickable-row"
                    onClick={() => setSelectedApplication(app)}
                    style={{ cursor: 'pointer' }}
                  >
                    <td>
                      <div className="d-flex align-items-center gap-3">
                        <img 
                          src={`https://ui-avatars.com/api/?name=${app.firstName}+${app.lastName}&background=random&color=fff&bold=true`} 
                          alt={`${app.firstName} ${app.lastName}`} 
                          className="rounded-circle shadow-sm border border-secondary" 
                          width="40" 
                          height="40" 
                        />
                        <div>
                          <h6 className="fw-bold m-0 text-light">{app.firstName} {app.lastName}</h6>
                          <span className="text-muted small d-block" style={{ fontSize: '0.8rem' }}>ID: APP-00{app.id}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill border border-primary border-opacity-20 fw-semibold text-wrap">
                        {app.jobTitle}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex flex-column gap-1">
                        <a href={`mailto:${app.email}`} className="text-muted text-decoration-none small d-flex align-items-center gap-1 hover-text-primary" onClick={(e) => e.stopPropagation()}>
                          <i className="bi bi-envelope text-primary"></i> {app.email}
                        </a>
                        {app.phone && (
                          <a href={`tel:${app.phone}`} className="text-muted text-decoration-none small d-flex align-items-center gap-1 hover-text-primary" onClick={(e) => e.stopPropagation()}>
                            <i className="bi bi-telephone text-success"></i> {app.phone}
                          </a>
                        )}
                      </div>
                    </td>
                    <td>
                      <div className="text-light small">{formatDate(app.appliedAt).split(',')[0]}</div>
                      <div className="text-muted small" style={{ fontSize: '0.75rem' }}>{formatDate(app.appliedAt).split(',')[1]}</div>
                    </td>
                    <td className="text-end">
                      <div className="d-flex gap-2 justify-content-end" onClick={(e) => e.stopPropagation()}>
                        {app.linkedIn && (
                          <a 
                            href={app.linkedIn} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="btn btn-outline-secondary btn-sm rounded-circle d-inline-flex align-items-center justify-content-center"
                            style={{ width: '32px', height: '32px' }}
                            title="LinkedIn Profile"
                          >
                            <i className="bi bi-linkedin text-info"></i>
                          </a>
                        )}
                        <button 
                          onClick={() => handleDownloadResume(app.id, app.lastName)}
                          className="btn btn-primary btn-sm rounded-pill px-3 d-inline-flex align-items-center gap-1"
                          title="Download PDF Resume"
                        >
                          <i className="bi bi-download"></i> <span className="d-none d-sm-inline">Resume</span>
                        </button>
                        <button 
                          onClick={() => setSelectedApplication(app)}
                          className="btn btn-outline-light btn-sm rounded-pill px-3"
                        >
                          View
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

      {/* Detailed Modal/Drawer */}
      <AnimatePresence>
        {selectedApplication && (
          <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1050, backdropFilter: 'blur(5px)' }} onClick={() => setSelectedApplication(null)}>
            <div className="modal-dialog modal-dialog-centered modal-lg" onClick={(e) => e.stopPropagation()}>
              <motion.div 
                initial={{ scale: 0.9, opacity: 0, y: 30 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 30 }}
                className="modal-content bg-dark border border-secondary border-opacity-50 shadow-lg rounded-4 overflow-hidden"
              >
                <div className="modal-header border-secondary border-opacity-25 p-4 bg-secondary bg-opacity-10 d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center gap-3">
                    <img 
                      src={`https://ui-avatars.com/api/?name=${selectedApplication.firstName}+${selectedApplication.lastName}&background=random&color=fff&bold=true`} 
                      alt="Avatar" 
                      className="rounded-circle shadow" 
                      width="50" 
                      height="50" 
                    />
                    <div>
                      <h4 className="modal-title fw-bold text-light m-0">{selectedApplication.firstName} {selectedApplication.lastName}</h4>
                      <span className="text-muted small">Application ID: APP-00{selectedApplication.id}</span>
                    </div>
                  </div>
                  <button type="button" className="btn-close btn-close-white" onClick={() => setSelectedApplication(null)}></button>
                </div>

                <div className="modal-body p-4 p-md-5">
                  <div className="row g-4 mb-4">
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-secondary bg-opacity-10 border border-secondary border-opacity-25 h-100">
                        <span className="text-muted small text-uppercase tracking-wider fw-bold">Applied Position</span>
                        <h5 className="fw-bold mt-1 text-light">{selectedApplication.jobTitle}</h5>
                        <span className="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25 mt-1">Careers Portal</span>
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-secondary bg-opacity-10 border border-secondary border-opacity-25 h-100">
                        <span className="text-muted small text-uppercase tracking-wider fw-bold">Submission Timestamp</span>
                        <h5 className="fw-bold mt-1 text-light">{formatDate(selectedApplication.appliedAt)}</h5>
                        <span className="text-muted small mt-1 d-block"><i className="bi bi-clock me-1"></i> Received successfully</span>
                      </div>
                    </div>
                  </div>

                  <h5 className="fw-bold text-light mb-3 border-bottom border-secondary border-opacity-25 pb-2">Candidate Details</h5>
                  
                  <div className="row g-4 mb-4">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="text-muted small fw-bold text-uppercase d-block mb-1">Email Address</label>
                        <a href={`mailto:${selectedApplication.email}`} className="text-primary text-decoration-none fw-bold fs-5">
                          <i className="bi bi-envelope me-2"></i>{selectedApplication.email}
                        </a>
                      </div>
                      
                      <div>
                        <label className="text-muted small fw-bold text-uppercase d-block mb-1">Phone Number</label>
                        {selectedApplication.phone ? (
                          <a href={`tel:${selectedApplication.phone}`} className="text-success text-decoration-none fw-bold fs-5">
                            <i className="bi bi-telephone me-2"></i>{selectedApplication.phone}
                          </a>
                        ) : (
                          <span className="text-muted italic">Not Provided</span>
                        )}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="text-muted small fw-bold text-uppercase d-block mb-1">LinkedIn Profile</label>
                        {selectedApplication.linkedIn ? (
                          <a 
                            href={selectedApplication.linkedIn} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-info text-decoration-none fw-bold fs-5 d-flex align-items-center gap-1"
                          >
                            <i className="bi bi-linkedin me-2"></i> View Profile <i className="bi bi-box-arrow-up-right fs-6"></i>
                          </a>
                        ) : (
                          <span className="text-muted italic">Not Provided</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-4 bg-dark border border-secondary border-opacity-25 d-flex flex-column flex-sm-row justify-content-between align-items-center gap-3">
                    <div className="d-flex align-items-center gap-3">
                      <div className="bg-danger bg-opacity-10 text-danger p-3 rounded-circle">
                        <i className="bi bi-file-earmark-pdf-fill fs-3"></i>
                      </div>
                      <div>
                        <h6 className="fw-bold text-light m-0">Uploaded Resume PDF</h6>
                        <span className="text-muted small">Standard format attachment file</span>
                      </div>
                    </div>
                    
                    <div className="d-flex gap-2 w-100 w-sm-auto justify-content-center">
                      <button 
                        onClick={() => handleDownloadResume(selectedApplication.id, selectedApplication.lastName)}
                        className="btn btn-primary rounded-pill px-4 py-2 d-flex align-items-center gap-2"
                      >
                        <i className="bi bi-download"></i> Download Resume
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="modal-footer border-secondary border-opacity-25 p-3">
                  <button type="button" className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setSelectedApplication(null)}>Close Overview</button>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      <style jsx="true">{`
        .custom-table tbody tr.clickable-row:hover {
          background-color: rgba(255, 255, 255, 0.03) !important;
          transition: background-color 0.2s ease;
        }
        .hover-text-primary:hover {
          color: var(--primary) !important;
          transition: color 0.15s ease;
        }
      `}</style>
    </motion.div>
  );
};

export default AdminApplications;
