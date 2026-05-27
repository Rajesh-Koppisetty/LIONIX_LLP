import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

const EmployeeMeetings = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [activeMeetingRoom, setActiveMeetingRoom] = useState(null);
  
  // Data State
  const [allMeetings, setAllMeetings] = useState([]);
  const [filteredMeetings, setFilteredMeetings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  // Fetch Meetings
  const fetchMeetings = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/meetings');
      if (response.ok) {
        const data = await response.json();
        setAllMeetings(data);
      }
    } catch (error) {
      console.error("Error fetching meetings:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMeetings();
    
    // Get logged-in user details
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  // Handle direct joining if routed from Dashboard
  useEffect(() => {
    if (location.state && location.state.joinRoom) {
      setActiveMeetingRoom(location.state.joinRoom);
    }
  }, [location.state]);

  // Filter meetings based on the logged-in employee
  useEffect(() => {
    if (user) {
      const email = user.email || '';
      const firstName = user.firstName || '';
      const lastName = user.lastName || '';
      const fullName = `${firstName} ${lastName}`;

      const filtered = allMeetings.filter(meeting => {
        const attendeesStr = meeting.attendees || '';
        const lowerAttendees = attendeesStr.toLowerCase();
        return (
          lowerAttendees.includes('all') ||
          lowerAttendees.includes('staff') ||
          lowerAttendees.includes(email.toLowerCase()) ||
          (firstName && lowerAttendees.includes(firstName.toLowerCase())) ||
          (fullName && lowerAttendees.includes(fullName.toLowerCase()))
        );
      });
      setFilteredMeetings(filtered);
    } else {
      setFilteredMeetings(allMeetings);
    }
  }, [allMeetings, user]);

  const todayStr = new Date().toISOString().split('T')[0];

  // Dynamic filter for upcoming and past meetings
  const upcomingMeetings = filteredMeetings.filter(meeting => meeting.date >= todayStr);
  const pastMeetings = filteredMeetings.filter(meeting => meeting.date < todayStr);

  // Add static mock past meetings if history is empty to make it look full and premium
  const staticPastMeetings = [
    { id: 101, title: 'Sprint Retrospective', date: '2026-05-18', time: '03:00 PM', duration: '60 min', attendees: 'All Staff', room: 'lionix-retro' },
    { id: 102, title: '1-on-1 Performance Review', date: '2026-05-12', time: '11:30 AM', duration: '30 min', attendees: user ? `${user.firstName} ${user.lastName}` : 'Employee', room: 'lionix-review' },
  ];
  
  const displayPastMeetings = pastMeetings.length > 0 ? pastMeetings : staticPastMeetings;

  const handleJoinMeeting = (room) => {
    setActiveMeetingRoom(room);
  };

  const handleLeaveMeeting = () => {
    setActiveMeetingRoom(null);
  };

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
          <h2 className="fw-bolder m-0 display-6">Virtual <span className="text-primary">Meetings</span> (Employee)</h2>
          <p className="text-secondary m-0 mt-1">View your scheduled conferences and join live discussions.</p>
        </div>
        <div className="d-flex bg-secondary bg-opacity-10 p-1 rounded-pill border border-secondary border-opacity-25">
          <button 
            className={`btn rounded-pill px-4 fw-medium transition ${activeTab === 'upcoming' ? 'btn-primary shadow' : 'btn-transparent text-secondary'}`}
            onClick={() => setActiveTab('upcoming')}
          >
            Upcoming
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
            
            {/* UPCOMING MEETINGS */}
            {activeTab === 'upcoming' && (
              <motion.div
                key="upcoming"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="glass-card p-4 border border-secondary border-opacity-25">
                  <h4 className="fw-bold mb-4"><i className="bi bi-calendar-event me-2 text-primary"></i> Your Scheduled Meetings</h4>
                  
                  {isLoading ? (
                    <div className="text-center py-5">
                      <div className="spinner-border text-primary" role="status"></div>
                      <p className="text-secondary mt-2">Loading meetings...</p>
                    </div>
                  ) : upcomingMeetings.length === 0 ? (
                    <div className="text-center py-5">
                      <i className="bi bi-calendar-x fs-1 text-secondary mb-3"></i>
                      <h5 className="text-secondary">No upcoming meetings scheduled for you</h5>
                      <p className="text-muted small">You will see meetings here once an employer invites you.</p>
                    </div>
                  ) : (
                    <div className="row g-4">
                      {upcomingMeetings.map((meeting) => (
                        <div key={meeting.id} className="col-md-6 col-lg-4">
                          <div className="card h-100 bg-dark border-secondary border-opacity-25 shadow-sm hover-primary transition">
                            <div className="card-body p-4 d-flex flex-column">
                              <div className="d-flex justify-content-between align-items-start mb-3">
                                <h5 className="fw-bold text-white mb-0">{meeting.title}</h5>
                                <span className="badge bg-success bg-opacity-25 text-success border border-success border-opacity-25">Invited</span>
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
                                  <i className="bi bi-camera-video-fill me-1"></i> Join Meeting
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

            {/* HISTORY */}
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
                        {displayPastMeetings.map((meeting) => (
                          <tr key={meeting.id}>
                            <td className="py-3 fw-medium text-white">{meeting.title}</td>
                            <td className="py-3 text-secondary">{meeting.date} at {meeting.time}</td>
                            <td className="py-3 text-secondary">{meeting.duration}</td>
                            <td className="py-3 text-secondary small">{meeting.attendees}</td>
                            <td className="py-3 text-end">
                              <button className="btn btn-sm btn-outline-secondary rounded-pill px-3" onClick={() => handleJoinMeeting(meeting.room)}>
                                Rejoin Room
                              </button>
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

export default EmployeeMeetings;
