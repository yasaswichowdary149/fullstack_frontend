import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { HiArrowLeft, HiBookOpen, HiLightBulb, HiCheckCircle, HiStar } from 'react-icons/hi';

export default function ResourceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getResource(id)
      .then(data => setResource(data))
      .catch(err => { console.error(err); navigate('/resources'); })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="page"><div className="container"><div className="spinner-wrap"><div className="spinner"></div></div></div></div>;
  }

  if (!resource) return null;

  const fc = resource.fullContent;

  return (
    <div className="page" id="resource-detail-page">
      <div className="container" style={{ maxWidth: 900 }}>
        {/* Back button */}
        <button className="btn btn-ghost" onClick={() => navigate('/resources')} style={{ marginBottom: 16 }}>
          <HiArrowLeft /> Back to Resources
        </button>

        {/* Hero */}
        <div className="rd-hero" style={{ background: getGradient(resource.category) }}>
          <div className="rd-hero-icon">{resource.icon}</div>
          <div className="rd-hero-meta">
            <span className="badge badge-primary">{resource.type}</span>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.3)', color: '#fff' }}>{resource.category}</span>
          </div>
          <h1 className="rd-hero-title">{resource.title}</h1>
          <p className="rd-hero-author">By {resource.author}</p>
        </div>

        {/* Content */}
        {fc ? (
          <div className="rd-content">
            {/* Introduction */}
            <div className="rd-section">
              <p className="rd-intro">{fc.intro}</p>
            </div>

            {/* Article Sections */}
            {fc.sections?.map((section, i) => (
              <div key={i} className="rd-section">
                <h2><HiBookOpen className="rd-section-icon" /> {section.heading}</h2>
                <p>{section.content}</p>
              </div>
            ))}

            {/* Steps */}
            {fc.steps?.length > 0 && (
              <div className="rd-steps-section">
                <h2><HiCheckCircle className="rd-section-icon" style={{ color: 'var(--success)' }} /> Steps to Follow</h2>
                <div className="rd-steps">
                  {fc.steps.map((step, i) => (
                    <div key={i} className="rd-step" style={{ animationDelay: `${i * 0.1}s` }}>
                      <div className="rd-step-number">{i + 1}</div>
                      <div className="rd-step-content">
                        <h4>{step.title}</h4>
                        <p>{step.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tips */}
            {fc.tips?.length > 0 && (
              <div className="rd-tips-section">
                <h2><HiLightBulb className="rd-section-icon" style={{ color: 'var(--warning)' }} /> Quick Tips</h2>
                <div className="rd-tips">
                  {fc.tips.map((tip, i) => (
                    <div key={i} className="rd-tip">
                      <HiStar className="rd-tip-icon" />
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="rd-cta">
              <h3>Need more support?</h3>
              <p>If you're struggling with this topic, consider booking a session with one of our licensed counselors.</p>
              <button className="btn btn-primary" onClick={() => navigate('/sessions')}>
                Book a Therapy Session
              </button>
            </div>
          </div>
        ) : (
          <div className="rd-content">
            <div className="rd-section">
              <p className="rd-intro">{resource.description}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function getGradient(cat) {
  const gradients = {
    anxiety: 'linear-gradient(135deg, #7C3AED, #6D28D9)',
    meditation: 'linear-gradient(135deg, #059669, #047857)',
    sleep: 'linear-gradient(135deg, #3B82F6, #2563EB)',
    stress: 'linear-gradient(135deg, #D97706, #B45309)',
    relationships: 'linear-gradient(135deg, #EC4899, #DB2777)',
    depression: 'linear-gradient(135deg, #6366F1, #4F46E5)',
    wellbeing: 'linear-gradient(135deg, #10B981, #059669)',
    loneliness: 'linear-gradient(135deg, #F59E0B, #D97706)',
  };
  return gradients[cat] || 'linear-gradient(135deg, #7C3AED, #6D28D9)';
}
