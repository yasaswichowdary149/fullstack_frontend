import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { HiHeart, HiBookOpen, HiCalendar, HiUserGroup, HiLightBulb, HiSparkles } from 'react-icons/hi';

export default function Home() {
  const { user } = useAuth();
  const [dailyMessage, setDailyMessage] = useState(null);

  useEffect(() => {
    api.getDailyMessage()
      .then(msg => setDailyMessage(msg))
      .catch(() => {});
  }, []);

  return (
    <div className="page" id="home-page">
      {/* Daily Motivational Message */}
      {dailyMessage && (
        <div className="daily-message-banner">
          <div className="container">
            <div className="daily-message-content">
              <HiSparkles className="daily-message-icon" />
              <div>
                <p className="daily-message-text">{dailyMessage.text}</p>
                <span className="daily-message-author">— {dailyMessage.author}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero */}
      <div className="hero" id="hero-section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center', maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'left' }}>
            <span className="hero-badge"><HiHeart /> Your Mental Health Matters</span>
            <h1 style={{ textAlign: 'left' }}>Find <span className="gradient-text">Peace, Support</span> & Strength Together</h1>
            <p className="hero-sub" style={{ textAlign: 'left', maxWidth: '500px', margin: '0 0 24px 0' }}>
              MindfulU is a safe space for students to access mental health resources,
              schedule therapy sessions, join support groups, and connect with counselors — all in one place.
            </p>
            <div className="hero-actions" style={{ justifyContent: 'flex-start' }}>
              <Link to="/resources" className="btn btn-primary btn-lg"><HiBookOpen /> Explore Resources</Link>
              <Link to="/sessions" className="btn btn-outline btn-lg"><HiCalendar /> Book a Session</Link>
            </div>
            <div className="hero-stats" style={{ justifyContent: 'flex-start', gap: '48px', marginTop: '48px' }}>
              <div className="hero-stat">
                <span className="hero-stat-value">5,000+</span>
                <span className="hero-stat-label">Students Helped</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-value">200+</span>
                <span className="hero-stat-label">Resources Available</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-value">50+</span>
                <span className="hero-stat-label">Support Groups</span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <img
              src="/hero-meditation.png"
              alt="Student meditating peacefully"
              style={{
                width: '100%',
                maxWidth: '480px',
                borderRadius: '24px',
                boxShadow: '0 20px 60px rgba(108,99,255,0.15)',
                border: '1px solid #E2E8F0',
                animation: 'fadeInUp 0.8s ease 0.3s both',
              }}
            />
          </div>
        </div>
      </div>

      {/* Welcome message for logged-in user */}
      {user && (
        <div className="container" style={{ marginTop: -20, marginBottom: 40 }}>
          <div className="welcome-card">
            <div className="welcome-greeting">
              <h2>Welcome back, {user.name?.split(' ')[0]}! 👋</h2>
              <p>Here's what you can do today to take care of your mental health:</p>
            </div>
            <div className="welcome-actions">
              <Link to="/resources" className="welcome-action-card">
                <div className="welcome-action-icon" style={{ background: 'var(--primary-bg)' }}>📚</div>
                <div>
                  <h4>Read Resources</h4>
                  <p>Articles, exercises & worksheets</p>
                </div>
              </Link>
              <Link to="/sessions" className="welcome-action-card">
                <div className="welcome-action-icon" style={{ background: 'var(--secondary-bg)' }}>📅</div>
                <div>
                  <h4>Book a Session</h4>
                  <p>Talk to a licensed counselor</p>
                </div>
              </Link>
              <Link to="/groups" className="welcome-action-card">
                <div className="welcome-action-icon" style={{ background: 'var(--accent-bg)' }}>👥</div>
                <div>
                  <h4>Join a Group</h4>
                  <p>Connect with peer support</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Features with images */}
      <div className="container" style={{ paddingBottom: 60 }}>
        <div className="features-header">
          <h2>How MindfulU <span className="gradient-text">Helps You</span></h2>
          <p>Everything you need for your mental wellness journey, in one place</p>
        </div>

        {/* Feature image row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '40px' }}>
          <div className="feature-image-card">
            <img src="/therapy-session.png" alt="Therapy session" />
            <div className="feature-image-overlay">
              <h4>🩺 Expert Counselors</h4>
              <p>Connect with licensed therapists via video, voice, or chat</p>
            </div>
          </div>
          <div className="feature-image-card">
            <img src="/community-support.png" alt="Support community" />
            <div className="feature-image-overlay">
              <h4>👥 Peer Support Groups</h4>
              <p>Join communities and connect with fellow students</p>
            </div>
          </div>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon" style={{ background: 'linear-gradient(135deg, #2DD4BF, #06B6D4)' }}>📚</div>
            <h3>Self-Help Resources</h3>
            <p>Articles, breathing exercises, worksheets, and guided meditations curated by mental health professionals from top Indian institutions.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon" style={{ background: 'linear-gradient(135deg, #A78BFA, #8B5CF6)' }}>🩺</div>
            <h3>Expert Counselors</h3>
            <p>Connect with licensed therapists from NIMHANS, AIIMS, and TISS. Video calls, voice calls, and chat — choose what works for you.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon" style={{ background: 'linear-gradient(135deg, #FBBF24, #F59E0B)' }}>👥</div>
            <h3>Peer Support Groups</h3>
            <p>Join communities of students facing similar challenges. Share experiences, offer support, and know that you're never alone.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon" style={{ background: 'linear-gradient(135deg, #FB7185, #F43F5E)' }}>📋</div>
            <h3>Personalized Prescriptions</h3>
            <p>Receive actionable wellness plans from your counselor — breathing exercises, lifestyle changes, and follow-up schedules tailored to you.</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="cta-section" id="cta-section">
        <div className="container">
          <div className="cta-card" style={{
            background: 'linear-gradient(135deg, #F0FDFA, #EDE9FE)',
            border: '1px solid #E2E8F0',
            borderRadius: '24px',
            padding: '48px',
            textAlign: 'center',
            boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
          }}>
            <HiLightBulb className="cta-icon" style={{ fontSize: '48px', color: 'var(--accent)', marginBottom: '16px' }} />
            <h2>Your journey starts with <span className="gradient-text">one step</span></h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '12px auto 24px' }}>Whether you need someone to talk to, resources to learn from, or a community to belong to — MindfulU is here for you.</p>
            <Link to="/resources" className="btn btn-primary btn-lg">Get Started Today</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
