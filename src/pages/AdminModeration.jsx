import React, { useEffect, useState } from 'react';
import { approveModeration, getModeration, rejectModeration } from '../api/client';

const AdminModeration = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getModeration();
      setItems(data);
    } catch (e) {
      setError('Failed to load moderation items');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onApprove = async (id) => {
    try {
      await approveModeration(id);
      await load();
    } catch (e) { setError('Approve failed'); }
  };
  const onReject = async (id) => {
    try {
      await rejectModeration(id);
      await load();
    } catch (e) { setError('Reject failed'); }
  };

  const container = {
    minHeight: '100vh',
    padding: 24,
    backgroundImage: "linear-gradient(135deg, rgba(17,24,39,0.6), rgba(30,58,138,0.5)), url('/assets/images/urban-artwork-3.svg')",
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center'
  };
  const card = { background: '#fff', borderRadius: 12, boxShadow: '0 10px 24px rgba(0,0,0,0.08)', padding: 24 };
  const item = { display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 0', borderBottom:'1px solid #edf2f7' };

  return (
    <div style={container}>
      <div style={{ textAlign: 'center', color: '#fff', marginBottom: 12 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, textShadow: '0 3px 12px rgba(0,0,0,0.35)' }}>Moderation Queue</h1>
        <p style={{ color: 'rgba(255,255,255,0.9)' }}>Review flagged items and take action</p>
      </div>
      <div style={card}>
        {loading && <div>Loading moderation items...</div>}
        {error && <div style={{ color: '#e53e3e' }}>{error}</div>}
        {!loading && !error && items.map((m) => (
          <div key={m.id} style={item}>
            <div>
              <strong>{m.item}</strong>
              <div style={{ fontSize: 13, color: '#718096' }}>Reason: {m.reason}</div>
            </div>
            <div>
              <button style={{ padding:'6px 10px', borderRadius:8, border:'none', color:'#fff', background:'linear-gradient(135deg,#10B981,#059669)', cursor:'pointer' }} onClick={() => onApprove(m.id)}>Approve</button>
              <button style={{ padding:'6px 10px', borderRadius:8, border:'none', color:'#fff', background:'linear-gradient(135deg,#EF4444,#DC2626)', cursor:'pointer', marginLeft:8 }} onClick={() => onReject(m.id)}>Reject</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminModeration;