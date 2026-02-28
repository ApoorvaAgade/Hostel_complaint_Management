import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import API from '../../api/axios';
import './Student.css';

const StatusBadge = ({ status }) => (
  <span className={`badge badge-${status.toLowerCase().replace('_', '-')}`}>
    {status.replace('_', ' ')}
  </span>
);

const StudentDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/complaints/my')
      .then(res => setComplaints(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const total = complaints.length;
  const pending = complaints.filter(c => c.status === 'PENDING').length;
  const inProgress = complaints.filter(c => c.status === 'IN_PROGRESS').length;
  const resolved = complaints.filter(c => c.status === 'RESOLVED').length;

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1>My Dashboard</h1>
          <Link to="/student/raise" className="btn-primary">+ Raise Complaint</Link>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>📋</div>
            <div className="stat-info">
              <span className="stat-value">{total}</span>
              <span className="stat-label">Total Complaints</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'var(--warning-soft)', color: 'var(--warning)' }}>⏳</div>
            <div className="stat-info">
              <span className="stat-value">{pending}</span>
              <span className="stat-label">Pending</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'var(--info-soft)', color: 'var(--info)' }}>🔧</div>
            <div className="stat-info">
              <span className="stat-value">{inProgress}</span>
              <span className="stat-label">In Progress</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>✅</div>
            <div className="stat-info">
              <span className="stat-value">{resolved}</span>
              <span className="stat-label">Resolved</span>
            </div>
          </div>
        </div>

        <div className="section">
          <h2 className="section-title">Recent Complaints</h2>
          {loading ? (
            <div className="loading">Loading...</div>
          ) : complaints.length === 0 ? (
            <div className="empty-state">
              <p>No complaints yet.</p>
              <Link to="/student/raise" className="btn-primary">Raise your first complaint</Link>
            </div>
          ) : (
            <div className="complaint-list">
              {complaints.slice(0, 5).map(c => (
                <Link to={`/student/complaints/${c.id}`} key={c.id} className="complaint-card">
                  <div className="complaint-card-left">
                    <span className="complaint-title">{c.title}</span>
                    <span className="complaint-meta">{c.category} • {new Date(c.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="complaint-card-right">
                    <StatusBadge status={c.status} />
                    <span className={`priority priority-${c.priority.toLowerCase()}`}>{c.priority}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;