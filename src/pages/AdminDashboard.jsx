import { useState, useEffect } from 'react';
import api from '../api';
import { HiUserGroup, HiBookOpen, HiCalendar, HiChat, HiTrendingUp, HiClock } from 'react-icons/hi';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [activity, setActivity] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.getAdminStats(),
      api.getAdminActivity(),
      api.getAdminUpcoming(),
    ])
      .then(([statsData, activityData, upcomingData]) => {
        setStats(statsData);
        setActivity(activityData);
        setUpcoming(upcomingData);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="page"><div className="container"><div className="spinner-wrap"><div className="spinner"></div></div></div></div>;
  }

  return (
    <div className="page" id="admin-dashboard">
      <div className="container">
        <div className="page-header">
          <h1>Admin Dashboard</h1>
          <p>Overview of platform activity and management tools</p>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'var(--primary-bg)', color: 'var(--primary)' }}><HiUserGroup /></div>
            <div><div className="stat-value">{stats?.activeStudents?.toLocaleString() || 0}</div><div className="stat-label">Active Students</div></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'var(--secondary-bg)', color: 'var(--secondary)' }}><HiBookOpen /></div>
            <div><div className="stat-value">{stats?.totalResources || 0}</div><div className="stat-label">Resources</div></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'var(--accent-bg)', color: 'var(--accent)' }}><HiCalendar /></div>
            <div><div className="stat-value">{stats?.sessionsThisWeek || 0}</div><div className="stat-label">Sessions This Week</div></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'var(--rose-bg)', color: 'var(--rose)' }}><HiChat /></div>
            <div><div className="stat-value">{stats?.supportGroups || 0}</div><div className="stat-label">Support Groups</div></div>
          </div>
        </div>

        {/* Recent Activity & Upcoming Sessions */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ marginBottom: 16 }}><HiTrendingUp style={{ color: 'var(--primary)', marginRight: 8 }} />Recent Activity</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {activity.length > 0 ? activity.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < activity.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: item.color, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.9rem' }}>{item.text}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.timeFormatted}</div>
                  </div>
                </div>
              )) : (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No recent activity</p>
              )}
            </div>
          </div>

          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ marginBottom: 16 }}><HiClock style={{ color: 'var(--secondary)', marginRight: 8 }} />Upcoming Sessions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {upcoming.length > 0 ? upcoming.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < upcoming.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-full)', background: 'var(--primary-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '0.85rem', flexShrink: 0 }}>
                    {s.avatar || s.therapist?.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>{s.therapist}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{s.patient} — {s.date}</div>
                  </div>
                  <span className={`badge ${s.patient === 'Available' ? 'badge-info' : 'badge-warning'}`}>
                    {s.patient === 'Available' ? 'Open' : 'Booked'}
                  </span>
                </div>
              )) : (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No upcoming sessions</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
