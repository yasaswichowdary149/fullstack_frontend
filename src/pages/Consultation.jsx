import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { HiArrowLeft, HiVideoCamera, HiPhone, HiChat, HiClipboardList, HiLightBulb, HiPaperAirplane, HiX, HiStar, HiShieldCheck, HiClock, HiGlobe, HiAcademicCap } from 'react-icons/hi';

export default function Consultation() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [consultation, setConsultation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('chat');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [callActive, setCallActive] = useState(null); // 'video' | 'voice' | null
  const [callTimer, setCallTimer] = useState(0);
  const [showPrescription, setShowPrescription] = useState(false);
  const chatEndRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const init = async () => {
      try {
        let data;
        try {
          data = await api.getConsultation(sessionId);
        } catch {
          data = await api.startConsultation(sessionId);
        }
        setConsultation(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [sessionId]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [consultation?.messages]);

  useEffect(() => {
    if (callActive) {
      timerRef.current = setInterval(() => setCallTimer(t => t + 1), 1000);
    } else {
      clearInterval(timerRef.current);
      setCallTimer(0);
    }
    return () => clearInterval(timerRef.current);
  }, [callActive]);

  const formatTimer = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim() || sending) return;
    setSending(true);
    try {
      const { userMessage, therapistResponse } = await api.sendMessage(sessionId, message);
      setConsultation(prev => ({
        ...prev,
        messages: [...(prev.messages || []), userMessage, therapistResponse]
      }));
      setMessage('');
    } catch (err) {
      alert(err.message);
    } finally {
      setSending(false);
    }
  };

  const handleStartCall = async (type) => {
    try {
      await api.startCall(sessionId, type);
      setCallActive(type);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEndCall = () => {
    setCallActive(null);
  };

  const handleGetPrescription = async () => {
    try {
      const rx = await api.getPrescription(sessionId);
      setConsultation(prev => ({ ...prev, prescription: rx }));
      setShowPrescription(true);
      setActiveTab('prescription');
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return <div className="page"><div className="container"><div className="spinner-wrap"><div className="spinner"></div></div></div></div>;
  }

  if (!consultation) {
    return (
      <div className="page"><div className="container">
        <button className="btn btn-ghost" onClick={() => navigate('/sessions')}><HiArrowLeft /> Back to Sessions</button>
        <div className="empty-state"><h3>Consultation not found</h3><p>Please book a session first.</p></div>
      </div></div>
    );
  }

  const profile = consultation.profile || {};

  return (
    <div className="page" id="consultation-page">
      {/* Call overlay */}
      {callActive && (
        <div className="call-overlay">
          <div className="call-container">
            <div className="call-avatar-lg">{consultation.therapist?.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
            <h2>{consultation.therapist}</h2>
            <p className="call-type">{callActive === 'video' ? '📹 Video Call' : '📞 Voice Call'}</p>
            <div className="call-timer">{formatTimer(callTimer)}</div>
            <div className="call-status">Connected</div>
            {callActive === 'video' && (
              <div className="call-video-grid">
                <div className="call-video-panel doctor">
                  <div className="call-video-avatar">{consultation.therapist?.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
                  <span>{consultation.therapist}</span>
                </div>
                <div className="call-video-panel self">
                  <div className="call-video-avatar">{user?.name?.charAt(0)}</div>
                  <span>You</span>
                </div>
              </div>
            )}
            <div className="call-actions">
              <button className="call-btn end" onClick={handleEndCall}><HiX /> End Call</button>
            </div>
          </div>
        </div>
      )}

      <div className="container">
        <button className="btn btn-ghost" onClick={() => navigate('/sessions')} style={{ marginBottom: 16 }}>
          <HiArrowLeft /> Back to Sessions
        </button>

        <div className="consult-layout">
          {/* Left — Doctor Profile */}
          <div className="consult-sidebar">
            <div className="consult-doctor-card">
              <div className="consult-doctor-avatar">
                {consultation.therapist?.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <h3>{consultation.therapist}</h3>
              <p className="consult-specialty">{consultation.specialty}</p>

              {profile.rating && (
                <div className="consult-rating">
                  <HiStar className="star-icon" />
                  <span>{profile.rating}</span>
                  <span className="consult-sessions-done">• {profile.sessionsCompleted} sessions</span>
                </div>
              )}

              {profile.qualification && (
                <div className="consult-info-item">
                  <HiAcademicCap />
                  <span>{profile.qualification}</span>
                </div>
              )}
              {profile.experience && (
                <div className="consult-info-item">
                  <HiClock />
                  <span>{profile.experience} experience</span>
                </div>
              )}
              {profile.languages && (
                <div className="consult-info-item">
                  <HiGlobe />
                  <span>{profile.languages.join(', ')}</span>
                </div>
              )}
              {profile.about && (
                <p className="consult-about">{profile.about}</p>
              )}

              {/* Call buttons */}
              <div className="consult-call-btns">
                <button className="btn btn-primary" onClick={() => handleStartCall('video')}>
                  <HiVideoCamera /> Video Call
                </button>
                <button className="btn btn-secondary" onClick={() => handleStartCall('voice')}>
                  <HiPhone /> Voice Call
                </button>
              </div>

              <button className="btn btn-ghost" onClick={handleGetPrescription} style={{ width: '100%', marginTop: 8 }}>
                <HiClipboardList /> Get Prescription
              </button>
            </div>

            {/* Situation Tips */}
            {consultation.tips?.length > 0 && (
              <div className="consult-tips-card">
                <h4><HiLightBulb style={{ color: 'var(--warning)' }} /> Tips For You</h4>
                <ul>
                  {consultation.tips.slice(0, 6).map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right — Chat / Prescription */}
          <div className="consult-main">
            <div className="consult-tabs">
              <button className={`consult-tab ${activeTab === 'chat' ? 'active' : ''}`} onClick={() => setActiveTab('chat')}>
                <HiChat /> Chat
              </button>
              <button className={`consult-tab ${activeTab === 'prescription' ? 'active' : ''}`} onClick={() => setActiveTab('prescription')}>
                <HiClipboardList /> Prescription
              </button>
            </div>

            {activeTab === 'chat' && (
              <div className="consult-chat">
                <div className="consult-messages">
                  {consultation.messages?.map((msg) => (
                    <div key={msg.id} className={`consult-msg ${msg.sender === 'user' ? 'user' : 'therapist'}`}>
                      <div className="consult-msg-avatar">
                        {msg.sender === 'user' ? user?.name?.charAt(0) : consultation.therapist?.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div className="consult-msg-body">
                        <div className="consult-msg-name">{msg.senderName}</div>
                        <div className="consult-msg-text">{msg.text}</div>
                      </div>
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>
                <form onSubmit={handleSendMessage} className="consult-input-area">
                  <input
                    type="text"
                    placeholder="Type your message... Share how you're feeling"
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    disabled={sending}
                    className="form-input"
                  />
                  <button type="submit" className="btn btn-primary" disabled={!message.trim() || sending}>
                    <HiPaperAirplane />
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'prescription' && (
              <div className="consult-prescription">
                {consultation.prescription ? (
                  <div className="rx-card">
                    <div className="rx-header">
                      <HiShieldCheck className="rx-icon" />
                      <div>
                        <h3>Prescription</h3>
                        <p>Prescribed by {consultation.prescription.therapist}</p>
                      </div>
                    </div>

                    <div className="rx-section">
                      <h4>Diagnosis</h4>
                      <p className="rx-diagnosis">{consultation.prescription.diagnosis}</p>
                    </div>

                    <div className="rx-section">
                      <h4>Recommendations</h4>
                      <ol className="rx-list">
                        {consultation.prescription.recommendations?.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ol>
                    </div>

                    <div className="rx-section">
                      <h4>Lifestyle Changes</h4>
                      <ul className="rx-list">
                        {consultation.prescription.lifestyle?.map((l, i) => (
                          <li key={i}>{l}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="rx-section">
                      <h4>Follow-up</h4>
                      <p>{consultation.prescription.followUp}</p>
                    </div>

                    <div className="rx-emergency">
                      <strong>Emergency:</strong> {consultation.prescription.emergency}
                    </div>
                  </div>
                ) : (
                  <div className="empty-state">
                    <div className="empty-state-icon">📋</div>
                    <h3>No prescription yet</h3>
                    <p>Your therapist will provide a prescription after your consultation.</p>
                    <button className="btn btn-primary" onClick={handleGetPrescription}>Request Prescription</button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
