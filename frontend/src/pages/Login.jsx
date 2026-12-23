import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/authService';
import AuthHeroLayout from '../components/AuthHeroLayout';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter your email and password');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      window.dispatchEvent(new Event('profileUpdated'));

      // Check if user has completed Medical ID profile
      let isProfileComplete = false;
      try {
        const cached = localStorage.getItem('medicalProfile');
        if (cached) {
          const prof = JSON.parse(cached);
          if (prof && (prof.blood_type || (prof.emergency_contacts && prof.emergency_contacts.length > 0))) {
            isProfileComplete = true;
          }
        }
      } catch (_) {}

      if (!isProfileComplete) {
        navigate('/medical-profile', { replace: true, state: { isOnboarding: true } });
      } else {
        navigate('/', { replace: true });
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoQuickFill = (demoRole) => {
    if (demoRole === 'citizen') {
      setEmail('citizen@roadsos.org');
      setPassword('password123');
    } else if (demoRole === 'responder') {
      setEmail('responder@roadsos.org');
      setPassword('responder123');
    }
  };

  return (
    <AuthHeroLayout activeTab="login">
      {error && (
        <div style={{
          backgroundColor: '#ffdad6',
          color: '#410002',
          padding: '12px 14px',
          borderRadius: '10px',
          fontSize: '13px',
          fontWeight: 600,
          marginBottom: '20px',
          border: '1px solid rgba(186, 26, 26, 0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {/* EMAIL FIELD */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '12px', fontWeight: 700, color: '#1e293b', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Email Address
          </label>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <span
              className="material-symbols-outlined"
              style={{
                position: 'absolute',
                left: '12px',
                color: '#64748b',
                fontSize: '20px',
                pointerEvents: 'none'
              }}
            >
              mail
            </span>
            <input
              type="email"
              placeholder="name@domain.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 14px 12px 42px',
                borderRadius: '8px',
                border: '2px solid #e2e8f0',
                fontSize: '14px',
                fontFamily: 'Inter, sans-serif',
                outline: 'none',
                transition: 'border-color 0.2s',
                backgroundColor: '#f8fafc'
              }}
              onFocus={(e) => (e.target.style.borderColor = '#14213D')}
              onBlur={(e) => (e.target.style.borderColor = '#e2e8f0')}
            />
          </div>
        </div>

        {/* PASSWORD FIELD */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label style={{ fontSize: '12px', fontWeight: 700, color: '#1e293b', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Password
            </label>
            <Link to="/forgot-password" style={{ fontSize: '12px', fontWeight: 600, color: '#006687' }}>
              Forgot Password?
            </Link>
          </div>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <span
              className="material-symbols-outlined"
              style={{
                position: 'absolute',
                left: '12px',
                color: '#64748b',
                fontSize: '20px',
                pointerEvents: 'none'
              }}
            >
              lock
            </span>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 42px 12px 42px',
                borderRadius: '8px',
                border: '2px solid #e2e8f0',
                fontSize: '14px',
                fontFamily: 'Inter, sans-serif',
                outline: 'none',
                transition: 'border-color 0.2s',
                backgroundColor: '#f8fafc'
              }}
              onFocus={(e) => (e.target.style.borderColor = '#14213D')}
              onBlur={(e) => (e.target.style.borderColor = '#e2e8f0')}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: 'absolute',
                right: '12px',
                background: 'none',
                border: 'none',
                color: '#64748b',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                {showPassword ? 'visibility_off' : 'visibility'}
              </span>
            </button>
          </div>
        </div>

        {/* CHECKBOX */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input
            type="checkbox"
            id="keepLoggedIn"
            checked={keepLoggedIn}
            onChange={(e) => setKeepLoggedIn(e.target.checked)}
            style={{ width: '16px', height: '16px', accentColor: '#14213D', cursor: 'pointer' }}
          />
          <label htmlFor="keepLoggedIn" style={{ fontSize: '13px', color: '#475569', cursor: 'pointer', fontWeight: 500 }}>
            Keep me signed in on this device
          </label>
        </div>

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '14px',
            borderRadius: '8px',
            border: 'none',
            background: '#14213D',
            color: '#fff',
            fontSize: '15px',
            fontWeight: 700,
            cursor: loading ? 'default' : 'pointer',
            fontFamily: 'Space Grotesk, sans-serif',
            boxShadow: '0 4px 12px rgba(20, 33, 61, 0.25)',
            marginTop: '4px',
            transition: 'all 0.15s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}
        >
          {loading ? 'Authenticating...' : 'Sign In to RoadSOS →'}
        </button>
      </form>

      {/* DIVIDER */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        margin: '24px 0 18px',
        gap: '12px'
      }}>
        <div style={{ flex: 1, height: '1px', backgroundColor: '#e2e8f0' }}></div>
        <span style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          OR QUICK ACCESS
        </span>
        <div style={{ flex: 1, height: '1px', backgroundColor: '#e2e8f0' }}></div>
      </div>

      {/* QUICK ROLE DEMO LOGINS */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <button
          type="button"
          onClick={() => handleDemoQuickFill('citizen')}
          style={{
            padding: '10px 12px',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
            background: '#ffffff',
            fontSize: '12px',
            fontWeight: 600,
            color: '#334155',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            transition: 'all 0.15s'
          }}
        >
          <span>👤</span> Citizen Demo
        </button>
        <button
          type="button"
          onClick={() => handleDemoQuickFill('responder')}
          style={{
            padding: '10px 12px',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
            background: '#ffffff',
            fontSize: '12px',
            fontWeight: 600,
            color: '#334155',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            transition: 'all 0.15s'
          }}
        >
          <span>🚑</span> Responder Demo
        </button>
      </div>

      {/* FOOTER SWITCH TO REGISTER */}
      <div style={{
        textAlign: 'center',
        marginTop: '24px',
        paddingTop: '16px',
        borderTop: '1px solid #f1f5f9'
      }}>
        <p style={{ fontSize: '13px', color: '#64748b', margin: 0 }}>
          Don't have an emergency account?{' '}
          <Link to="/register" style={{ fontWeight: 700, color: '#14213D' }}>
            Register Here
          </Link>
        </p>
      </div>
    </AuthHeroLayout>
  );
}
