import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const Attendance = () => {
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [logs, setLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Get real user from localStorage
  const userStr = localStorage.getItem('user');
  const userData = userStr ? JSON.parse(userStr) : null;
  
  const currentUser = {
    empId: userData?.userId ? `EMP-${userData.userId}` : 'EMP-001',
    employeeName: userData ? `${userData.firstName} ${userData.lastName}` : 'Guest User'
  };

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    fetchLogs();
    return () => clearInterval(timer);
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await fetch(`http://localhost:8080/api/attendance/employee/${currentUser.empId}`);
      const data = await res.json();
      setLogs(data);
      
      // Check if user is currently clocked in today
      const today = new Date().toISOString().split('T')[0];
      const todayLog = data.find(log => log.empId === currentUser.empId && log.date === today);
      if (todayLog && !todayLog.checkOut) {
        setIsClockedIn(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleClockInOut = () => {
    if (isClockedIn) {
      clockOut();
    } else {
      clockIn();
    }
  };

  const clockIn = () => {
    setIsLoading(true);
    
    const sendClockInRequest = async (lat, lng) => {
      const payload = {
        empId: currentUser.empId,
        employeeName: currentUser.employeeName,
        date: new Date().toISOString().split('T')[0],
        checkIn: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        latitude: lat,
        longitude: lng
      };

      try {
        const res = await fetch('http://localhost:8080/api/attendance/clock-in', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          setIsClockedIn(true);
          fetchLogs();
        } else {
          alert(await res.text());
        }
      } catch (err) {
        console.error(err);
        alert("Failed to connect to the server.");
      } finally {
        setIsLoading(false);
      }
    };

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          sendClockInRequest(position.coords.latitude.toString(), position.coords.longitude.toString());
        }, 
        (error) => {
          console.warn("Geolocation failed or denied. Proceeding with fallback.", error);
          sendClockInRequest("Unavailable", "Unavailable");
        }
      );
    } else {
      sendClockInRequest("Not Supported", "Not Supported");
    }
  };

  const clockOut = async () => {
    setIsLoading(true);
    const payload = {
      empId: currentUser.empId,
      date: new Date().toISOString().split('T')[0],
      checkOut: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    try {
      const res = await fetch('http://localhost:8080/api/attendance/clock-out', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        setIsClockedIn(false);
        fetchLogs();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const attendanceData = [
    { day: 'Mon', hours: 8 },
    { day: 'Tue', hours: 8.5 },
    { day: 'Wed', hours: 7.5 },
    { day: 'Thu', hours: 9 },
    { day: 'Fri', hours: 8 },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container-fluid"
    >
      <h3 className="mb-4 fw-bold">Attendance <span className="text-gradient">Management</span></h3>
      
      <div className="row g-4 mb-4">
        {/* Clock In/Out Card */}
        <div className="col-lg-4">
          <div className="glass-card p-4 h-100 d-flex flex-column align-items-center justify-content-center text-center">
            <h5 className="text-muted mb-3">Current Time</h5>
            <h2 className="display-4 fw-bold text-gradient mb-4">
              {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </h2>
            <button 
              className={`btn btn-lg w-100 rounded-pill ${isClockedIn ? 'btn-danger' : 'btn-success'}`}
              onClick={handleClockInOut}
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="spinner-border spinner-border-sm me-2"></span>
              ) : (
                <i className={`bi ${isClockedIn ? 'bi-box-arrow-right' : 'bi-box-arrow-in-right'} me-2`}></i>
              )}
              {isClockedIn ? 'Clock Out' : 'Clock In'}
            </button>
            <p className="text-muted mt-3 small">
              <i className="bi bi-geo-alt-fill me-1 text-success"></i> Live GPS Verification Active
            </p>
          </div>
        </div>

        {/* Weekly Stats Chart */}
        <div className="col-lg-8">
          <div className="glass-card p-4 h-100">
            <h5 className="mb-4 fw-bold">Weekly Hours</h5>
            <div style={{ height: '250px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                  <XAxis dataKey="day" stroke="var(--text-muted)" />
                  <YAxis stroke="var(--text-muted)" />
                  <Tooltip cursor={{fill: 'var(--glass-border)'}} contentStyle={{backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-main)'}} />
                  <Bar dataKey="hours" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="glass-card p-4">
        <h5 className="mb-4 fw-bold">My Personal Logs</h5>
        <div className="table-responsive">
          <table className="table table-hover table-borderless align-middle">
            <thead className="border-bottom border-secondary">
              <tr>
                <th className="text-muted">Emp ID</th>
                <th className="text-muted">Employee Name</th>
                <th className="text-muted">Date</th>
                <th className="text-muted">Check In</th>
                <th className="text-muted">Check Out</th>
                <th className="text-muted">Status</th>
                <th className="text-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {logs.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">No attendance logs found.</td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id}>
                    <td className="fw-medium">{log.empId}</td>
                    <td className="fw-medium">{log.employeeName}</td>
                    <td className="fw-medium">{log.date}</td>
                    <td>{log.checkIn || '-'}</td>
                    <td>{log.checkOut || '-'}</td>
                    <td>
                      <span className={`badge ${log.status === 'Present' ? 'bg-success' : 'bg-warning'} bg-opacity-10 text-${log.status === 'Present' ? 'success' : 'warning'} rounded-pill px-3`}>
                        {log.status}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-link text-primary"><i className="bi bi-eye"></i> View</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default Attendance;
