import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Tickets = () => {
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Data State
  const [tickets, setTickets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    category: 'Hardware Support',
    subject: '',
    priority: 'Medium',
    details: ''
  });

  // Fetch Tickets on Mount
  const fetchTickets = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/tickets');
      if (response.ok) {
        const data = await response.json();
        setTickets(data);
      }
    } catch (error) {
      console.error("Error fetching tickets:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch('http://localhost:8080/api/tickets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setShowModal(false);
        setFormData({ category: 'Hardware Support', subject: '', priority: 'Medium', details: '' });
        fetchTickets(); // Refresh the list with the new ticket
      } else {
        alert("Failed to submit ticket.");
      }
    } catch (error) {
      console.error("Error submitting ticket:", error);
      alert("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Helper functions for UI styling
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Critical': return 'danger';
      case 'High': return 'warning';
      case 'Medium': return 'info';
      case 'Low': return 'success';
      default: return 'secondary';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'warning';
      case 'Resolved': return 'success';
      case 'In Progress': return 'primary';
      default: return 'secondary';
    }
  };

  const formatDate = (isoString) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Computed Stats
  const totalTickets = tickets.length;
  const pendingTickets = tickets.filter(t => t.status === 'Pending').length;
  const resolvedTickets = tickets.filter(t => t.status === 'Resolved').length;

  const filteredTickets = tickets.filter(ticket => 
    (ticket.subject && ticket.subject.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (ticket.ticketId && ticket.ticketId.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (ticket.category && ticket.category.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container-fluid"
    >
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold m-0">Support <span className="text-gradient">Tickets</span></h3>
        <button className="custom-btn" onClick={() => setShowModal(true)}>
          <i className="bi bi-plus-lg me-2"></i> Raise Ticket
        </button>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="glass-card p-4 text-center">
            <h2 className="fw-bold text-primary">{totalTickets}</h2>
            <p className="text-muted m-0">Total Tickets</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="glass-card p-4 text-center">
            <h2 className="fw-bold text-warning">{pendingTickets}</h2>
            <p className="text-muted m-0">Pending</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="glass-card p-4 text-center">
            <h2 className="fw-bold text-success">{resolvedTickets}</h2>
            <p className="text-muted m-0">Resolved</p>
          </div>
        </div>
      </div>

      {/* Ticket List */}
      <div className="glass-card p-4">
        <div className="d-flex justify-content-between mb-4">
          <h5 className="fw-bold m-0">Recent Tickets</h5>
          <div className="input-group" style={{ maxWidth: '300px' }}>
            <span className="input-group-text bg-transparent border-secondary"><i className="bi bi-search text-muted"></i></span>
            <input 
              type="text" 
              className="form-control border-secondary border-start-0 ps-0" 
              placeholder="Search tickets..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        
        <div className="table-responsive">
          <table className="table table-hover table-borderless align-middle">
            <thead className="border-bottom border-secondary">
              <tr>
                <th className="text-muted">ID</th>
                <th className="text-muted">Subject</th>
                <th className="text-muted">Category</th>
                <th className="text-muted">Priority</th>
                <th className="text-muted">Status</th>
                <th className="text-muted">Date</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-muted">
                    <div className="spinner-border spinner-border-sm me-2" role="status"></div> Loading tickets...
                  </td>
                </tr>
              ) : filteredTickets.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-muted">No tickets found.</td>
                </tr>
              ) : (
                filteredTickets.map((ticket) => {
                  const pColor = getPriorityColor(ticket.priority);
                  const sColor = getStatusColor(ticket.status);
                  return (
                    <tr key={ticket.id}>
                      <td className="fw-bold text-muted">{ticket.ticketId}</td>
                      <td className="fw-medium">{ticket.subject}</td>
                      <td>{ticket.category}</td>
                      <td><span className={`badge bg-${pColor} rounded-pill`}>{ticket.priority}</span></td>
                      <td><span className={`badge bg-${sColor} bg-opacity-10 text-${sColor} rounded-pill px-3`}>{ticket.status}</span></td>
                      <td className="text-muted small">{formatDate(ticket.createdAt)}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Raise Ticket Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 1050 }}>
            <div className="modal-dialog modal-dialog-centered">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="modal-content glass-card border border-secondary"
              >
                <div className="modal-header border-secondary border-opacity-25">
                  <h5 className="modal-title fw-bold text-white">Raise New Ticket</h5>
                  <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="modal-body p-4">
                    <div className="row g-3 mb-3">
                      <div className="col-md-6">
                        <label className="form-label text-secondary small fw-bold">Category *</label>
                        <select name="category" value={formData.category} onChange={handleInputChange} className="form-select bg-dark text-light border-secondary">
                          <option>Hardware Support</option>
                          <option>Software Issue</option>
                          <option>HR & Payroll</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div className="col-md-6">
                        <label className="form-label text-secondary small fw-bold">Priority *</label>
                        <select name="priority" value={formData.priority} onChange={handleInputChange} className="form-select bg-dark text-light border-secondary">
                          <option>Low</option>
                          <option>Medium</option>
                          <option>High</option>
                          <option>Critical</option>
                        </select>
                      </div>
                    </div>
                    <div className="mb-3">
                      <label className="form-label text-secondary small fw-bold">Subject *</label>
                      <input 
                        type="text" 
                        name="subject" 
                        value={formData.subject} 
                        onChange={handleInputChange} 
                        className="form-control bg-dark text-light border-secondary" 
                        placeholder="Brief description of the issue" 
                        required 
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label text-secondary small fw-bold">Details *</label>
                      <textarea 
                        name="details" 
                        value={formData.details} 
                        onChange={handleInputChange} 
                        className="form-control bg-dark text-light border-secondary" 
                        rows="4" 
                        placeholder="Provide more details..."
                        required
                      ></textarea>
                    </div>
                  </div>
                  <div className="modal-footer border-secondary border-opacity-25">
                    <button type="button" className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setShowModal(false)} disabled={isSubmitting}>Cancel</button>
                    <button type="submit" className="btn btn-primary rounded-pill px-4" disabled={isSubmitting}>
                      {isSubmitting ? <span className="spinner-border spinner-border-sm"></span> : 'Submit Ticket'}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Tickets;
