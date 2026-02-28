import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import API from '../../api/axios';
import './Warden.css';

const StatusBadge = ({ status }) => (
  <span className={`badge badge-${status.toLowerCase().replace('_', '-')}`}>
    {status.replace('_', ' ')}
  </span>
);

const WardenComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');

  useEffect(() => {
    API.get('/complaints')
      .then(res => {
        setComplaints(res.data);
        setFiltered(res.data);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = complaints;
    if (statusFilter !== 'ALL') result = result.filter(c => c.status === statusFilter);
    if (categoryFilter !== 'ALL') result = result.filter(c => c.category === categoryFilter);
    setFiltered(result);
  }, [statusFilter, categoryFilter, complaints]);

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1>All Complaints</h1>
          <span className="complaint-count">{filtered.length} complaints</span>
        </div>

        {/* Filters */}
        <div className="filters-bar">
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option value="ALL">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="RESOLVED">Resolved</option>
            <option value="REJECTED">Rejected</option>
          </select>
          <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
            <option value="ALL">All Categories</option>
            <option value="PLUMBING">Plumbing</option>
            <option value="ELECTRICAL">Electrical</option>
            <option value="CLEANING">Cleaning</option>
            <option value="WIFI">WiFi</option>
            <option value="FURNITURE">Furniture</option>
            <option value="MESS">Mess</option>
            <option value="SECURITY">Security</option>
            <option value="OTHER">Other</option>
          </select>
        </div>

        {loading ? (
          <div className="loading">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state"><p>No complaints found.</p></div>
        ) : (
          <div className="complaint-list">
            {filtered.map(c => (
              <Link to={`/warden/complaints/${c.id}`} key={c.id} className="complaint-card">
                <div className="complaint-card-left">
                  <span className="complaint-title">{c.title}</span>
                  <span className="complaint-meta">
                    {c.student?.name} • Room {c.student?.roomNumber} • {c.category} • {new Date(c.createdAt).toLocaleDateString()}
                  </span>
                  <span className="complaint-desc">{c.description.substring(0, 80)}...</span>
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
  );
};

export default WardenComplaints;