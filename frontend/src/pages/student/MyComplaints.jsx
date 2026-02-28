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

const MyComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/complaints/my')
      .then(res => setComplaints(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1>My Complaints</h1>
          <Link to="/student/raise" className="btn-primary">+ New Complaint</Link>
        </div>

        {loading ? (
          <div className="loading">Loading...</div>
        ) : complaints.length === 0 ? (
          <div className="empty-state">
            <p>You haven't raised any complaints yet.</p>
            <Link to="/student/raise" className="btn-primary">Raise Complaint</Link>
          </div>
        ) : (
          <div className="complaint-list">
            {complaints.map(c => (
              <Link to={`/student/complaints/${c.id}`} key={c.id} className="complaint-card">
                <div className="complaint-card-left">
                  <span className="complaint-title">{c.title}</span>
                  <span className="complaint-meta">
                    {c.category} • {new Date(c.createdAt).toLocaleDateString()}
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

export default MyComplaints;