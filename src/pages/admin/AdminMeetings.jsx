import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminMeetings = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [activeMeetingRoom, setActiveMeetingRoom] = useState(null);
  
  // Data State
  const [upcomingMeetings, setUpcomingMeetings] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingEmployees, setIsLoadingEmployees] = useState(true);

  // State for Schedule Form
  const [scheduleData, setScheduleData] = useState({
    title: '',
    date: '',
    time: '',
    duration: '60',
    attendees: ''
  });
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [scheduleSuccess, setScheduleSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // Fetch Meetings
  const fetchMeetings = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/meetings');
      if (response.ok) {
        const data = await response.json();
        setUpcomingMeetings(data);
      }
    } catch (error) {
      console.error("Error fetching meetings:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch Employees
  const fetchEmployees = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/employees');
      if (response.ok) {
        const data = await response.json();
        setEmployees(data);
      }
    } catch (error) {
      console.error("Error fetching employees:", error);
    } finally {
      setIsLoadingEmployees(false);
    }
  };

  useEffect(() => {
    fetchMeetings();
    fetchEmployees();
  }, []);

  const pastMeetings = [
    { id: 101, title: 'Sprint Retrospective', date: '2026-05-18', time: '03:00 PM', duration: '60 min', attendees: 'Alex, Sarah, John' },
    { id: 102, title: 'Q2 All Hands', date: '2026-05-15', time: '09:00 AM', duration: '120 min', attendees: 'All Staff' },
    { id: 103, title: '1-on-1 Performance Review', date: '2026-05-12', time: '11:30 AM', duration: '30 min', attendees: 'Alex Jones' },
    { id: 104, title: 'Marketing Sync', date: '2026-05-10', time: '10:00 AM', duration: '45 min', attendees: 'Sarah Smith, Emma Watson' },
  ];

  const handleJoinMeeting = (room) => {
    setActiveMeetingRoom(room);
  };

  const handleLeaveMeeting = () => {
    setActiveMeetingRoom(null);
  };

  const handleEmployeeToggle = (email) => {
    let updated;
    if (selectedEmployees.includes(email)) {
      updated = selectedEmployees.filter(e => e !== email);
    } else {
      updated = [...selectedEmployees, email];
    }
    setSelectedEmployees(updated);
    
    // Auto-update attendees input field
    setScheduleData(prev => ({
      ...prev,
      attendees: updated.join(', ')
    }));
  };

  const handleScheduleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const newMeeting = {
      title: scheduleData.title,
      date: scheduleData.date,
      time: scheduleData.time,
      duration: `${scheduleData.duration} min`,
      attendees: scheduleData.attendees || 'None specified',
      room: `lionix-${scheduleData.title.replace(/\s+/g, '-').toLowerCase()}-${Math.floor(Math.random() * 1000)}`
    };
    
    try {
      const response = await fetch('http://localhost:8080/api/meetings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMeeting)
      });
      
      if (response.ok) {
        setScheduleSuccess(true);
        setScheduleData({ title: '', date: '', time: '', duration: '60', attendees: '' });
        setSelectedEmployees([]);
        fetchMeetings(); // Refresh list
        
        setTimeout(() => {
          setScheduleSuccess(false);
          setActiveTab('upcoming');
        }, 2000);
      }
    } catch (error) {
      console.error("Error scheduling meeting:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteMeeting = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this meeting?")) return;
    setDeletingId(id);
    try {
      const response = await fetch(`http://localhost:8080/api/meetings/${id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        fetchMeetings(); // Refresh list
      } else {
        alert("Failed to cancel meeting.");
      }
    } catch (error) {
      console.error("Error deleting meeting:", error);
      alert("Network error. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  // If a meeting is currently active, render the video interface fullscreen-ish
  if (activeMeetingRoom) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="container-fluid p-0 d-flex flex-column"
        style={{ height: 'calc(100vh - 80px)' }}
      >
        <div className="bg-dark p-3 d-flex justify-content-between align-items-center border-bottom border-secondary border-opacity-25">
          <div className="d-flex align-items-center gap-3">
            <div className="spinner-grow spinner-grow-sm text-danger" role="status"></div>
            <h4 className="m-0 text-white fw-bold">Live Meeting: {activeMeetingRoom}</h4>
          </div>
          <button className="btn btn-danger rounded-pill px-4 fw-bold shadow" onClick={handleLeaveMeeting}>
            <i className="bi bi-telephone-x-fill me-2"></i> Leave Meeting
          </button>
        </div>
        <div className="flex-grow-1 bg-black position-relative">
          {/* Using Jitsi Meet as the Zoom-like embedded platform */}
          <iframe 
            src={`https://meet.jit.si/${activeMeetingRoom}`} 
            allow="camera; microphone; fullscreen; display-capture"
            style={{ width: '100%', height: '100%', border: 'none' }}
            title="Meeting Interface"
          ></iframe>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container-fluid py-4"
    >
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h2 className="fw-bolder m-0 display-6">Virtual <span className="text-primary">Meetings</span> (Employer)</h2>
          <p className="text-secondary m-0 mt-1">Schedule, manage, and host virtual conferences for your employees.</p>
        </div>
        <div className="d-flex bg-secondary bg-opacity-10 p-1 rounded-pill border border-secondary border-opacity-25">
          <button 
            className={`btn rounded-pill px-4 fw-medium transition ${activeTab === 'upcoming' ? 'btn-primary shadow' : 'btn-transparent text-secondary'}`}
            onClick={() => setActiveTab('upcoming')}
          >
            Upcoming
          </button>
          <button 
            className={`btn rounded-pill px-4 fw-medium transition ${activeTab === 'schedule' ? 'btn-primary shadow' : 'btn-transparent text-secondary'}`}
            onClick={() => setActiveTab('schedule')}
          >
            Schedule
          </button>
          <button 
            className={`btn rounded-pill px-4 fw-medium transition ${activeTab === 'history' ? 'btn-primary shadow' : 'btn-transparent text-secondary'}`}
            onClick={() => setActiveTab('history')}
          >
            History
          </button>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <AnimatePresence mode="wait">
            
            {/* UPCOMING MEETINGS TAB */}
            {activeTab === 'upcoming' && (
              <motion.div
                key="upcoming"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="glass-card p-4 border border-secondary border-opacity-25">
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h4 className="fw-bold m-0"><i className="bi bi-calendar-event me-2 text-primary"></i> Scheduled Meetings</h4>
                    <button className="btn btn-outline-primary btn-sm rounded-pill px-3" onClick={() => handleJoinMeeting(`lionix-instant-${Math.floor(Math.random() * 1000)}`)}>
                      <i className="bi bi-camera-video me-1"></i> Start Instant Meeting
                    </button>
                  </div>
                  
                  {isLoading ? (
                    <div className="text-center py-5">
                      <div className="spinner-border text-primary" role="status"></div>
                      <p className="text-secondary mt-2">Loading meetings...</p>
                    </div>
                  ) : upcomingMeetings.length === 0 ? (
                    <div className="text-center py-5">
                      <i className="bi bi-calendar-x fs-1 text-secondary mb-3"></i>
                      <h5 className="text-secondary">No upcoming meetings</h5>
                    </div>
                  ) : (
                    <div className="row g-4">
                      {upcomingMeetings.map((meeting) => (
                        <div key={meeting.id} className="col-md-6 col-lg-4">
                          <div className="card h-100 bg-dark border-secondary border-opacity-25 shadow-sm hover-primary transition">
                            <div className="card-body p-4 d-flex flex-column">
                              <div className="d-flex justify-content-between align-items-start mb-3">
                                <h5 className="fw-bold text-white mb-0">{meeting.title}</h5>
                                <span className="badge bg-primary bg-opacity-25 text-primary border border-primary border-opacity-25">Upcoming</span>
                              </div>
                              <div className="text-secondary mb-2 d-flex align-items-center gap-2">
                                <i className="bi bi-calendar3"></i> {meeting.date}
                              </div>
                              <div className="text-secondary mb-2 d-flex align-items-center gap-2">
                                <i className="bi bi-clock"></i> {meeting.time} <span className="text-muted small">({meeting.duration})</span>
                              </div>
                              <div className="text-muted small mb-4 overflow-hidden text-truncate" style={{ maxHeight: '20px' }}>
                                <i className="bi bi-people me-1"></i> Attendees: {meeting.attendees}
                              </div>
                              <div className="mt-auto d-flex gap-2">
                                <button className="btn btn-primary flex-grow-1 fw-bold rounded-pill" onClick={() => handleJoinMeeting(meeting.room)}>
                                  <i className="bi bi-camera-video-fill me-1"></i> Host
                                </button>
                                <button className="btn btn-outline-danger rounded-pill px-3" title="Cancel Meeting" onClick={() => handleDeleteMeeting(meeting.id)} disabled={deletingId === meeting.id}>
                                  {deletingId === meeting.id ? <span className="spinner-border spinner-border-sm"></span> : <i className="bi bi-trash3-fill"></i>}
                                </button>
                                <button className="btn btn-outline-secondary rounded-pill px-3" title="Copy Link" onClick={() => navigator.clipboard.writeText(`https://meet.jit.si/${meeting.room}`)}>
                                  <i className="bi bi-link-45deg"></i>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* SCHEDULE MEETING TAB */}
            {activeTab === 'schedule' && (
              <motion.div
                key="schedule"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="row">
                  <div className="col-lg-7 mb-4">
                    <div className="glass-card p-4 p-md-5 border border-secondary border-opacity-25 h-100">
                      <div className="text-center mb-4">
                        <div className="bg-primary bg-opacity-10 text-primary d-inline-flex p-3 rounded-circle mb-3">
                          <i className="bi bi-calendar-plus fs-2"></i>
                        </div>
                        <h3 className="fw-bold">Schedule a Meeting</h3>
                        <p className="text-secondary">Set up a new virtual conference room for employees.</p>
                      </div>

                      {scheduleSuccess && (
                        <div className="alert alert-success bg-success bg-opacity-10 border-success text-success text-center">
                          <i className="bi bi-check-circle-fill me-2"></i> Meeting scheduled successfully!
                        </div>
                      )}

                      <form onSubmit={handleScheduleSubmit}>
                        <div className="mb-3">
                          <label className="form-label text-secondary fw-bold small">Meeting Title *</label>
                          <input 
                            type="text" 
                            className="form-control bg-dark border-secondary text-light" 
                            required 
                            placeholder="e.g. Q3 Roadmap Planning"
                            value={scheduleData.title}
                            onChange={(e) => setScheduleData({...scheduleData, title: e.target.value})}
                          />
                        </div>
                        
                        <div className="row g-3 mb-3">
                          <div className="col-md-6">
                            <label className="form-label text-secondary fw-bold small">Date *</label>
                            <input 
                              type="date" 
                              className="form-control bg-dark border-secondary text-light" 
                              required 
                              value={scheduleData.date}
                              onChange={(e) => setScheduleData({...scheduleData, date: e.target.value})}
                            />
                          </div>
                          <div className="col-md-6">
                            <label className="form-label text-secondary fw-bold small">Time *</label>
                            <input 
                              type="time" 
                              className="form-control bg-dark border-secondary text-light" 
                              required 
                              value={scheduleData.time}
                              onChange={(e) => setScheduleData({...scheduleData, time: e.target.value})}
                            />
                          </div>
                        </div>

                        <div className="row g-3 mb-4">
                          <div className="col-md-6">
                            <label className="form-label text-secondary fw-bold small">Duration</label>
                            <select 
                              className="form-select bg-dark border-secondary text-light"
                              value={scheduleData.duration}
                              onChange={(e) => setScheduleData({...scheduleData, duration: e.target.value})}
                            >
                              <option value="15">15 Minutes</option>
                              <option value="30">30 Minutes</option>
                              <option value="45">45 Minutes</option>
                              <option value="60">1 Hour</option>
                              <option value="90">1.5 Hours</option>
                              <option value="120">2 Hours</option>
                            </select>
                          </div>
                          <div className="col-md-6">
                            <label className="form-label text-secondary fw-bold small">Attendees (Emails / Names)</label>
                            <input 
                              type="text" 
                              className="form-control bg-dark border-secondary text-light" 
                              placeholder="Comma separated emails or auto-selected"
                              value={scheduleData.attendees}
                              onChange={(e) => setScheduleData({...scheduleData, attendees: e.target.value})}
                            />
                          </div>
                        </div>

                        <button type="submit" className="btn btn-primary w-100 rounded-pill fw-bold py-2 shadow-sm" disabled={isSubmitting}>
                          {isSubmitting ? <span className="spinner-border spinner-border-sm"></span> : <><i className="bi bi-calendar-check me-2"></i> Schedule Meeting</>}
                        </button>
                      </form>
                    </div>
                  </div>

                  <div className="col-lg-5 mb-4">
                    <div className="glass-card p-4 border border-secondary border-opacity-25 h-100">
                      <h5 className="fw-bold mb-3"><i className="bi bi-people-fill me-2 text-primary"></i> Select Attendees</h5>
                      <p className="text-secondary small">Choose registered employees to invite to this meeting:</p>
                      
                      {isLoadingEmployees ? (
                        <div className="text-center py-4">
                          <div className="spinner-border spinner-border-sm text-primary" role="status"></div>
                          <p className="text-secondary small mt-2">Loading employees list...</p>
                        </div>
                      ) : employees.length === 0 ? (
                        <div className="text-center py-4 text-muted small">
                          No registered employees found.
                        </div>
                      ) : (
                        <div className="d-flex flex-column gap-2 overflow-auto" style={{ maxHeight: '350px' }}>
                          {employees.map(emp => {
                            const fullName = `${emp.firstName} ${emp.lastName}`;
                            const isChecked = selectedEmployees.includes(emp.email);
                            return (
                              <div 
                                key={emp.id} 
                                className={`d-flex align-items-center justify-content-between p-2 rounded transition cursor-pointer ${isChecked ? 'bg-primary bg-opacity-25 border border-primary border-opacity-25' : 'hover-bg border border-transparent'}`}
                                onClick={() => handleEmployeeToggle(emp.email)}
                                style={{ cursor: 'pointer' }}
                              >
                                <div className="d-flex align-items-center gap-2">
                                  <img 
                                    src={`https://ui-avatars.com/api/?name=${emp.firstName}+${emp.lastName}&background=random`} 
                                    alt={fullName} 
                                    className="rounded-circle" 
                                    width="28" 
                                    height="28" 
                                  />
                                  <div>
                                    <div className="text-white small fw-bold">{fullName}</div>
                                    <div className="text-muted small" style={{ fontSize: '0.75rem' }}>{emp.email} ({emp.role})</div>
                                  </div>
                                </div>
                                <div className="form-check m-0">
                                  <input 
                                    className="form-check-input" 
                                    type="checkbox" 
                                    checked={isChecked}
                                    onChange={() => {}} // Controlled by outer div click
                                    style={{ pointerEvents: 'none' }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* HISTORY TAB */}
            {activeTab === 'history' && (
              <motion.div
                key="history"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="glass-card p-4 border border-secondary border-opacity-25">
                  <h4 className="fw-bold mb-4"><i className="bi bi-clock-history me-2 text-primary"></i> Previous Meetings</h4>
                  
                  <div className="table-responsive">
                    <table className="table table-dark table-hover align-middle border-secondary">
                      <thead>
                        <tr>
                          <th className="text-secondary fw-medium pb-3 border-bottom border-secondary border-opacity-50">Meeting Title</th>
                          <th className="text-secondary fw-medium pb-3 border-bottom border-secondary border-opacity-50">Date & Time</th>
                          <th className="text-secondary fw-medium pb-3 border-bottom border-secondary border-opacity-50">Duration</th>
                          <th className="text-secondary fw-medium pb-3 border-bottom border-secondary border-opacity-50">Attendees</th>
                          <th className="text-secondary fw-medium pb-3 border-bottom border-secondary border-opacity-50 text-end">Action</th>
                        </tr>
                      </thead>
                      <tbody className="border-top-0">
                        {pastMeetings.map((meeting) => (
                          <tr key={meeting.id}>
                            <td className="py-3 fw-medium text-white">{meeting.title}</td>
                            <td className="py-3 text-secondary">{meeting.date} at {meeting.time}</td>
                            <td className="py-3 text-secondary">{meeting.duration}</td>
                            <td className="py-3 text-secondary small">
                              {meeting.attendees}
                            </td>
                            <td className="py-3 text-end">
                              <button className="btn btn-sm btn-outline-secondary rounded-pill px-3">View Details</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminMeetings;
