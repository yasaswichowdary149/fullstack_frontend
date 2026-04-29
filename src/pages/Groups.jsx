import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { HiUserGroup, HiChat, HiUsers, HiPlus, HiX, HiCheck } from 'react-icons/hi';

export default function Groups() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [joinMsg, setJoinMsg] = useState('');
  const [formData, setFormData] = useState({ name: '', desc: '', category: '', schedule: '' });

  // Forum state
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [newPost, setNewPost] = useState('');
  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(false);

  useEffect(() => {
    api.getGroups()
      .then(data => setGroups(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleJoin = async (id) => {
    try {
      const updated = await api.joinGroup(id);
      setGroups(prev => prev.map(g => g._id === id ? updated : g));
      if (updated.joined) {
        const group = groups.find(g => g._id === id);
        setJoinMsg(`You joined "${group.name}"! 🎉`);
        setTimeout(() => setJoinMsg(''), 3000);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleAddGroup = async (e) => {
    e.preventDefault();
    try {
      const newGroup = await api.createGroup(formData);
      setGroups(prev => [newGroup, ...prev]);
      setFormData({ name: '', desc: '', category: '', schedule: '' });
      setShowForm(false);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteGroup = async (id) => {
    try {
      await api.deleteGroup(id);
      setGroups(prev => prev.filter(g => g._id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  const openForum = async (groupId) => {
    setSelectedGroup(groupId);
    setLoadingPosts(true);
    try {
      const data = await api.getGroupPosts(groupId);
      setPosts(data);
    } catch (err) {
      console.error(err);
      setPosts([]);
    } finally {
      setLoadingPosts(false);
    }
  };

  const handleAddPost = async (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;
    try {
      const post = await api.addGroupPost(selectedGroup, newPost);
      setPosts(prev => [post, ...prev]);
      setNewPost('');
    } catch (err) {
      alert(err.message);
    }
  };

  // Format time for posts
  const formatTime = (timeStr) => {
    if (!timeStr) return '';
    const diff = Date.now() - new Date(timeStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins} min ago`;
    if (mins < 1440) return `${Math.floor(mins / 60)} hours ago`;
    return `${Math.floor(mins / 1440)} days ago`;
  };

  if (loading) {
    return <div className="page"><div className="container"><div className="spinner-wrap"><div className="spinner"></div></div></div></div>;
  }

  // Forum view
  if (selectedGroup) {
    const group = groups.find(g => g._id === selectedGroup);
    return (
      <div className="page" id="forum-page">
        <div className="container" style={{ maxWidth: 800 }}>
          <button className="btn btn-ghost" onClick={() => setSelectedGroup(null)} style={{ marginBottom: 16 }}>← Back to Groups</button>
          <div className="card" style={{ marginBottom: 24, padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h2><HiChat style={{ color: 'var(--primary)', marginRight: 8 }} />{group?.name}</h2>
                <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>{group?.desc}</p>
              </div>
              <span className="badge badge-primary">{group?.memberCount || 0} members</span>
            </div>
          </div>

          <form onSubmit={handleAddPost} style={{ marginBottom: 24 }}>
            <textarea className="form-textarea" placeholder="Share something with the group..." value={newPost} onChange={e => setNewPost(e.target.value)} rows={3} id="forum-post-input" />
            <button type="submit" className="btn btn-primary btn-sm" style={{ marginTop: 8 }} id="forum-post-btn" disabled={!newPost.trim()}>Post to Group</button>
          </form>

          {loadingPosts ? (
            <div className="spinner-wrap"><div className="spinner"></div></div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {posts.length > 0 ? posts.map((post, i) => (
                <div key={post.id} className="card card-flat" style={{ padding: 20, animation: `fadeInUp 0.3s ease ${i * 0.05}s both` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <strong style={{ color: 'var(--primary)' }}>{post.author}</strong>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{formatTime(post.time)}</span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>{post.text}</p>
                  <div style={{ marginTop: 8, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    <HiChat style={{ verticalAlign: 'middle', marginRight: 4 }} /> {post.replies} replies
                  </div>
                </div>
              )) : (
                <div className="empty-state">
                  <div className="empty-state-icon">💬</div>
                  <h3>No posts yet</h3>
                  <p>Be the first to share something with the group!</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="page" id="groups-page">
      <div className="container">
        <div className="page-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <h1><HiUserGroup style={{ color: 'var(--accent)', marginRight: 8, verticalAlign: 'middle' }} />Support Groups</h1>
              <p>{isAdmin ? 'Create and manage peer support groups' : 'Join peer support communities and connect with fellow students'}</p>
            </div>
            {isAdmin && (
              <button className="btn btn-primary" onClick={() => setShowForm(!showForm)} id="add-group-btn">
                {showForm ? <><HiX /> Cancel</> : <><HiPlus /> Create Group</>}
              </button>
            )}
          </div>
        </div>

        {joinMsg && <div className="alert alert-success"><HiCheck /> {joinMsg}</div>}

        {isAdmin && showForm && (
          <div className="card" style={{ marginBottom: 24, animation: 'fadeInUp 0.3s ease' }}>
            <h4 style={{ marginBottom: 16 }}>Create New Support Group</h4>
            <form onSubmit={handleAddGroup} id="add-group-form">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div className="form-group"><label className="form-label">Group Name</label><input className="form-input" placeholder="e.g., Anxiety Support Circle" value={formData.name} onChange={e => setFormData(p => ({...p, name: e.target.value}))} required /></div>
                <div className="form-group"><label className="form-label">Category</label><input className="form-input" placeholder="e.g., Anxiety" value={formData.category} onChange={e => setFormData(p => ({...p, category: e.target.value}))} required /></div>
              </div>
              <div className="form-group"><label className="form-label">Description</label><textarea className="form-textarea" placeholder="Describe the group's purpose..." value={formData.desc} onChange={e => setFormData(p => ({...p, desc: e.target.value}))} required /></div>
              <div className="form-group"><label className="form-label">Schedule</label><input className="form-input" placeholder="e.g., Mondays 6 PM" value={formData.schedule} onChange={e => setFormData(p => ({...p, schedule: e.target.value}))} required /></div>
              <button type="submit" className="btn btn-primary" id="save-group-btn">Create Group</button>
            </form>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
          {groups.map((g, i) => (
            <div key={g._id} className="forum-card" style={{ animation: `fadeInUp 0.4s ease ${i * 0.05}s both` }} onClick={() => !isAdmin && g.joined && openForum(g._id)}>
              <div className="forum-header">
                <span className="badge" style={{ background: g.color }}>{g.category}</span>
                {g.joined && <span className="badge badge-success"><HiCheck /> Joined</span>}
              </div>
              <h4>{g.name}</h4>
              <p>{g.desc}</p>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 12 }}>📅 {g.schedule}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="forum-stats">
                  <span className="forum-stat"><HiUsers /> {g.memberCount || 0} members</span>
                  <span className="forum-stat"><HiChat /> {g.postCount || 0} posts</span>
                </div>
                {isAdmin ? (
                  <button className="btn btn-danger btn-sm" onClick={(e) => { e.stopPropagation(); handleDeleteGroup(g._id); }}>Remove</button>
                ) : (
                  <button className={`btn btn-sm ${g.joined ? 'btn-ghost' : 'btn-primary'}`} onClick={(e) => { e.stopPropagation(); handleJoin(g._id); }}>
                    {g.joined ? 'Leave' : 'Join Group'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
