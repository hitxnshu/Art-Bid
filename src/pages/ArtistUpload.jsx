import React, { useState } from 'react';

const ArtistUpload = () => {
  const [form, setForm] = useState({
    title: '',
    imageUrl: '',
    description: '',
    startingBid: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const containerStyle = {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '24px',
  };

  const cardStyle = {
    background: '#fff',
    borderRadius: '12px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
    padding: '24px',
  };

  const fieldStyle = { display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px' };
  const labelStyle = { fontWeight: 600 };
  const inputStyle = { border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px' };
  const buttonStyle = { padding: '10px 16px', borderRadius: '8px', background: '#667eea', color: '#fff', border: 'none', cursor: 'pointer' };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Artist upload submitted:', form);
    setSubmitted(true);
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 8 }}>Upload New Artwork</h1>
        <p style={{ color: '#4a5568', marginBottom: 16 }}>Provide details to list your painting for auction.</p>

        {submitted ? (
          <div style={{ background: '#f0fff4', border: '1px solid #c6f6d5', borderRadius: 8, padding: 12, marginBottom: 16 }}>
            <strong>Success:</strong> Your artwork upload has been recorded (mock). You can view it in Artist Dashboard.
          </div>
        ) : null}

        <form onSubmit={handleSubmit}>
          <div style={fieldStyle}>
            <label style={labelStyle} htmlFor="title">Title</label>
            <input style={inputStyle} id="title" name="title" value={form.title} onChange={handleChange} placeholder="e.g. Sunset Over Mountains" required />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle} htmlFor="imageUrl">Image URL</label>
            <input style={inputStyle} id="imageUrl" name="imageUrl" value={form.imageUrl} onChange={handleChange} placeholder="https://..." required />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle} htmlFor="description">Description</label>
            <textarea style={{ ...inputStyle, minHeight: 100 }} id="description" name="description" value={form.description} onChange={handleChange} placeholder="Describe your artwork" />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle} htmlFor="startingBid">Starting Bid (USD)</label>
            <input style={inputStyle} id="startingBid" name="startingBid" type="number" min="0" value={form.startingBid} onChange={handleChange} placeholder="e.g. 250" />
          </div>

          <button type="submit" style={buttonStyle}>Submit</button>
        </form>

        <div style={{ marginTop: 16 }}>
          <a href="/artist-account" style={{ color: '#667eea', fontWeight: 600 }}>Back to Artist Dashboard</a>
        </div>
      </div>
    </div>
  );
};

export default ArtistUpload;