import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedTicket, setSelectedTicket] = useState(null);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = () => {
    setIsLoading(true);
    fetch('http://localhost:8080/api/tickets')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch support tickets');
        return res.json();
      })
      .then(data => {
        setTickets(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Error fetching tickets:', err);
        setIsLoading(false);
      });
  };

  const handleUpdateStatus = (id, newStatus) => {
    fetch(`http://localhost:8080/api/tickets/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ status: newStatus })
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to update ticket status');
        return res.json();
      })
      .then(updatedTicket => {
        // Update local tickets state
        setTickets(prev => prev.map(t => t.id === id ? updatedTicket : t));
        // If the updated ticket is currently open in details modal, update it there too
        if (selectedTicket && selectedTicket.id === id) {
          setSelectedTicket(updatedTicket);
        }
      })
      .catch(err => {
        console.error('Error updating ticket status:', err);
        alert('Failed to update status');
      });
  };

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
      case 'In Progress': return 'primary';
      case 'Resolved': return 'success';
      default: return 'secondary';
    }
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

  // Filters logic
  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = 
      (ticket.subject && ticket.subject.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (ticket.ticketId && ticket.ticketId.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (ticket.category && ticket.category.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (ticket.details && ticket.details.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesPriority = filterPriority === 'All' || ticket.priority === filterPriority;
    const matchesStatus = filterStatus === 'All' || ticket.status === filterStatus;

    return matchesSearch && matchesPriority && matchesStatus;
  });

  // KPI Calculations
  const totalCount = tickets.length;
  const pendingCount = tickets.filter(t => t.status === 'Pending').length;
  const inProgressCount = tickets.filter(t => t.status === 'In Progress').length;
  const resolvedCount = tickets.filter(t => t.status === 'Resolved').length;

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
          <h3 className="fw-bold m-0">Employee Support Tickets</h3>
          <p className="text-muted m-0">Manage, process, and resolve support requests submitted by company employees.</p>
        </div>
        <button className="btn btn-outline-secondary" onClick={fetchTickets}>
          <i className="bi bi-arrow-clockwise me-2"></i> Refresh
        </button>
      </div>

      {/* KPI Cards */}
      <div className="row g-4 mb-4">
        {[
          { title: 'Total Tickets', value: totalCount, icon: 'bi-ticket-detailed-fill', color: 'primary', desc: 'All raised support requests' },
          { title: 'Pending Requests', value: pendingCount, icon: 'bi-hourglass-split', color: 'warning', desc: 'Awaiting initial action' },
          { title: 'In Progress', value: inProgressCount, icon: 'bi-gear-wide-connected', color: 'info', desc: 'Currently being handled' },
          { title: 'Resolved', value: resolvedCount, icon: 'bi-check-circle-fill', color: 'success', desc: 'Successfully completed' },
        ].map((stat, i) => (
          <div key={i} className="col-md-3">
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
        <div className="d-flex flex-column flex-xl-row justify-content-between align-items-xl-center gap-3 mb-4">
          <div className="input-group w-100 w-xl-50">
            <span className="input-group-text bg-transparent border-secondary text-muted"><i className="bi bi-search"></i></span>
            <input 
              type="text" 
              className="form-control border-secondary bg-transparent text-light" 
              placeholder="Search by ticket ID, subject, details, category..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="d-flex flex-wrap gap-3 align-items-center w-100 w-xl-auto">
            <div className="d-flex gap-2 align-items-center">
              <span className="text-muted small text-nowrap"><i className="bi bi-funnel me-1"></i> Priority:</span>
              <select 
                className="form-select bg-dark border-secondary text-light w-auto"
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
              >
                <option value="All">All Priorities</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div className="d-flex gap-2 align-items-center">
              <span className="text-muted small text-nowrap"><i className="bi bi-funnel me-1"></i> Status:</span>
              <select 
                className="form-select bg-dark border-secondary text-light w-auto"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>
        </div>

        {/* Tickets table */}
        <div className="table-responsive">
          <table className="table table-hover align-middle custom-table">
            <thead className="text-muted">
              <tr>
                <th scope="col" style={{ width: '15%' }}>Ticket ID</th>
                <th scope="col" style={{ width: '35%' }}>Subject</th>
                <th scope="col">Category</th>
                <th scope="col">Priority</th>
                <th scope="col">Status</th>
                <th scope="col">Date Raised</th>
                <th scope="col" className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="7" className="text-center py-5 text-muted">
                    <div className="spinner-border spinner-border-sm me-2 text-primary" role="status"></div> Loading support tickets...
                  </td>
                </tr>
              ) : filteredTickets.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-5 text-muted">
                    <div className="mb-2"><i className="bi bi-inbox fs-2"></i></div>
                    {tickets.length === 0 ? 'No support tickets raised yet.' : 'No tickets match your filters.'}
                  </td>
                </tr>
              ) : (
                filteredTickets.map((ticket) => {
                  const pColor = getPriorityColor(ticket.priority);
                  const sColor = getStatusColor(ticket.status);
                  return (
                    <tr 
                      key={ticket.id} 
                      className="clickable-row"
                      onClick={() => setSelectedTicket(ticket)}
                      style={{ cursor: 'pointer' }}
                    >
                      <td>
                        <span className="fw-bold text-light">{ticket.ticketId}</span>
                      </td>
                      <td>
                        <div>
                          <h6 className="fw-bold m-0 text-light">{ticket.subject}</h6>
                          <span className="text-muted small text-truncate d-block" style={{ maxWidth: '250px', fontSize: '0.8rem' }}>
                            {ticket.details}
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className="text-muted small">{ticket.category}</span>
                      </td>
                      <td>
                        <span className={`badge bg-${pColor} bg-opacity-10 text-${pColor} border border-${pColor} border-opacity-25 rounded-pill px-3`}>
                          {ticket.priority}
                        </span>
                      </td>
                      <td>
                        <span className={`badge bg-${sColor} bg-opacity-10 text-${sColor} rounded-pill px-3 py-2 fw-semibold`}>
                          {ticket.status}
                        </span>
                      </td>
                      <td>
                        <div className="text-light small">{formatDate(ticket.createdAt).split(',')[0]}</div>
                        <div className="text-muted small" style={{ fontSize: '0.75rem' }}>{formatDate(ticket.createdAt).split(',')[1]}</div>
                      </td>
                      <td className="text-end" onClick={(e) => e.stopPropagation()}>
                        <div className="d-flex gap-2 justify-content-end">
                          {ticket.status === 'Pending' && (
                            <button 
                              onClick={() => handleUpdateStatus(ticket.id, 'In Progress')}
                              className="btn btn-outline-primary btn-sm rounded-pill px-3"
                              title="Start processing ticket"
                            >
                              Process
                            </button>
                          )}
                          {ticket.status !== 'Resolved' && (
                            <button 
                              onClick={() => handleUpdateStatus(ticket.id, 'Resolved')}
                              className="btn btn-success btn-sm rounded-pill px-3 d-inline-flex align-items-center gap-1"
                              title="Mark ticket resolved"
                            >
                              <i className="bi bi-check-lg"></i> <span className="d-none d-sm-inline">Resolve</span>
                            </button>
                          )}
                          {ticket.status === 'Resolved' && (
                            <span className="text-success small fw-bold d-inline-flex align-items-center gap-1 px-2">
                              <i className="bi bi-check-circle-fill"></i> Completed
                            </span>
                          )}
                          <button 
                            onClick={() => setSelectedTicket(ticket)}
                            className="btn btn-outline-light btn-sm rounded-circle d-inline-flex align-items-center justify-content-center"
                            style={{ width: '32px', height: '32px' }}
                            title="View Full Details"
                          >
                            <i className="bi bi-eye"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detailed Modal */}
      <AnimatePresence>
        {selectedTicket && (
          <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1050, backdropFilter: 'blur(5px)' }} onClick={() => setSelectedTicket(null)}>
            <div className="modal-dialog modal-dialog-centered modal-lg" onClick={(e) => e.stopPropagation()}>
              <motion.div 
                initial={{ scale: 0.9, opacity: 0, y: 30 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 30 }}
                className="modal-content bg-dark border border-secondary border-opacity-50 shadow-lg rounded-4 overflow-hidden"
              >
                <div className="modal-header border-secondary border-opacity-25 p-4 bg-secondary bg-opacity-10 d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center gap-2">
                    <span className="badge bg-primary bg-opacity-10 text-primary p-2 fs-6 rounded border border-primary border-opacity-25">
                      <i className="bi bi-ticket-detailed-fill"></i>
                    </span>
                    <div>
                      <h4 className="modal-title fw-bold text-light m-0">{selectedTicket.ticketId}</h4>
                      <span className="text-muted small">Category: {selectedTicket.category}</span>
                    </div>
                  </div>
                  <button type="button" className="btn-close btn-close-white" onClick={() => setSelectedTicket(null)}></button>
                </div>

                <div className="modal-body p-4 p-md-5">
                  <div className="row g-4 mb-4">
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-secondary bg-opacity-10 border border-secondary border-opacity-25 h-100">
                        <span className="text-muted small text-uppercase tracking-wider fw-bold">Priority Status</span>
                        <div className="d-flex align-items-center gap-2 mt-2">
                          <span className={`badge bg-${getPriorityColor(selectedTicket.priority)} text-white fs-6 rounded-pill px-3 py-2`}>
                            {selectedTicket.priority} Priority
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-secondary bg-opacity-10 border border-secondary border-opacity-25 h-100">
                        <span className="text-muted small text-uppercase tracking-wider fw-bold">Current Processing Stage</span>
                        <div className="d-flex align-items-center gap-2 mt-2">
                          <span className={`badge bg-${getStatusColor(selectedTicket.status)} text-white fs-6 rounded-pill px-3 py-2`}>
                            {selectedTicket.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <span className="text-muted small fw-bold text-uppercase d-block mb-1">Ticket Subject</span>
                    <h5 className="fw-bold text-light">{selectedTicket.subject}</h5>
                    <span className="text-muted small d-block"><i className="bi bi-calendar-event me-1"></i> Raised on: {formatDate(selectedTicket.createdAt)}</span>
                  </div>

                  <div className="mb-4">
                    <span className="text-muted small fw-bold text-uppercase d-block mb-2">Description / Details</span>
                    <div className="p-4 rounded-4 bg-black bg-opacity-30 border border-secondary border-opacity-20 text-light overflow-auto" style={{ maxHeight: '200px', whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
                      {selectedTicket.details}
                    </div>
                  </div>

                  {/* Status update quick controls */}
                  <div className="p-4 rounded-4 bg-dark border border-secondary border-opacity-25">
                    <h6 className="fw-bold text-light mb-3"><i className="bi bi-sliders me-2 text-primary"></i>Quick Actions (Update Status)</h6>
                    <div className="d-flex flex-wrap gap-2">
                      <button 
                        onClick={() => handleUpdateStatus(selectedTicket.id, 'Pending')}
                        className={`btn rounded-pill px-4 ${selectedTicket.status === 'Pending' ? 'btn-warning text-dark' : 'btn-outline-warning'}`}
                      >
                        Set to Pending
                      </button>
                      <button 
                        onClick={() => handleUpdateStatus(selectedTicket.id, 'In Progress')}
                        className={`btn rounded-pill px-4 ${selectedTicket.status === 'In Progress' ? 'btn-primary' : 'btn-outline-primary'}`}
                      >
                        Set to In Progress
                      </button>
                      <button 
                        onClick={() => handleUpdateStatus(selectedTicket.id, 'Resolved')}
                        className={`btn rounded-pill px-4 ${selectedTicket.status === 'Resolved' ? 'btn-success' : 'btn-outline-success'}`}
                      >
                        Set to Resolved
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="modal-footer border-secondary border-opacity-25 p-3">
                  <button type="button" className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setSelectedTicket(null)}>Close Overview</button>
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
      `}</style>
    </motion.div>
  );
};

export default AdminTickets;
