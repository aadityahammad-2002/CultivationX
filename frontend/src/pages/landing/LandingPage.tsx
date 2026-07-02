import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      {/* Starfield Background */}
      <div className="starfield">
        {Array.from({ length: 100 }).map((_, i) => (
          <span
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Navbar */}
      <nav className="landing-nav">
        <div className="nav-brand">
          <span className="nav-logo">CX</span>
          <span className="nav-title">CultivationX</span>
        </div>
        <div className="nav-auth">
          <button className="btn-login" onClick={() => navigate('/login')}>
            Login
          </button>
          <button className="btn-register" onClick={() => navigate('/register')}>
            Register
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-landing">
        <h1 className="hero-title">
          AI Tools to <span className="gradient-text">Elevate</span> Your Career Growth
        </h1>
        <p className="hero-subtitle">
          Boost your career with AI-powered tools and comprehensive developer insights
        </p>
      </section>

      {/* Features Grid */}
      <section className="features-container">
        <div className="features-grid-4">
          
          {/* Card 1: Resume Analysis */}
          <div className="feature-card-landing">
            <div className="card-icon">📄</div>
            <h3>Resume Analysis</h3>
            <p>Upload your resume and get skill insights instantly.</p>
            <button className="btn-card" onClick={() => navigate('/login')}>
              Analyze Resume
            </button>
          </div>

          {/* Card 2: Mentor AI */}
          <div className="feature-card-landing">
            <div className="card-icon ai-icon">🤖</div>
            <h3>Mentor AI</h3>
            <p>Chat with your AI mentor for career advice.</p>
            <button className="btn-card" onClick={() => navigate('/login')}>
              Start Chatting
            </button>
          </div>

          {/* Card 3: Nexus */}
          <div className="feature-card-landing">
            <div className="card-icon">🔗</div>
            <h3>Nexus Integrations</h3>
            <p>Link your GitHub and LeetCode accounts.</p>
            <div className="nexus-badges">
              <span className="nexus-badge">🧬 DNA Score</span>
              <span className="nexus-badge green">✅ Interview Ready</span>
              <span className="nexus-badge orange">💛 ATS Score</span>
            </div>
          </div>

          {/* Card 4: Dev DNA Stats */}
          <div className="feature-card-landing">
            <div className="card-icon">⚙️</div>
            <h3>Dev DNA Stats</h3>
            <div className="dna-stats">
              <div className="dna-main">
                <span className="dna-icon">🧬</span>
                <div>
                  <span className="dna-label">DNA</span>
                  <span className="dna-score">60 / 100</span>
                </div>
              </div>
              <div className="mini-stats">
                <div className="mini-stat">
                  <span className="mini-num">40%</span>
                  <span className="mini-label">Interview</span>
                </div>
                <div className="mini-stat">
                  <span className="mini-num">92</span>
                  <span className="mini-label">Core Skills</span>
                </div>
              </div>
            </div>
            <button className="btn-card dashboard" onClick={() => navigate('/login')}>
              View Dashboard
            </button>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <p>© 2026 CultivationX. Built with 💜 by Aaditya Hammad</p>
      </footer>
    </div>
  );
};

export default LandingPage;
