import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Link } from 'react-router-dom';

const data = [
  { name: 'Mon', hours: 7.5 },
  { name: 'Tue', hours: 8.2 },
  { name: 'Wed', hours: 8.0 },
  { name: 'Thu', hours: 9.1 },
  { name: 'Fri', hours: 8.5 },
  { name: 'Sat', hours: 2.0 },
  { name: 'Sun', hours: 0 },
];

const EmployeeDashboard = () => {
  const [upcomingMeetings, setUpcomingMeetings] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get logged in user details
    const userData = localStorage.getItem('user');
    let currentUser = null;
    if (userData) {
      currentUser = JSON.parse(userData);
      setUser(currentUser);
    }

    fetch('http://localhost:8080/api/meetings')
      .then(res => res.json())
      .then(data => {
        if (currentUser) {
          const email = currentUser.email || '';
          const firstName = currentUser.firstName || '';
          const lastName = currentUser.lastName || '';
          const fullName = `${firstName} ${lastName}`;

          // Filter meetings where the current user is an attendee
          const myMeetings = data.filter(meeting => {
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
          setUpcomingMeetings(myMeetings.slice(0, 3)); // show top 3 relevant meetings
        } else {
          setUpcomingMeetings(data.slice(0, 3));
        }
      })
      .catch(err => console.error("Failed to fetch dashboard meetings", err));
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container-fluid"
    >
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold m-0">Welcome back, <span className="text-gradient">{user ? user.firstName : 'Employee'}</span></h3>
          <p className="text-muted m-0">Here is what's happening today.</p>
        </div>
        <button className="custom-btn">
          <i className="bi bi-clock me-2"></i> Clock In
        </button>
      </div>

      {/* Stats Cards */}
      <div className="row g-4 mb-4">
        {[
          { title: 'Weekly Hours', value: '43.3h', icon: 'bi-stopwatch', color: 'primary' },
          { title: 'Leave Balance', value: '14 Days', icon: 'bi-calendar-check', color: 'success' },
          { title: 'Next Payout', value: '$3,200', icon: 'bi-cash', color: 'info' },
          { title: 'Open Tickets', value: '2', icon: 'bi-ticket-detailed', color: 'warning' },
        ].map((stat, i) => (
          <div key={i} className="col-md-3">
            <div className="glass-card p-4 d-flex align-items-center gap-3 h-100 group hover-primary transition">
              <div className={`bg-${stat.color} bg-opacity-10 text-${stat.color} p-3 rounded-circle d-flex align-items-center justify-content-center`} style={{ width: '60px', height: '60px' }}>
                <i className={`bi ${stat.icon} fs-3`}></i>
              </div>
              <div>
                <p className="text-muted m-0 small fw-bold text-uppercase">{stat.title}</p>
                <h4 className="fw-bold m-0">{stat.value}</h4>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        {/* Chart */}
        <div className="col-lg-8">
          <div className="glass-card p-4 h-100">
            <h5 className="fw-bold mb-4">Activity Overview</h5>
            <div style={{ height: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="var(--text-muted)" />
                  <YAxis stroke="var(--text-muted)" />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                  <Tooltip contentStyle={{backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-main)'}} />
                  <Area type="monotone" dataKey="hours" stroke="var(--primary)" fillOpacity={1} fill="url(#colorHours)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Upcoming Meetings & Tasks */}
        <div className="col-lg-4">
          <div className="glass-card p-4 h-100 d-flex flex-column gap-4">
            <div>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold m-0">Today's Meetings</h5>
              </div>
              <div className="d-flex flex-column gap-2">
                {upcomingMeetings.length === 0 ? (
                  <p className="text-muted small">No upcoming meetings.</p>
                ) : (
                  upcomingMeetings.map((meeting) => (
                    <div key={meeting.id} className="p-3 border rounded border-secondary border-start border-primary border-4 bg-transparent hover-primary transition d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="fw-bold mb-1">{meeting.title}</h6>
                        <p className="text-muted small m-0">
                          <i className="bi bi-calendar3 me-1"></i> {meeting.date} <i className="bi bi-clock ms-2 me-1"></i> {meeting.time}
                        </p>
                      </div>
                      <Link to="/employee-dashboard/meetings" state={{ joinRoom: meeting.room }} className="btn btn-outline-primary btn-sm rounded-pill px-3 fw-bold">
                        Join
                      </Link>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold m-0">Recent Announcements</h5>
              </div>
              <div className="p-3 rounded bg-primary bg-opacity-10 text-primary">
                <h6 className="fw-bold"><i className="bi bi-megaphone me-2"></i> Townhall Friday</h6>
                <p className="small m-0 mt-1 opacity-75">Don't forget the all-hands meeting this Friday at 4 PM.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EmployeeDashboard;
