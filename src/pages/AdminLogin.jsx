import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HiShieldCheck, HiMail, HiLockClosed, HiEye, HiEyeOff, HiHeart } from 'react-icons/hi';
import { FcGoogle } from 'react-icons/fc';

export default function AdminLogin() {
  const [mode, setMode] = useState('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    adminCode: '',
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
    if (mode === 'signup' && !formData.adminCode.trim()) errs.adminCode = 'Admin invitation code is required';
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
        const userData = await login(formData.email, formData.password);
        if (userData.role !== 'admin') {
          setServerError('This account is not an admin account. Please use the student login.');
          return;
        }
      } else {
        await signup(formData.name, formData.email, formData.password, 'admin');
      }
      navigate('/admin');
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
      await loginWithGoogle('admin');
      navigate('/admin');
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
    <div className="auth-page admin-auth" id="admin-login-page">
      <div className="auth-container">
        <div className="auth-branding admin-branding">
          <div className="auth-branding-content">
            <div className="auth-logo">
              <span className="auth-logo-icon admin-icon"><HiShieldCheck /></span>
              MindfulU <span className="auth-admin-badge-text">Admin</span>
            </div>
            <h2>Platform Administration & Management</h2>
            <p>Monitor student well-being, manage resources, oversee therapy sessions, and maintain a safe, supportive community.</p>
            <div className="auth-branding-features">
              <div className="auth-feature-item">
                <span className="auth-feature-dot admin-dot"></span>
                Real-time Analytics Dashboard
              </div>
              <div className="auth-feature-item">
                <span className="auth-feature-dot admin-dot"></span>
                Resource & Session Management
              </div>
              <div className="auth-feature-item">
                <span className="auth-feature-dot admin-dot"></span>
                Community Moderation Tools
              </div>
              <div className="auth-feature-item">
                <span className="auth-feature-dot admin-dot"></span>
                Therapist & Group Oversight
              </div>
            </div>
          </div>
          <div className="auth-branding-footer">
            <p>Authorized personnel only</p>
          </div>
        </div>

        <div className="auth-form-panel">
          <div className="auth-form-wrapper">
            <div className="auth-tabs">
              <button className={`auth-tab ${mode === 'signin' ? 'active' : ''}`} onClick={() => { setMode('signin'); setErrors({}); setServerError(''); }} id="admin-signin-tab">
                Sign In
              </button>
              <button className={`auth-tab ${mode === 'signup' ? 'active' : ''}`} onClick={() => { setMode('signup'); setErrors({}); setServerError(''); }} id="admin-signup-tab">
                Sign Up
              </button>
            </div>

            <div className="auth-form-header">
              <h3>{mode === 'signin' ? 'Admin Sign In' : 'Admin Registration'}</h3>
              <p>{mode === 'signin' ? 'Access the MindfulU admin dashboard' : 'Register as a new administrator'}</p>
            </div>

            {serverError && <div className="alert alert-error" style={{ marginBottom: 16 }}>{serverError}</div>}

            <button className="auth-google-btn" onClick={handleGoogleSignIn} disabled={isLoading} id="admin-google-signin-btn">
              <FcGoogle size={20} />
              Continue with Google
            </button>

            <div className="auth-divider"><span>or</span></div>

            <form onSubmit={handleSubmit} className="auth-form" id="admin-auth-form">
              {mode === 'signup' && (
                <div className="auth-field">
                  <label htmlFor="admin-name">Full Name</label>
                  <input type="text" id="admin-name" name="name" placeholder="Enter your full name" value={formData.name} onChange={handleChange} className={errors.name ? 'error' : ''} />
                  {errors.name && <span className="auth-error">{errors.name}</span>}
                </div>
              )}

              <div className="auth-field">
                <label htmlFor="admin-email"><HiMail className="auth-field-icon" /> Email Address</label>
                <input type="email" id="admin-email" name="email" placeholder="admin@university.edu" value={formData.email} onChange={handleChange} className={errors.email ? 'error' : ''} />
                {errors.email && <span className="auth-error">{errors.email}</span>}
              </div>

              <div className="auth-field">
                <label htmlFor="admin-password"><HiLockClosed className="auth-field-icon" /> Password</label>
                <div className="auth-password-wrap">
                  <input type={showPassword ? 'text' : 'password'} id="admin-password" name="password" placeholder="••••••••" value={formData.password} onChange={handleChange} className={errors.password ? 'error' : ''} />
                  <button type="button" className="auth-password-toggle" onClick={() => setShowPassword(!showPassword)} tabIndex={-1}>
                    {showPassword ? <HiEyeOff /> : <HiEye />}
                  </button>
                </div>
                {errors.password && <span className="auth-error">{errors.password}</span>}
              </div>

              {mode === 'signup' && (
                <>
                  <div className="auth-field">
                    <label htmlFor="admin-confirmPassword"><HiLockClosed className="auth-field-icon" /> Confirm Password</label>
                    <input type="password" id="admin-confirmPassword" name="confirmPassword" placeholder="••••••••" value={formData.confirmPassword} onChange={handleChange} className={errors.confirmPassword ? 'error' : ''} />
                    {errors.confirmPassword && <span className="auth-error">{errors.confirmPassword}</span>}
                  </div>
                  <div className="auth-field">
                    <label htmlFor="admin-code"><HiShieldCheck className="auth-field-icon" /> Admin Invitation Code</label>
                    <input type="text" id="admin-code" name="adminCode" placeholder="Enter your invitation code" value={formData.adminCode} onChange={handleChange} className={errors.adminCode ? 'error' : ''} />
                    {errors.adminCode && <span className="auth-error">{errors.adminCode}</span>}
                  </div>
                </>
              )}

              {mode === 'signin' && (
                <div className="auth-forgot">
                  <a href="#" onClick={(e) => e.preventDefault()}>Forgot password?</a>
                </div>
              )}

              <button type="submit" className="auth-submit-btn admin-submit" disabled={isLoading} id="admin-submit-btn">
                {isLoading ? (
                  <span className="auth-btn-loading"><span className="auth-spinner"></span> Please wait...</span>
                ) : (
                  mode === 'signin' ? 'Sign In to Dashboard' : 'Register as Admin'
                )}
              </button>
            </form>

            <div className="auth-admin-link">
              <HiHeart />
              <Link to="/login">Sign in as Student</Link>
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
