import React, { useMemo } from 'react';
import artists from '../data/artists';
import auctions, { featuredAuctions, allAuctions } from '../data/auctions';

const AdminDashboard = () => {
  // Mock users data (since there is no users dataset yet)
  const users = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com', joined: '2024-01-15' },
    { id: 2, name: 'Priya Sharma', email: 'priya.sharma@example.com', joined: '2024-03-02' }
  ];

  const summary = useMemo(() => {
    return {
      totalArtists: artists.length,
      totalAuctions: (allAuctions?.length || auctions.all?.length || 0),
      featuredAuctions: (featuredAuctions?.length || auctions.featured?.length || 0),
      totalUsers: users.length,
    };
  }, [users]);

  const containerStyle = {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '24px',
  };

  const pageTitleStyle = {
    fontSize: '30px',
    fontWeight: 700,
    color: '#1a202c',
    marginBottom: '16px',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '12px',
    marginBottom: '24px',
  };

  const statCardStyle = {
    border: '1px solid #e2e8f0',
    borderRadius: '10px',
    padding: '16px',
    background: '#fff',
  };

  const sectionStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px',
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
  };

  const thtdStyle = {
    borderBottom: '1px solid #edf2f7',
    padding: '10px',
    textAlign: 'left',
  };

  const sectionCardStyle = {
    border: '1px solid #e2e8f0',
    borderRadius: '10px',
    padding: '16px',
    background: '#fff',
  };

  return (
    <div style={containerStyle}>
      <h1 style={pageTitleStyle}>Admin Dashboard</h1>

      <div style={gridStyle}>
        <div style={statCardStyle}>
          <div style={{ color: '#4a5568', fontSize: 12 }}>Total Artists</div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{summary.totalArtists}</div>
        </div>
        <div style={statCardStyle}>
          <div style={{ color: '#4a5568', fontSize: 12 }}>Total Auctions</div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{summary.totalAuctions}</div>
        </div>
        <div style={statCardStyle}>
          <div style={{ color: '#4a5568', fontSize: 12 }}>Featured Auctions</div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{summary.featuredAuctions}</div>
        </div>
        <div style={statCardStyle}>
          <div style={{ color: '#4a5568', fontSize: 12 }}>Registered Users</div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{summary.totalUsers}</div>
        </div>
      </div>

      <div style={sectionStyle}>
        <div style={sectionCardStyle}>
          <h2 style={{ fontSize: 18, marginBottom: 10 }}>Artists Overview</h2>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thtdStyle}>Name</th>
                <th style={thtdStyle}>Country</th>
                <th style={thtdStyle}>Style</th>
                <th style={thtdStyle}>Artworks</th>
              </tr>
            </thead>
            <tbody>
              {artists.slice(0, 6).map((a) => (
                <tr key={a.id}>
                  <td style={thtdStyle}>{a.name}</td>
                  <td style={thtdStyle}>{a.country}</td>
                  <td style={thtdStyle}>{a.style}</td>
                  <td style={thtdStyle}>{a.artworks?.length || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={sectionCardStyle}>
          <h2 style={{ fontSize: 18, marginBottom: 10 }}>Users Overview</h2>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thtdStyle}>Name</th>
                <th style={thtdStyle}>Email</th>
                <th style={thtdStyle}>Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td style={thtdStyle}>{u.name}</td>
                  <td style={thtdStyle}>{u.email}</td>
                  <td style={thtdStyle}>{u.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{ ...sectionCardStyle, marginTop: 16 }}>
        <h2 style={{ fontSize: 18, marginBottom: 10 }}>Recent Auctions</h2>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thtdStyle}>Title</th>
              <th style={thtdStyle}>Artist</th>
              <th style={thtdStyle}>Current Bid</th>
              <th style={thtdStyle}>Bids</th>
            </tr>
          </thead>
          <tbody>
            {(allAuctions || auctions.all || []).slice(0, 6).map((item) => (
              <tr key={item.id}>
                <td style={thtdStyle}>{item.title}</td>
                <td style={thtdStyle}>{item.artist}</td>
                <td style={thtdStyle}>${item.currentBid?.toLocaleString()}</td>
                <td style={thtdStyle}>{item.bidCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;