import { Link } from 'react-router-dom';

const FEATURES_LIST = [
  { id: 1, label: '⚡ AI Crash Detection', type: 'highlight', floatClass: 'auth-pill-float-1' },
  { id: 2, label: '📍 Live GPS Tracking', type: 'highlight-blue', floatClass: 'auth-pill-float-2' },
  { id: 3, label: '🚑 Ambulance Dispatch', type: 'highlight-green', floatClass: 'auth-pill-float-3' },
  { id: 4, label: '🏥 Hospital Locator', floatClass: 'auth-pill-float-4' },
  { id: 5, label: '🩸 Blood Donor Network', floatClass: 'auth-pill-float-1' },
  { id: 6, label: '🩺 AI Triage Assistant', type: 'highlight-blue', floatClass: 'auth-pill-float-2' },
  { id: 7, label: '📜 DigiLocker Medical ID', floatClass: 'auth-pill-float-3' },
  { id: 8, label: '👨‍👩‍👧 Family SOS Alert', type: 'highlight', floatClass: 'auth-pill-float-4' },
  { id: 9, label: '🚨 Emergency Siren', floatClass: 'auth-pill-float-1' },
  { id: 10, label: '📶 BLE Crash Beacon', floatClass: 'auth-pill-float-2' },
  { id: 11, label: '📊 Blackspot Analytics', floatClass: 'auth-pill-float-3' },
  { id: 12, label: '🚦 Traffic Rerouting', floatClass: 'auth-pill-float-4' },
  { id: 13, label: '📑 First Aid Guides', floatClass: 'auth-pill-float-1' },
  { id: 14, label: '📲 Offline SMS Fallback', floatClass: 'auth-pill-float-2' },
  { id: 15, label: '👮 Responder Queue', floatClass: 'auth-pill-float-3' },
  { id: 16, label: '🔔 Urgent Broadcasts', floatClass: 'auth-pill-float-4' },
];

export default function AuthHeroLayout({ children, activeTab = 'login' }) {
  return (
    <div className="auth-split-container">
      {/* LEFT HERO SIDEBAR */}
      <div className="auth-hero-panel">
        {/* Animated Background SVG Wavy Lines */}
        <svg
          className="auth-bg-svg"
          viewBox="0 0 800 1000"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            className="auth-wave-path"
            d="M-50 200 C 250 100, 350 400, 850 250"
            stroke="url(#grad1)"
            strokeWidth="3"
            strokeOpacity="0.4"
          />
          <path
            className="auth-wave-path"
            d="M-100 450 C 200 350, 450 650, 850 480"
            stroke="url(#grad2)"
            strokeWidth="4"
            strokeOpacity="0.35"
            style={{ animationDuration: '24s' }}
          />
          <path
            className="auth-wave-path"
            d="M-50 700 C 300 600, 400 850, 850 720"
            stroke="url(#grad1)"
            strokeWidth="3.5"
            strokeOpacity="0.3"
            style={{ animationDuration: '28s' }}
          />
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fca311" />
              <stop offset="50%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
            <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#fca311" />
            </linearGradient>
          </defs>
        </svg>

        {/* HERO TOP CONTENT */}
        <div className="auth-hero-content">
          {/* Top Badge */}
          <div className="auth-hero-badge">
            <span className="auth-badge-dot"></span>
            🚨 Emergency Response Ecosystem
          </div>

          {/* Tagline */}
          <div>
            <h1 className="auth-hero-title">
              Smarter Dispatch.<br />
              Faster Response.<br />
              Saving Lives.
            </h1>
            <p className="auth-hero-subtitle">
              Next-generation AI crash detection, real-time emergency routing, and instant DigiLocker medical telemetry.
            </p>
          </div>

          {/* Stats Bar */}
          <div className="auth-hero-stats">
            <div className="auth-stat-card">
              <span className="auth-stat-value">24,800+</span>
              <span className="auth-stat-label">SOS Dispatched</span>
            </div>
            <div className="auth-stat-card">
              <span className="auth-stat-value">99.2%</span>
              <span className="auth-stat-label">SLA Met</span>
            </div>
            <div className="auth-stat-card">
              <span className="auth-stat-value">150+</span>
              <span className="auth-stat-label">City Squads</span>
            </div>
          </div>

          {/* Animated Floating Feature Pill Cloud */}
          <div className="auth-pills-cloud">
            {FEATURES_LIST.map((feat) => {
              const pillClass = `auth-pill ${feat.type ? `auth-pill ${feat.type}` : ''} ${feat.floatClass}`;
              return (
                <div
                  key={feat.id}
                  className={pillClass}
                  title={`Feature module: ${feat.label}`}
                >
                  {feat.label}
                </div>
              );
            })}
          </div>
        </div>

        {/* IN THE PIPELINE / COMING SOON SECTION */}
        <div className="auth-pipeline-section">
          <div className="auth-pipeline-header">
            In the Pipeline — Coming soon to RoadSOS
          </div>
          <div className="auth-pipeline-grid">
            <div className="auth-pipeline-card">
              <div className="auth-pipeline-title">
                📷 AI Drowsiness Camera
              </div>
              <span className="auth-pipeline-tag">COMING SOON</span>
            </div>
            <div className="auth-pipeline-card">
              <div className="auth-pipeline-title">
                🚁 Autonomous Drone SOS
              </div>
              <span className="auth-pipeline-tag">COMING SOON</span>
            </div>
          </div>

          {/* Marquee Footer Notice */}
          <div className="auth-hero-footer">
            <span className="auth-status-dot"></span>
            <span>
              <strong>LIVE PLATFORM</strong> · RoadSOS Dispatch active 24/7. All emergency services operating at 100%.
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT AUTH FORM CONTAINER */}
      <div className="auth-form-panel">
        <div className="auth-form-card fade-in">
          {/* Logo & Header */}
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              marginBottom: '8px'
            }}>
              <div style={{
                width: '42px',
                height: '42px',
                borderRadius: '10px',
                background: '#14213D',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FCA311',
                fontWeight: 800,
                fontSize: '20px',
                boxShadow: '0 4px 12px rgba(20, 33, 61, 0.25)'
              }}>
                🚨
              </div>
              <h1 style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '32px',
                fontWeight: 800,
                color: '#14213D',
                letterSpacing: '-0.03em',
                margin: 0
              }}>
                RoadSOS
              </h1>
              <span style={{
                fontSize: '11px',
                fontWeight: 700,
                background: '#fca311',
                color: '#663f00',
                padding: '2px 8px',
                borderRadius: '9999px',
                marginLeft: '4px'
              }}>
                BETA · V2.4
              </span>
            </div>
            <p style={{
              fontSize: '14px',
              color: '#64748b',
              margin: 0,
              fontWeight: 500
            }}>
              {activeTab === 'login'
                ? 'Welcome back! Enter your credentials to access the emergency portal.'
                : 'Create an emergency account to enable instant AI dispatch.'}
            </p>
          </div>

          {/* Auth Tab Group Switcher */}
          <div className="auth-tab-group">
            <Link
              to="/login"
              className={`auth-tab-btn ${activeTab === 'login' ? 'active' : ''}`}
            >
              Log In
            </Link>
            <Link
              to="/register"
              className={`auth-tab-btn ${activeTab === 'register' ? 'active' : ''}`}
            >
              Register
            </Link>
          </div>

          {/* Form Content Passed as Children */}
          {children}

          {/* Direct Emergency Access Note */}
          <div style={{
            marginTop: '28px',
            padding: '12px 16px',
            backgroundColor: '#fff1f2',
            borderRadius: '10px',
            border: '1px solid #fecdd3',
            textAlign: 'center',
            fontSize: '12px',
            color: '#9f1239'
          }}>
            <strong>⚡ Immediate Emergency?</strong> Dial <strong>112</strong> or press physical emergency SOS on active devices without signing in.
          </div>
        </div>
      </div>
    </div>
  );
}
