import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import API from '../../api/axios';
import './Warden.css';

const StatusBadge = ({ status }) => (
  <span className={`badge badge-${status.toLowerCase().replace('_', '-')}`}>
    {status.replace('_', ' ')}
  </span>
);

const WardenComplaintDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ status: '', remark: '' });
  const [updating, setUpdating] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      API.get(`/complaints/${id}`),
      API.get(`/complaints/${id}/history`)
    ]).then(([compRes, histRes]) => {
      setComplaint(compRes.data);
      setHistory(histRes.data);
      setForm({ status: compRes.data.status, remark: '' });
    }).catch(() => navigate('/warden/complaints'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setUpdating(true);
    setError('');
    setSuccess('');
    try {
      const res = await API.patch(`/complaints/${id}/status`, form);
      setComplaint(res.data);
      setSuccess('Status updated successfully!');
      // Refresh history
      const histRes = await API.get(`/complaints/${id}/history`);
      setHistory(histRes.data);
    } catch {
      setError('Failed to update status.');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="page-wrapper"><Navbar /><div className="loading">Loading...</div></div>;
  if (!complaint) return null;

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="page-content">
        <button className="btn-back" onClick={() => navigate(-1)}>← Back</button>

        <div className="warden-detail-grid">
          {/* Left — Complaint Info */}
          <div>
            <div className="detail-card">
              <div className="detail-header">
                <div>
                  <h2>{complaint.title}</h2>
                  <span className="complaint-meta">
                    {complaint.student?.name} • Room {complaint.student?.roomNumber}
                  </span>
                  <span className="complaint-meta" style={{ display: 'block', marginTop: 4 }}>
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
                <div className="warden-remark" style={{ marginTop: 20 }}>
                  <h3>Current Remark</h3>
                  <p>{complaint.wardenRemark}</p>
                </div>
              )}
            </div>

            {/* Timeline */}
            {history.length > 0 && (
              <div className="section">
                <h2 className="section-title">Status Timeline</h2>
                <div className="timeline">
                  {history.map((h) => (
                    <div className="timeline-item" key={h.id}>
                      <div className="timeline-dot" />
                      <div className="timeline-content">
                        <span className="timeline-status">
                          {h.oldStatus} → <strong>{h.newStatus}</strong>
                        </span>
                        {h.remark && <p className="timeline-remark">{h.remark}</p>}
                        <span className="timeline-date">{new Date(h.changedAt).toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right — Update Status */}
          <div>
            <div className="update-card">
              <h3>Update Status</h3>

              {success && <div className="form-success">{success}</div>}
              {error && <div className="form-error">{error}</div>}

              <form onSubmit={handleUpdate} className="update-form">
                <div className="form-group">
                  <label>New Status</label>
                  <select
                    value={form.status}
                    onChange={e => setForm({ ...form, status: e.target.value })}
                  >
                    <option value="PENDING">Pending</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="RESOLVED">Resolved</option>
                    <option value="REJECTED">Rejected</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Remark</label>
                  <textarea
                    rows={4}
                    placeholder="Add a remark or note..."
                    value={form.remark}
                    onChange={e => setForm({ ...form, remark: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn-primary" disabled={updating}>
                  {updating ? 'Updating...' : 'Update Status'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WardenComplaintDetail;