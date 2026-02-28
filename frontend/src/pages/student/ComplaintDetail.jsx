import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import API from '../../api/axios';
import './Student.css';

const StatusBadge = ({ status }) => (
  <span className={`badge badge-${status.toLowerCase().replace('_', '-')}`}>
    {status.replace('_', ' ')}
  </span>
);

const ComplaintDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      API.get(`/complaints/${id}`),
      API.get(`/complaints/${id}/history`)
    ]).then(([compRes, histRes]) => {
      setComplaint(compRes.data);
      setHistory(histRes.data);
    }).catch(() => navigate('/student/complaints'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="page-wrapper"><Navbar /><div className="loading">Loading...</div></div>;
  if (!complaint) return null;

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="page-content">
        <button className="btn-back" onClick={() => navigate(-1)}>← Back</button>

        <div className="detail-card">
          <div className="detail-header">
            <div>
              <h2>{complaint.title}</h2>
              <span className="complaint-meta">
                {complaint.category} • {new Date(complaint.createdAt).toLocaleDateString()}
              </span>
            </div>
            <div className="detail-badges">
              <StatusBadge status={complaint.status} />
              <span className={`priority priority-${complaint.priority.toLowerCase()}`}>
                {complaint.priority}
              </span>
            </div>
          </div>

          <div className="detail-body">
            <h3>Description</h3>
            <p>{complaint.description}</p>
          </div>

          {complaint.wardenRemark && (
            <div className="warden-remark">
              <h3>Warden's Remark</h3>
              <p>{complaint.wardenRemark}</p>
            </div>
          )}
        </div>

        {history.length > 0 && (
          <div className="section">
            <h2 className="section-title">Status Timeline</h2>
            <div className="timeline">
              {history.map((h, i) => (
                <div className="timeline-item" key={h.id}>
                  <div className="timeline-dot" />
                  <div className="timeline-content">
                    <span className="timeline-status">
                      {h.oldStatus} → <strong>{h.newStatus}</strong>
                    </span>
                    {h.remark && <p className="timeline-remark">{h.remark}</p>}
                    <span className="timeline-date">
                      {new Date(h.changedAt).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComplaintDetail;