import React, { useEffect, useMemo, useState } from 'react';
import { getArtists } from '../api/client';

const AdminArtists = () => {
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [q, setQ] = useState('');
  const [style, setStyle] = useState('');
  const [country, setCountry] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const data = await getArtists();
        if (active) setArtists(data);
      } catch (e) {
        setError('Failed to load artists');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  const filtered = useMemo(() => {
    return artists.filter(a => (
      (!q || a.name.toLowerCase().includes(q.toLowerCase())) &&
      (!style || a.style === style) &&
      (!country || a.country === country)
    ));
  }, [artists, q, style, country]);

  const container = {
    minHeight: '100vh',
    padding: 24,
    backgroundImage: "linear-gradient(135deg, rgba(17,24,39,0.6), rgba(30,58,138,0.5)), url('/assets/images/urban-artwork-2.svg')",
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center'
  };
  const card = { background: '#fff', borderRadius: 12, boxShadow: '0 10px 24px rgba(0,0,0,0.08)', padding: 24 };
  const grid = { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 };
  const item = { borderBottom: '1px solid #edf2f7', padding: '10px 0' };

  return (
    <div style={container}>
      <div style={{ textAlign: 'center', color: '#fff', marginBottom: 12 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, textShadow: '0 3px 12px rgba(0,0,0,0.35)' }}>Manage Artists</h1>
        <p style={{ color: 'rgba(255,255,255,0.9)' }}>Search, filter, and review artist profiles</p>
      </div>
      <div style={card}>
        <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name" style={{ flex:1, padding:'10px 12px', border:'1px solid #e2e8f0', borderRadius:10 }} />
          <select value={style} onChange={(e) => setStyle(e.target.value)} style={{ padding:'10px 12px', border:'1px solid #e2e8f0', borderRadius:10 }}>
            <option value="">All Styles</option>
            <option>Abstract</option>
            <option>Contemporary</option>
            <option>Realism</option>
            <option>Digital Art</option>
            <option>Impressionism</option>
            <option>Sculpture</option>
          </select>
          <select value={country} onChange={(e) => setCountry(e.target.value)} style={{ padding:'10px 12px', border:'1px solid #e2e8f0', borderRadius:10 }}>
            <option value="">All Countries</option>
            <option>India</option>
            <option>Japan</option>
            <option>France</option>
            <option>Brazil</option>
            <option>Mexico</option>
          </select>
        </div>
        {loading && <div>Loading artists...</div>}
        {error && <div style={{ color: '#e53e3e' }}>{error}</div>}
        {!loading && !error && (
          <div style={grid}>
            {filtered.map((a) => (
              <div key={a.id} style={item}>
                <strong>{a.name}</strong>
                <div style={{ color:'#718096', fontSize:13 }}>{a.country} • {a.style}</div>
                <div style={{ fontSize:13 }}>Exhibitions: {a.exhibitions}</div>
                <div style={{ fontSize:13 }}>Followers: {a.followers}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminArtists;