import React from 'react';
import { useNavigate } from 'react-router-dom';

const Access = () => {
  const navigate = useNavigate();

  const quotes = [
    'Art enables us to find ourselves and lose ourselves at the same time.',
    'Creativity takes courage.',
    'The purpose of art is washing the dust of daily life off our souls.',
    'Every artist was first an amateur.',
  ];
  const quote = quotes[Math.floor(Math.random() * quotes.length)];

  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    gap: '24px',
    backgroundImage:
      "linear-gradient(135deg, rgba(17,24,39,0.55), rgba(30,58,138,0.5)), url('/assets/images/abstract-artwork-1.svg')",
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    backgroundSize: 'cover',
    padding: '24px',
  };

  const heroStyle = {
    width: '100%',
    maxWidth: '1040px',
    textAlign: 'center',
    color: '#fff',
  };

  const heroTitleStyle = {
    fontSize: '46px',
    fontWeight: 800,
    letterSpacing: '0.8px',
    marginBottom: '8px',
    textShadow: '0 3px 12px rgba(0,0,0,0.35)'
  };

  const heroSubtitleStyle = {
    fontSize: '18px',
    color: 'rgba(255,255,255,0.9)',
    marginBottom: '12px',
    textShadow: '0 2px 10px rgba(0,0,0,0.25)'
  };

  const heroQuoteStyle = {
    fontSize: '16px',
    color: 'rgba(255,255,255,0.85)',
    fontStyle: 'italic',
    marginBottom: '24px',
    textShadow: '0 2px 10px rgba(0,0,0,0.25)'
  };

  const cardStyle = {
    maxWidth: '840px',
    width: '100%',
    background: 'rgba(255,255,255,0.9)',
    borderRadius: '16px',
    boxShadow: '0 16px 40px rgba(0,0,0,0.12)',
    padding: '40px',
    textAlign: 'center',
    border: '1px solid #edf2f7',
    backdropFilter: 'blur(6px)'
  };

  const titleStyle = {
    fontSize: '36px',
    marginBottom: '12px',
    color: '#1a202c',
    letterSpacing: '0.5px',
    fontWeight: 700,
  };

  const subtitleStyle = {
    fontSize: '18px',
    color: '#4a5568',
    marginBottom: '32px',
  };

  const buttonRowStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '16px',
  };

  const baseButtonStyle = {
    padding: '16px 20px',
    borderRadius: '12px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 700,
    fontSize: '16px',
    transition: 'transform 0.15s ease, box-shadow 0.15s ease, filter 0.2s ease',
    color: '#fff',
  };

  const adminButtonStyle = {
    ...baseButtonStyle,
    background:
      'linear-gradient(135deg, #7F5AF0 0%, #6246EA 100%)',
    boxShadow: '0 10px 20px rgba(127, 90, 240, 0.25)',
  };

  const artistButtonStyle = {
    ...baseButtonStyle,
    background:
      'linear-gradient(135deg, #FF8906 0%, #F25F4C 100%)',
    boxShadow: '0 10px 20px rgba(242, 95, 76, 0.25)',
  };

  const userButtonStyle = {
    ...baseButtonStyle,
    background:
      'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
    boxShadow: '0 10px 20px rgba(59, 130, 246, 0.25)',
  };

  return (
    <div style={containerStyle}>
      <section style={heroStyle}>
        <h1 style={heroTitleStyle}>Local Art Showcase</h1>
        <p style={heroSubtitleStyle}>Discover, bid, and celebrate diverse art types near you.</p>
        <p style={heroQuoteStyle}>“{quote}”</p>
      </section>
      <div style={cardStyle}>
        <h1 style={titleStyle}>Choose Access</h1>
        <p style={subtitleStyle}>Select your role to continue</p>

        <div style={buttonRowStyle}>
          <button
            style={adminButtonStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.filter = 'brightness(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.filter = 'brightness(1)';
            }}
            onClick={() => navigate('/admin-login')}
          >
            Admin
          </button>
          <button
            style={artistButtonStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.filter = 'brightness(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.filter = 'brightness(1)';
            }}
            onClick={() => navigate('/artist-login')}
          >
            Artist
          </button>
          <button
            style={userButtonStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.filter = 'brightness(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.filter = 'brightness(1)';
            }}
            onClick={() => navigate('/user-login')}
          >
            User
          </button>
        </div>
      </div>
    </div>
  );
};

export default Access;