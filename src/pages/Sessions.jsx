import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { HiCalendar, HiClock, HiVideoCamera, HiPlus, HiX, HiCheck, HiStar, HiAcademicCap, HiGlobe, HiFilter, HiChat } from 'react-icons/hi';

const SITUATIONS = [
  { value: 'all', label: 'All Situations' },
  { value: 'exam-anxiety', label: '📝 Exam Anxiety' },
  { value: 'depression', label: '💙 Depression' },
  { value: 'stress', label: '😰 Stress & Burnout' },
  { value: 'relationship-issues', label: '💕 Relationship Issues' },
  { value: 'family-conflict', label: '👨‍👩‍👧 Family Conflict' },
  { value: 'loneliness', label: '🤝 Loneliness' },
  { value: 'sleep-issues', label: '😴 Sleep Issues' },
  { value: 'low-self-esteem', label: '🪞 Low Self-Esteem' },
  { value: 'career-confusion', label: '🎯 Career Confusion' },
  { value: 'panic-attacks', label: '⚡ Panic Attacks' },
];

export default function Sessions() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'admin';
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('all');
  const [situation, setSituation] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [expandedDoctor, setExpandedDoctor] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState('');
  const [formData, setFormData] = useState({ therapist: '', specialty: '', date: '', time: '', duration: '50 min' });

  useEffect(() => {
    api.getSessions().then(data => setSessions(data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  const filtered = sessions.filter(s => {
    const matchTab = tab === 'all' || s.status === tab;
    const matchSituation = situation === 'all' || (s.profile?.situations || []).includes(situation);
    return matchTab && matchSituation;
  });

  const handleBook = async (id) => {
    try {
      await api.bookSession(id);
      setSessions(prev => prev.map(s => s._id === id ? { ...s, status: 'upcoming', bookedBy: user._id } : s));
      const session = sessions.find(s => s._id === id);
      setBookingSuccess(`Session booked with ${session.therapist}! You can now connect.`);
      setTimeout(() => setBookingSuccess(''), 4000);
    } catch (err) { alert(err.message); }
  };

  const handleCancel = async (id) => {
    try {
      await api.cancelSession(id);
      setSessions(prev => prev.map(s => s._id === id ? { ...s, status: 'available', bookedBy: null } : s));
    } catch (err) { alert(err.message); }
  };

  const handleAddSession = async (e) => {
    e.preventDefault();
    try {
      const s = await api.createSession(formData);
      setSessions(prev => [...prev, s]);
      setFormData({ therapist: '', specialty: '', date: '', time: '', duration: '50 min' });
      setShowForm(false);
    } catch (err) { alert(err.message); }
  };

  const handleDeleteSession = async (id) => {
    try { await api.deleteSession(id); setSessions(prev => prev.filter(s => s._id !== id)); } catch (err) { alert(err.message); }
  };

  if (loading) return <div className="page"><div className="container"><div className="spinner-wrap"><div className="spinner"></div></div></div></div>;

  return (
    <div className="page" id="sessions-page">
      <div className="container">
        <div className="page-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <h1><HiCalendar style={{ color: 'var(--secondary)', marginRight: 8, verticalAlign: 'middle' }} />
                {isAdmin ? 'Manage Counseling Sessions' : 'Therapy Sessions'}
              </h1>
              <p>{isAdmin ? 'Create, manage, and monitor sessions' : 'Find a counselor based on your situation and book a session'}</p>
            </div>
            {isAdmin && (
              <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                {showForm ? <><HiX /> Cancel</> : <><HiPlus /> Add Session</>}
              </button>
            )}
          </div>
        </div>

        {bookingSuccess && <div className="alert alert-success"><HiCheck /> {bookingSuccess}</div>}

        {isAdmin && showForm && (
          <div className="card" style={{ marginBottom: 24, animation: 'fadeInUp 0.3s ease' }}>
            <h4 style={{ marginBottom: 16 }}>Create New Session</h4>
            <form onSubmit={handleAddSession}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div className="form-group"><label className="form-label">Therapist Name</label><input className="form-input" placeholder="Dr. Name" value={formData.therapist} onChange={e => setFormData(p => ({...p, therapist: e.target.value}))} required /></div>
                <div className="form-group"><label className="form-label">Specialty</label><input className="form-input" placeholder="e.g., Anxiety & Stress" value={formData.specialty} onChange={e => setFormData(p => ({...p, specialty: e.target.value}))} required /></div>
                <div className="form-group"><label className="form-label">Date</label><input className="form-input" type="date" value={formData.date} onChange={e => setFormData(p => ({...p, date: e.target.value}))} required /></div>
                <div className="form-group"><label className="form-label">Time</label><input className="form-input" type="time" value={formData.time} onChange={e => setFormData(p => ({...p, time: e.target.value}))} required /></div>
              </div>
              <button type="submit" className="btn btn-primary">Create Session</button>
            </form>
          </div>
        )}

        {/* Situation filter */}
        {!isAdmin && (
          <div className="situation-filter">
            <div className="situation-filter-label"><HiFilter /> Find a counselor for:</div>
            <div className="situation-tags">
              {SITUATIONS.map(s => (
                <button key={s.value} className={`situation-tag ${situation === s.value ? 'active' : ''}`} onClick={() => setSituation(s.value)}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="tabs">
          {['all', 'available', 'upcoming', 'completed'].map(t => (
            <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
              {t === 'all' ? 'All Sessions' : t.charAt(0).toUpperCase() + t.slice(1)}
              {t !== 'all' && ` (${sessions.filter(s => s.status === t).length})`}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {filtered.map((s, i) => (
              <div key={s._id} className="session-card-enhanced" style={{ animation: `fadeInUp 0.4s ease ${i * 0.05}s both` }}>
                <div className="session-card-main">
                  <div className="session-avatar-lg">{s.avatar}</div>
                  <div className="session-info-enhanced">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <h4>{s.therapist}</h4>
                      {s.profile?.rating && (
                        <span className="doctor-rating"><HiStar /> {s.profile.rating}</span>
                      )}
                    </div>
                    <div className="session-role">{s.specialty}</div>
                    {s.profile && (
                      <div className="doctor-badges">
                        {s.profile.qualification && <span className="doctor-badge"><HiAcademicCap /> {s.profile.qualification.split(',')[0]}</span>}
                        {s.profile.experience && <span className="doctor-badge"><HiClock /> {s.profile.experience}</span>}
                        {s.profile.languages && <span className="doctor-badge"><HiGlobe /> {s.profile.languages.join(', ')}</span>}
                      </div>
                    )}
                    <div className="session-meta">
                      <span className="session-meta-item"><HiCalendar /> {s.date}</span>
                      <span className="session-meta-item"><HiClock /> {s.time} ({s.duration})</span>
                      <span className="session-meta-item"><HiVideoCamera /> {s.type}</span>
                      {s.profile?.sessionsCompleted && <span className="session-meta-item">✅ {s.profile.sessionsCompleted} sessions done</span>}
                    </div>

                    {/* Expand for more info */}
                    {expandedDoctor === s._id && s.profile?.about && (
                      <div className="doctor-expanded" style={{ animation: 'fadeInUp 0.3s ease' }}>
                        <p className="doctor-about">{s.profile.about}</p>
                        {s.profile.situations && (
                          <div className="doctor-situations">
                            <strong>Helps with: </strong>
                            {s.profile.situations.map(sit => (
                              <span key={sit} className="situation-chip">{sit.replace(/-/g, ' ')}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    <button className="btn btn-ghost btn-sm" onClick={() => setExpandedDoctor(expandedDoctor === s._id ? null : s._id)} style={{ marginTop: 8 }}>
                      {expandedDoctor === s._id ? 'Show Less ↑' : 'View Full Profile ↓'}
                    </button>
                  </div>

                  <div className="session-actions-enhanced">
                    <span className={`badge badge-${s.status === 'upcoming' ? 'warning' : s.status === 'completed' ? 'success' : 'info'}`}>
                      {s.status}
                    </span>
                    {!isAdmin && s.status === 'available' && (
                      <button className="btn btn-primary btn-sm" onClick={() => handleBook(s._id)}>Book Session</button>
                    )}
                    {!isAdmin && s.status === 'upcoming' && (
                      <>
                        <button className="btn btn-primary btn-sm" onClick={() => navigate(`/consultation/${s._id}`)}>
                          <HiChat /> Connect
                        </button>
                        <button className="btn btn-ghost btn-sm" onClick={() => handleCancel(s._id)}>Cancel</button>
                      </>
                    )}
                    {isAdmin && (
                      <button className="btn btn-danger btn-sm" onClick={() => handleDeleteSession(s._id)}>Remove</button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">📅</div>
            <h3>No sessions found</h3>
            <p>{situation !== 'all' ? 'Try selecting a different situation or check "All Situations".' : 'Check back later for available therapy sessions.'}</p>
          </div>
        )}
      </div>
    </div>
  );
}
