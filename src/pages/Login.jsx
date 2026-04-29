import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HiHeart, HiMail, HiLockClosed, HiUser, HiEye, HiEyeOff, HiShieldCheck } from 'react-icons/hi';
import { FcGoogle } from 'react-icons/fc';

export default function Login() {
  const [mode, setMode] = useState('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});

  const { login, signup, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const errs = {};
    if (mode === 'signup' && !formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Enter a valid email';
    if (!formData.password) errs.password = 'Password is required';
    else if (formData.password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (mode === 'signup' && formData.password !== formData.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    setServerError('');
    try {
      if (mode === 'signin') {
        await login(formData.email, formData.password);
      } else {
        await signup(formData.name, formData.email, formData.password, 'student');
      }
      navigate('/');
    } catch (err) {
      setServerError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setServerError('');
    try {
      await loginWithGoogle('student');
      navigate('/');
    } catch (err) {
      setServerError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]: '' }));
    if (serverError) setServerError('');
  };

  return (
    <div className="auth-page" id="login-page">
      <div className="auth-container">
        {/* Left Panel — Branding */}
        <div className="auth-branding">
          <div className="auth-branding-content">
            <div className="auth-logo">
              <span className="auth-logo-icon"><HiHeart /></span>
              MindfulU
            </div>
            <h2>Your journey to better mental health starts here</h2>
            <p>Access resources, schedule therapy sessions, join support groups, and connect with counselors — all in one safe place.</p>
            <div className="auth-branding-features">
              <div className="auth-feature-item">
                <span className="auth-feature-dot"></span>
                5,000+ Students Supported
              </div>
              <div className="auth-feature-item">
                <span className="auth-feature-dot"></span>
                Licensed Professional Therapists
              </div>
              <div className="auth-feature-item">
                <span className="auth-feature-dot"></span>
                Confidential & Secure
              </div>
            </div>
          </div>
          <div className="auth-branding-footer">
            <p>Trusted by universities worldwide</p>
          </div>
        </div>

        {/* Right Panel — Form */}
        <div className="auth-form-panel">
          <div className="auth-form-wrapper">
            <div className="auth-tabs">
              <button className={`auth-tab ${mode === 'signin' ? 'active' : ''}`} onClick={() => { setMode('signin'); setErrors({}); setServerError(''); }} id="signin-tab">
                Sign In
              </button>
              <button className={`auth-tab ${mode === 'signup' ? 'active' : ''}`} onClick={() => { setMode('signup'); setErrors({}); setServerError(''); }} id="signup-tab">
                Sign Up
              </button>
            </div>

            <div className="auth-form-header">
              <h3>{mode === 'signin' ? 'Welcome back' : 'Create your account'}</h3>
              <p>{mode === 'signin' ? 'Sign in to continue your wellness journey' : 'Join MindfulU and start your wellness journey'}</p>
            </div>

            {serverError && <div className="alert alert-error" style={{ marginBottom: 16 }}>{serverError}</div>}

            <button className="auth-google-btn" onClick={handleGoogleSignIn} disabled={isLoading} id="google-signin-btn">
              <FcGoogle size={20} />
              Continue with Google
            </button>

            <div className="auth-divider"><span>or</span></div>

            <form onSubmit={handleSubmit} className="auth-form" id="auth-form">
              {mode === 'signup' && (
                <div className="auth-field">
                  <label htmlFor="name"><HiUser className="auth-field-icon" /> Full Name</label>
                  <input type="text" id="name" name="name" placeholder="Enter your full name" value={formData.name} onChange={handleChange} className={errors.name ? 'error' : ''} />
                  {errors.name && <span className="auth-error">{errors.name}</span>}
                </div>
              )}

              <div className="auth-field">
                <label htmlFor="email"><HiMail className="auth-field-icon" /> Email Address</label>
                <input type="email" id="email" name="email" placeholder="you@university.edu" value={formData.email} onChange={handleChange} className={errors.email ? 'error' : ''} />
                {errors.email && <span className="auth-error">{errors.email}</span>}
              </div>

              <div className="auth-field">
                <label htmlFor="password"><HiLockClosed className="auth-field-icon" /> Password</label>
                <div className="auth-password-wrap">
                  <input type={showPassword ? 'text' : 'password'} id="password" name="password" placeholder="••••••••" value={formData.password} onChange={handleChange} className={errors.password ? 'error' : ''} />
                  <button type="button" className="auth-password-toggle" onClick={() => setShowPassword(!showPassword)} tabIndex={-1}>
                    {showPassword ? <HiEyeOff /> : <HiEye />}
                  </button>
                </div>
                {errors.password && <span className="auth-error">{errors.password}</span>}
              </div>

              {mode === 'signup' && (
                <div className="auth-field">
                  <label htmlFor="confirmPassword"><HiLockClosed className="auth-field-icon" /> Confirm Password</label>
                  <input type="password" id="confirmPassword" name="confirmPassword" placeholder="••••••••" value={formData.confirmPassword} onChange={handleChange} className={errors.confirmPassword ? 'error' : ''} />
                  {errors.confirmPassword && <span className="auth-error">{errors.confirmPassword}</span>}
                </div>
              )}

              {mode === 'signin' && (
                <div className="auth-forgot">
                  <a href="#" onClick={(e) => e.preventDefault()}>Forgot password?</a>
                </div>
              )}

              <button type="submit" className="auth-submit-btn" disabled={isLoading} id="auth-submit-btn">
                {isLoading ? (
                  <span className="auth-btn-loading"><span className="auth-spinner"></span> Please wait...</span>
                ) : (
                  mode === 'signin' ? 'Sign In' : 'Create Account'
                )}
              </button>
            </form>

            <div className="auth-admin-link">
              <HiShieldCheck />
              <Link to="/admin-login">Sign in as Admin</Link>
            </div>

            <div className="auth-footer-text">
              By continuing, you agree to MindfulU's <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
