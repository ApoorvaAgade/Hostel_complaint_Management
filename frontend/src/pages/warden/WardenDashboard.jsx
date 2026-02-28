import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import Navbar from '../../components/Navbar';
import API from '../../api/axios';
import './Warden.css';

const COLORS = ['#6c63ff', '#3b82f6', '#22c55e', '#ef4444', '#f59e0b'];

const WardenDashboard = () => {
  const [summary, setSummary] = useState({});
  const [byStatus, setByStatus] = useState([]);
  const [byCategory, setByCategory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      API.get('/analytics/summary'),
      API.get('/analytics/by-status'),
      API.get('/analytics/by-category'),
    ]).then(([sumRes, statusRes, catRes]) => {
      setSummary(sumRes.data);
      setByStatus(Object.entries(statusRes.data).map(([name, value]) => ({ name, value })));
      setByCategory(Object.entries(catRes.data).map(([name, value]) => ({ name, value })));
    }).catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1>Warden Dashboard</h1>
          <Link to="/warden/complaints" className="btn-primary">View All Complaints</Link>
        </div>

        {loading ? <div className="loading">Loading...</div> : (
          <>
            {/* Summary Cards */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>📋</div>
                <div className="stat-info">
                  <span className="stat-value">{summary.total || 0}</span>
                  <span className="stat-label">Total</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon" style={{ background: 'var(--warning-soft)', color: 'var(--warning)' }}>⏳</div>
                <div className="stat-info">
                  <span className="stat-value">{summary.pending || 0}</span>
                  <span className="stat-label">Pending</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon" style={{ background: 'var(--info-soft)', color: 'var(--info)' }}>🔧</div>
                <div className="stat-info">
                  <span className="stat-value">{summary.inProgress || 0}</span>
                  <span className="stat-label">In Progress</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>✅</div>
                <div className="stat-info">
                  <span className="stat-value">{summary.resolved || 0}</span>
                  <span className="stat-label">Resolved</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon" style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}>❌</div>
                <div className="stat-info">
                  <span className="stat-value">{summary.rejected || 0}</span>
                  <span className="stat-label">Rejected</span>
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="charts-grid">
              <div className="chart-card">
                <h3>Complaints by Status</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={byStatus}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {byStatus.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text-primary)' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="chart-legend">
                  {byStatus.map((item, i) => (
                    <div key={i} className="legend-item">
                      <span className="legend-dot" style={{ background: COLORS[i % COLORS.length] }} />
                      <span>{item.name}</span>
                      <span className="legend-value">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="chart-card">
                <h3>Complaints by Category</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={byCategory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                    <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text-primary)' }}
                    />
                    <Bar dataKey="value" fill="var(--accent)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default WardenDashboard;