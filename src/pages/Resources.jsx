import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { HiBookOpen, HiSearch, HiPlus, HiX } from 'react-icons/hi';

const CATEGORIES = ['all', 'anxiety', 'meditation', 'sleep', 'stress', 'relationships', 'depression', 'wellbeing', 'loneliness'];

export default function Resources() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'admin';
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', category: 'anxiety', type: 'Article', description: '', author: '' });

  useEffect(() => {
    api.getResources().then(data => setResources(data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  const filtered = resources.filter(r => {
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) || r.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'all' || r.category === category;
    return matchSearch && matchCat;
  });

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const res = await api.createResource(formData);
      setResources(prev => [res, ...prev]);
      setFormData({ title: '', category: 'anxiety', type: 'Article', description: '', author: '' });
      setShowForm(false);
    } catch (err) { alert(err.message); }
  };

  const handleDelete = async (id) => {
    try { await api.deleteResource(id); setResources(prev => prev.filter(r => r._id !== id)); } catch (err) { alert(err.message); }
  };

  if (loading) return <div className="page"><div className="container"><div className="spinner-wrap"><div className="spinner"></div></div></div></div>;

  return (
    <div className="page" id="resources-page">
      <div className="container">
        <div className="page-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <h1><HiBookOpen style={{ color: 'var(--primary)', marginRight: 8, verticalAlign: 'middle' }} />Self-Help Resources</h1>
              <p>Explore articles, guided exercises, worksheets, and more — curated by mental health professionals</p>
            </div>
            {isAdmin && (
              <button className="btn btn-primary" onClick={() => setShowForm(!showForm)} id="add-resource-btn">
                {showForm ? <><HiX /> Cancel</> : <><HiPlus /> Add Resource</>}
              </button>
            )}
          </div>
        </div>

        {isAdmin && showForm && (
          <div className="card" style={{ marginBottom: 32, animation: 'fadeInUp 0.3s ease' }}>
            <h4 style={{ marginBottom: 16 }}>Add New Resource</h4>
            <form onSubmit={handleAdd} id="add-resource-form">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div className="form-group"><label className="form-label">Title</label><input className="form-input" placeholder="Resource title" value={formData.title} onChange={e => setFormData(p => ({...p, title: e.target.value}))} required /></div>
                <div className="form-group"><label className="form-label">Author</label><input className="form-input" placeholder="Author name" value={formData.author} onChange={e => setFormData(p => ({...p, author: e.target.value}))} required /></div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div className="form-group"><label className="form-label">Category</label>
                  <select className="form-select" value={formData.category} onChange={e => setFormData(p => ({...p, category: e.target.value}))}>
                    {CATEGORIES.filter(c => c !== 'all').map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
                  </select></div>
                <div className="form-group"><label className="form-label">Type</label>
                  <select className="form-select" value={formData.type} onChange={e => setFormData(p => ({...p, type: e.target.value}))}>
                    {['Article', 'Audio', 'Worksheet', 'Exercise', 'Video'].map(t => <option key={t}>{t}</option>)}
                  </select></div>
              </div>
              <div className="form-group"><label className="form-label">Description</label><textarea className="form-textarea" placeholder="Describe this resource..." value={formData.description} onChange={e => setFormData(p => ({...p, description: e.target.value}))} required /></div>
              <button type="submit" className="btn btn-primary">Save Resource</button>
            </form>
          </div>
        )}

        <div style={{ display: 'flex', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 250 }}>
            <HiSearch style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontSize: 18 }} />
            <input className="form-input" style={{ paddingLeft: 42 }} placeholder="Search resources..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>

        <div className="tabs">
          {CATEGORIES.map(c => (
            <button key={c} className={`tab ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
              {c === 'all' ? 'All' : c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
            {filtered.map((r, i) => (
              <div key={r._id} className="resource-card" style={{ animation: `fadeInUp 0.4s ease ${i * 0.05}s both` }}>
                <div className="resource-img" style={{ background: getGradient(r.category) }}>{r.icon}</div>
                <div className="resource-body">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <span className="badge badge-primary">{r.type}</span>
                    {isAdmin && <button onClick={() => handleDelete(r._id)} className="btn btn-sm btn-danger" style={{ padding: '4px 10px', fontSize: '0.78rem' }}>Remove</button>}
                  </div>
                  <h4>{r.title}</h4>
                  <p>{r.description}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>By {r.author}</span>
                    <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/resources/${r._id}`)}>Read More →</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">📚</div>
            <h3>No resources found</h3>
            <p>Try a different search term or category filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function getGradient(cat) {
  const gradients = {
    anxiety: 'linear-gradient(135deg, #EDE9FE, #DDD6FE)', meditation: 'linear-gradient(135deg, #CCFBF1, #99F6E4)',
    sleep: 'linear-gradient(135deg, #DBEAFE, #BFDBFE)', stress: 'linear-gradient(135deg, #FEF3C7, #FDE68A)',
    relationships: 'linear-gradient(135deg, #FCE7F3, #FBCFE8)', depression: 'linear-gradient(135deg, #DBEAFE, #BFDBFE)',
    wellbeing: 'linear-gradient(135deg, #D1FAE5, #A7F3D0)', loneliness: 'linear-gradient(135deg, #FFF7ED, #FED7AA)',
  };
  return gradients[cat] || 'linear-gradient(135deg, #EEEDFF, #DDD6FE)';
}
