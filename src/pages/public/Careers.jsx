import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Careers = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [appliedJobs, setAppliedJobs] = useState([]);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    linkedIn: '',
    resume: null
  });

  const jobs = [
    {
      id: 1,
      title: 'Senior Frontend Engineer',
      dept: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      experience: '5+ years',
      skills: ['React', 'TypeScript', 'CSS', 'Framer Motion', 'Next.js'],
      description: 'Lead the development of our core ERP platform frontend, building highly interactive 3D components and sleek user interfaces.'
    },
    {
      id: 2,
      title: 'Product Manager',
      dept: 'Product',
      location: 'New York, NY',
      type: 'Full-time',
      experience: '3+ years',
      skills: ['Product Strategy', 'Agile', 'Jira', 'User Analytics', 'Roadmapping'],
      description: 'Define the product vision, coordinate with engineering teams, and translate customer feedback into actionable features.'
    },
    {
      id: 3,
      title: 'DevOps Specialist',
      dept: 'Engineering',
      location: 'London, UK',
      type: 'Contract',
      experience: '4+ years',
      skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform'],
      description: 'Build and maintain our secure, scalable cloud infrastructure. Optimize deployment pipelines and automate system monitoring.'
    },
    {
      id: 4,
      title: 'UX/UI Designer',
      dept: 'Design',
      location: 'San Francisco, CA',
      type: 'Full-time',
      experience: '2+ years',
      skills: ['Figma', 'Design Systems', 'Prototyping', 'User Research', 'Wireframing'],
      description: 'Create intuitive user experiences, design systems, and modern, eye-catching visual concepts for enterprise users.'
    },
    {
      id: 5,
      title: 'Account Executive',
      dept: 'Sales',
      location: 'Remote',
      type: 'Full-time',
      experience: '3+ years',
      skills: ['B2B Sales', 'CRM (Salesforce)', 'Negotiation', 'Lead Generation'],
      description: 'Drive sales pipeline growth, pitch to enterprise clients, and close deals for our next-generation software products.'
    },
    {
      id: 6,
      title: 'Frontend Developer Intern',
      dept: 'Engineering',
      location: 'Remote',
      type: 'Internship',
      experience: 'Fresher / Student',
      skills: ['HTML', 'CSS', 'JavaScript', 'React Basics', 'Git'],
      description: 'Work alongside senior engineers to implement user interface updates, fix front-end issues, and learn modern web development workflows.'
    },
    {
      id: 7,
      title: 'Graduate Software Engineer',
      dept: 'Engineering',
      location: 'Bangalore, India',
      type: 'Full-time',
      experience: 'Fresher',
      skills: ['Java', 'Python', 'SQL', 'Data Structures', 'REST APIs'],
      description: 'Kickstart your engineering career. Receive structured mentoring while contributing directly to back-end services and database optimization.'
    }
  ];

  const filteredJobs = jobs.filter(j => {
    const matchesDept = filter === 'All' || j.dept === filter;
    const matchesSearch = searchQuery.trim() === '' || 
      j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase())) ||
      j.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  const handleApply = (job) => {
    setSelectedJob(job);
    setShowApplyModal(true);
    setSubmitSuccess(false);
    setErrorMsg('');
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      linkedIn: '',
      resume: null
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({ ...prev, resume: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    const formPayload = new FormData();
    formPayload.append('firstName', formData.firstName);
    formPayload.append('lastName', formData.lastName);
    formPayload.append('email', formData.email);
    formPayload.append('phone', formData.phone);
    formPayload.append('linkedIn', formData.linkedIn);
    formPayload.append('jobTitle', selectedJob.title);
    
    if (formData.resume) {
      formPayload.append('resume', formData.resume);
    }

    try {
      const response = await fetch('http://localhost:8080/api/applications', {
        method: 'POST',
        body: formPayload
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.error || 'Failed to submit application.');
      }

      setSubmitSuccess(true);
      setAppliedJobs(prev => [...prev, selectedJob.id]);
      setTimeout(() => {
        setShowApplyModal(false);
      }, 3000); // close modal after 3 seconds on success
    } catch (err) {
      setErrorMsg(err.message || 'An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-5 position-relative overflow-hidden min-vh-100 careers-container">
      {/* Decorative background elements */}
      <div className="position-absolute top-0 start-0 w-100 h-100" style={{ zIndex: 0, opacity: 0.25, background: 'radial-gradient(circle at 50% 0%, var(--primary) 0%, transparent 60%)' }}></div>
      
      <div className="container pt-5 position-relative" style={{ zIndex: 1 }}>
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-5 pb-4"
        >
          <span className="badge bg-primary rounded-pill px-3 py-2 mb-3 shadow-sm border border-primary border-opacity-50 text-uppercase tracking-wider">Join LIONIX LLP</span>
          <h1 className="fw-bolder display-3 mb-4">Shape the Future of <br/><span className="text-gradient">Enterprise Software</span></h1>
          <p className="lead mx-auto text-muted mb-0" style={{ maxWidth: '650px', lineHeight: '1.8' }}>
            We're on a mission to build world-class ERP solutions. We are looking for passionate, driven individuals who want to make a global impact.
          </p>
        </motion.div>

        {/* Culture Showcase */}
        <div className="row g-5 mb-5 pb-5 align-items-center">
          <motion.div 
            className="col-lg-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="fw-bold mb-4 display-6">Why LIONIX LLP?</h2>
            <div className="d-flex flex-column gap-4">
              <motion.div whileHover={{ x: 10 }} className="d-flex gap-3 align-items-start p-3 rounded bg-secondary bg-opacity-10 border border-secondary border-opacity-25 transition">
                <div className="bg-primary bg-opacity-10 p-3 rounded">
                  <i className="bi bi-laptop fs-3 text-primary"></i>
                </div>
                <div>
                  <h5 className="fw-bold mb-2">Remote-First Culture</h5>
                  <p className="text-muted small m-0">Work from anywhere in the world. We value exceptional output and results over hours logged at a desk.</p>
                </div>
              </motion.div>
              <motion.div whileHover={{ x: 10 }} className="d-flex gap-3 align-items-start p-3 rounded bg-secondary bg-opacity-10 border border-secondary border-opacity-25 transition">
                <div className="bg-danger bg-opacity-10 p-3 rounded">
                  <i className="bi bi-heart-pulse fs-3 text-danger"></i>
                </div>
                <div>
                  <h5 className="fw-bold mb-2">Premium Benefits</h5>
                  <p className="text-muted small m-0">100% healthcare coverage, retirement matching, and generous parental leave to support your family.</p>
                </div>
              </motion.div>
              <motion.div whileHover={{ x: 10 }} className="d-flex gap-3 align-items-start p-3 rounded bg-secondary bg-opacity-10 border border-secondary border-opacity-25 transition">
                <div className="bg-warning bg-opacity-10 p-3 rounded">
                  <i className="bi bi-rocket-takeoff fs-3 text-warning"></i>
                </div>
                <div>
                  <h5 className="fw-bold mb-2">Career Velocity</h5>
                  <p className="text-muted small m-0">Annual learning stipends, mentorship programs, and fast-tracked growth in a hyper-scaling environment.</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
          <motion.div 
            className="col-lg-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="row g-3 position-relative">
              <div className="position-absolute top-50 start-50 translate-middle w-75 h-75 bg-primary bg-opacity-20 blur-xl rounded-circle" style={{ filter: 'blur(60px)', zIndex: -1 }}></div>
              <div className="col-6">
                <div className="rounded-4 shadow-lg border border-secondary border-opacity-25 overflow-hidden" style={{ height: '250px', backgroundImage: 'url(https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
              </div>
              <div className="col-6">
                <div className="rounded-4 shadow-lg border border-secondary border-opacity-25 mt-4 overflow-hidden" style={{ height: '250px', backgroundImage: 'url(https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Job Listings Container */}
        <div className="careers-listings-card rounded-4 p-4 p-md-5 shadow-lg backdrop-blur">
          <div className="d-flex flex-column flex-xl-row justify-content-between align-items-xl-center gap-4 mb-5 pb-4 border-bottom border-secondary border-opacity-25">
            <div>
              <h3 className="fw-bold m-0 display-6">Open Positions</h3>
              <p className="text-muted small m-0 mt-1">Explore our current job openings and find your fit</p>
            </div>
            
            <div className="d-flex flex-column flex-md-row gap-3 align-items-md-center w-100 w-xl-auto">
              {/* Search Bar */}
              <div className="careers-search-container">
                <i className="bi bi-search careers-search-icon"></i>
                <input 
                  type="text" 
                  className="form-control careers-search-input" 
                  placeholder="Search jobs, skills..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Department Filters */}
              <div className="d-flex gap-2 flex-wrap">
                {['All', 'Engineering', 'Product', 'Design', 'Sales'].map(dept => (
                  <button 
                    key={dept} 
                    className={`filter-pill ${filter === dept ? 'active' : ''}`}
                    onClick={() => setFilter(dept)}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="d-flex flex-column gap-4">
            <AnimatePresence>
              {filteredJobs.length > 0 ? filteredJobs.map((job) => (
                <motion.div 
                  key={job.id} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-4 job-card d-flex flex-column flex-md-row justify-content-between align-items-md-center transition"
                  onClick={() => !appliedJobs.includes(job.id) && handleApply(job)}
                  style={{ cursor: appliedJobs.includes(job.id) ? 'default' : 'pointer', opacity: appliedJobs.includes(job.id) ? 0.75 : 1 }}
                >
                  <div className="mb-4 mb-md-0 w-100 me-md-4">
                    <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2 mb-3">
                      <h4 className="fw-bold m-0">{job.title}</h4>
                      <div className="d-flex flex-wrap gap-2 text-white small fw-medium">
                        <span className="meta-badge"><i className="bi bi-building text-primary"></i> {job.dept}</span>
                        <span className="meta-badge"><i className="bi bi-geo-alt text-danger"></i> {job.location}</span>
                        <span className="meta-badge"><i className="bi bi-clock text-warning"></i> {job.type}</span>
                        <span className="meta-badge"><i className="bi bi-briefcase text-info"></i> {job.experience}</span>
                      </div>
                    </div>
                    
                    <p className="text-muted mb-3" style={{ fontSize: '0.925rem', lineHeight: '1.6' }}>{job.description}</p>
                    
                    <div className="d-flex flex-wrap gap-2 align-items-center">
                      <span className="text-muted small fw-bold me-1 text-uppercase tracking-wider" style={{ fontSize: '0.75rem' }}>Skills:</span>
                      {job.skills.map((skill, index) => (
                        <span key={index} className="skill-tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex-shrink-0 text-end">
                    {appliedJobs.includes(job.id) ? (
                      <button className="btn btn-success px-4 py-2 rounded-pill shadow-sm d-flex align-items-center gap-2" disabled onClick={(e) => e.stopPropagation()}>
                        <i className="bi bi-check-circle-fill"></i> Applied
                      </button>
                    ) : (
                      <button className="apply-btn">
                        Apply Now <i className="bi bi-arrow-right"></i>
                      </button>
                    )}
                  </div>
                </motion.div>
              )) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-5">
                  <div className="text-muted mb-3"><i className="bi bi-search fs-1"></i></div>
                  <h5 className="fw-bold">No positions found</h5>
                  <p className="text-muted m-0">Try widening your search keywords or choosing a different filter.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <AnimatePresence>
        {showApplyModal && selectedJob && (
          <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1050, backdropFilter: 'blur(5px)' }}>
            <div className="modal-dialog modal-dialog-centered modal-lg">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="modal-content bg-dark border border-secondary border-opacity-50 shadow-lg rounded-4 overflow-hidden"
              >
                {submitSuccess ? (
                  <div className="p-5 text-center">
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-25 text-success rounded-circle mb-4"
                      style={{ width: '80px', height: '80px' }}
                    >
                      <i className="bi bi-check-lg fs-1"></i>
                    </motion.div>
                    <h3 className="fw-bold text-light mb-3">Application Submitted!</h3>
                    <p className="text-white mb-4">Thank you for applying to the {selectedJob.title} position at LIONIX LLP. A confirmation email has been sent to your inbox.</p>
                    <div className="progress mb-2 bg-secondary bg-opacity-25" style={{ height: '4px' }}>
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 3 }}
                        className="progress-bar bg-success"
                      ></motion.div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="modal-header border-secondary border-opacity-25 p-4 bg-secondary bg-opacity-10">
                      <div>
                        <h4 className="modal-title fw-bold text-light mb-1">Apply for {selectedJob.title}</h4>
                        <span className="text-white small"><i className="bi bi-building"></i> LIONIX LLP • {selectedJob.location}</span>
                      </div>
                      <button type="button" className="btn-close btn-close-white" onClick={() => setShowApplyModal(false)}></button>
                    </div>
                    <div className="modal-body p-4 p-md-5">
                      {errorMsg && (
                        <div className="alert alert-danger d-flex align-items-center gap-2 mb-4 border-danger bg-danger bg-opacity-10 text-danger" role="alert">
                          <i className="bi bi-exclamation-triangle-fill"></i>
                          <div>{errorMsg}</div>
                        </div>
                      )}
                      <form onSubmit={handleSubmit}>
                        <div className="row g-4 mb-4">
                          <div className="col-md-6">
                            <label className="form-label text-white small fw-bold text-uppercase tracking-wider">First Name *</label>
                            <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className="form-control bg-dark border-secondary text-light py-2" required placeholder="John" />
                          </div>
                          <div className="col-md-6">
                            <label className="form-label text-white small fw-bold text-uppercase tracking-wider">Last Name *</label>
                            <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className="form-control bg-dark border-secondary text-light py-2" required placeholder="Doe" />
                          </div>
                        </div>
                        <div className="row g-4 mb-4">
                          <div className="col-md-6">
                            <label className="form-label text-white small fw-bold text-uppercase tracking-wider">Email Address *</label>
                            <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="form-control bg-dark border-secondary text-light py-2" required placeholder="john@example.com" />
                          </div>
                          <div className="col-md-6">
                            <label className="form-label text-white small fw-bold text-uppercase tracking-wider">Phone Number</label>
                            <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="form-control bg-dark border-secondary text-light py-2" placeholder="+1 (555) 000-0000" />
                          </div>
                        </div>
                        <div className="mb-4">
                          <label className="form-label text-white small fw-bold text-uppercase tracking-wider">LinkedIn Profile</label>
                          <input type="url" name="linkedIn" value={formData.linkedIn} onChange={handleInputChange} className="form-control bg-dark border-secondary text-light py-2" placeholder="https://linkedin.com/in/johndoe" />
                        </div>
                        <div className="mb-4">
                          <label className="form-label text-white small fw-bold text-uppercase tracking-wider">Upload Resume/CV (PDF) *</label>
                          <div className="input-group">
                            <span className="input-group-text bg-dark border-secondary text-white"><i className="bi bi-file-earmark-pdf"></i></span>
                            <input className="form-control bg-dark border-secondary text-light careers-file-input" type="file" accept=".pdf" onChange={handleFileChange} required />
                          </div>
                          <div className="form-text text-white mt-2">Max file size: 5MB</div>
                        </div>
                        <div className="d-flex justify-content-end gap-3 pt-3 border-top border-secondary border-opacity-25">
                          <button type="button" className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setShowApplyModal(false)} disabled={isSubmitting}>Cancel</button>
                          <button type="submit" className="btn btn-primary rounded-pill px-4 d-flex align-items-center gap-2" disabled={isSubmitting}>
                            {isSubmitting ? (
                              <><span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Submitting...</>
                            ) : (
                              <><i className="bi bi-send"></i> Submit Application</>
                            )}
                          </button>
                        </div>
                      </form>
                    </div>
                  </>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Careers;
