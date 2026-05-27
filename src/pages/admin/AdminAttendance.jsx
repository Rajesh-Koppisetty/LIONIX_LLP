import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';

const attendanceStats = [
  { day: 'Mon', Present: 115, Absent: 5, OnLeave: 4 },
  { day: 'Tue', Present: 120, Absent: 2, OnLeave: 2 },
  { day: 'Wed', Present: 118, Absent: 3, OnLeave: 3 },
  { day: 'Thu', Present: 116, Absent: 4, OnLeave: 4 },
  { day: 'Fri', Present: 110, Absent: 8, OnLeave: 6 },
];

const AdminAttendance = () => {
  const [filter, setFilter] = useState('All');
  const [logsData, setLogsData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8080/api/attendance')
      .then(res => res.json())
      .then(data => {
        setLogsData(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error(err);
        setIsLoading(false);
      });
  }, []);

  const filteredLogs = filter === 'All' ? logsData : logsData.filter(log => log.status === filter);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold m-0">Attendance Control</h3>
          <p className="text-muted m-0">Monitor company-wide attendance and working hours.</p>
        </div>
        <button className="btn btn-outline-secondary"><i className="bi bi-download me-2"></i> Export Timesheets</button>
      </div>

      {/* Chart Section */}
      <div className="glass-card p-4 mb-4">
        <h5 className="fw-bold mb-4">Weekly Attendance Trends</h5>
        <div style={{ height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={attendanceStats} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
              <XAxis dataKey="day" stroke="var(--text-muted)" />
              <YAxis stroke="var(--text-muted)" />
              <Tooltip contentStyle={{backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-main)'}} cursor={{fill: 'var(--border-color)', opacity: 0.4}} />
              <Legend />
              <Bar dataKey="Present" stackId="a" fill="var(--success)" radius={[0, 0, 4, 4]} />
              <Bar dataKey="OnLeave" stackId="a" fill="var(--warning)" />
              <Bar dataKey="Absent" stackId="a" fill="var(--danger)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Daily Logs Table */}
      <div className="glass-card p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5 className="fw-bold m-0">Live Organization Logs</h5>
          <div className="d-flex gap-2">
            {['All', 'Present', 'Late', 'On Leave', 'Absent'].map(status => (
              <button 
                key={status} 
                className={`btn btn-sm rounded-pill ${filter === status ? 'btn-primary' : 'btn-outline-secondary'}`}
                onClick={() => setFilter(status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="text-muted">
              <tr>
                <th>Emp ID</th>
                <th>Employee Name</th>
                <th>Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">
                    <div className="spinner-border spinner-border-sm me-2" role="status"></div> Loading live attendance...
                  </td>
                </tr>
              ) : filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">No records found.</td>
                </tr>
              ) : (
                filteredLogs.map(log => (
                  <tr key={log.id}>
                    <td className="fw-bold text-primary">{log.empId}</td>
                    <td className="fw-medium">{log.employeeName}</td>
                    <td>{log.date}</td>
                    <td>{log.checkIn || '-'}</td>
                    <td>{log.checkOut || '-'}</td>
                    <td>
                      <span className={`badge ${log.status === 'Present' ? 'bg-success' : log.status === 'Late' ? 'bg-warning' : log.status === 'On Leave' ? 'bg-info' : 'bg-danger'}`}>
                        {log.status}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-link text-primary"><i className="bi bi-pencil-square"></i> Edit</button>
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

export default AdminAttendance;
