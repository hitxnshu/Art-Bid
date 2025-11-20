import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminNav from '../components/admin/AdminNav';
import artists from '../data/artists';
import { allAuctions } from '../data/auctions';
import styles from './AdminAccountOverview.module.css';

const AdminAccountOverview = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [styleFilter, setStyleFilter] = useState('');
  const [countryFilter, setCountryFilter] = useState('');
  
  // Mock data
  const [overview] = useState({
    totals: { 
      totalBidValue: 125000, 
      totalBidCount: 342, 
      maxBid: 15000 
    },
    counts: { 
      artists: artists.length, 
      auctions: allAuctions?.length || 12, 
      users: 156 
    },
    recentAuctions: [
      { title: 'Abstract Dreams', artist: 'Maya Chen', currentBid: 5200, bidCount: 12, date: '2024-01-15' },
      { title: 'Urban Landscape', artist: 'Alex Rivera', currentBid: 3800, bidCount: 8, date: '2024-01-14' },
      { title: 'Digital Harmony', artist: 'Sam Johnson', currentBid: 7500, bidCount: 15, date: '2024-01-13' }
    ],
    moderationQueue: [
      { id: 1, item: 'Artwork: "Sunset Valley"', reason: 'Copyright concern' },
      { id: 2, item: 'Artist Profile: John Doe', reason: 'Incomplete information' }
    ],
    topBidders: [
      { name: 'Gallery Modern', bids: 23, spent: 45000 },
      { name: 'Art Collector Pro', bids: 18, spent: 32000 }
    ]
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const { seriesValue, seriesCount, maxValue, maxCount, filteredArtists } = useMemo(() => {
    const mapValue = {};
    const mapCount = {};
    for (const a of overview.recentAuctions) {
      mapValue[a.date] = (mapValue[a.date] || 0) + (a.currentBid || 0);
      mapCount[a.date] = (mapCount[a.date] || 0) + (a.bidCount || 0);
    }
    const dates = Array.from(new Set([...Object.keys(mapValue), ...Object.keys(mapCount)])).sort((d1, d2) => new Date(d1) - new Date(d2));
    const seriesValue = dates.map((d) => ({ date: d, value: mapValue[d] || 0 }));
    const seriesCount = dates.map((d) => ({ date: d, value: mapCount[d] || 0 }));
    const maxValue = seriesValue.length ? Math.max(...seriesValue.map(s => s.value)) : 0;
    const maxCount = seriesCount.length ? Math.max(...seriesCount.map(s => s.value)) : 0;
    
    const filteredArtists = artists.filter(artist => {
      const matchesSearch = !searchTerm || artist.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStyle = !styleFilter || artist.style === styleFilter;
      const matchesCountry = !countryFilter || artist.country === countryFilter;
      return matchesSearch && matchesStyle && matchesCountry;
    });
    
    return { seriesValue, seriesCount, maxValue, maxCount, filteredArtists };
  }, [overview, searchTerm, styleFilter, countryFilter]);

  const handleModerationAction = (id, action) => {
    console.log(`${action} moderation item ${id}`);
  };

  const handleExportReports = () => {
    alert('Reports exported successfully!');
  };

  if (loading) {
    return (
      <>
        <AdminNav />
        <div className={styles.container} style={{ marginLeft: '250px' }}>
          <div className={styles.loadingSpinner}>
            <i className="fas fa-spinner fa-spin" style={{ marginRight: '10px' }}></i>
            Loading admin dashboard...
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <AdminNav />
      <div className={styles.container} style={{ marginLeft: '250px' }}>
      <header className={styles.header}>
        <h1 className={styles.title}>
          <i className="fas fa-tachometer-alt" style={{ marginRight: '15px' }}></i>
          Admin Dashboard
        </h1>
        <p className={styles.subtitle}>Comprehensive platform management and analytics</p>
      </header>

      <section className={styles.quickActions}>
        <button 
          className={`${styles.actionBtn} ${styles.manageArtists}`}
          onClick={() => navigate('/admin-artists')}
        >
          <i className="fas fa-users" style={{ marginRight: '8px' }}></i>
          Manage Artists
        </button>
        <button 
          className={`${styles.actionBtn} ${styles.moderation}`}
          onClick={() => navigate('/admin-moderation')}
        >
          <i className="fas fa-shield-alt" style={{ marginRight: '8px' }}></i>
          Moderation Queue
        </button>
        <button 
          className={`${styles.actionBtn} ${styles.settings}`}
          onClick={() => alert('Settings panel coming soon')}
        >
          <i className="fas fa-cog" style={{ marginRight: '8px' }}></i>
          Settings
        </button>
        <button 
          className={`${styles.actionBtn} ${styles.reports}`}
          onClick={handleExportReports}
        >
          <i className="fas fa-download" style={{ marginRight: '8px' }}></i>
          Export Reports
        </button>
      </section>

      <section className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>
            <i className="fas fa-palette" style={{ marginRight: '8px' }}></i>
            Total Artists
          </div>
          <div className={styles.statValue}>{overview.counts.artists}</div>
          <div className={`${styles.statChange} ${styles.positive}`}>+12% this month</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>
            <i className="fas fa-gavel" style={{ marginRight: '8px' }}></i>
            Active Auctions
          </div>
          <div className={styles.statValue}>{overview.counts.auctions}</div>
          <div className={`${styles.statChange} ${styles.positive}`}>+8% this week</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>
            <i className="fas fa-users" style={{ marginRight: '8px' }}></i>
            Registered Users
          </div>
          <div className={styles.statValue}>{overview.counts.users}</div>
          <div className={`${styles.statChange} ${styles.positive}`}>+25% this month</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>
            <i className="fas fa-dollar-sign" style={{ marginRight: '8px' }}></i>
            Total Revenue
          </div>
          <div className={styles.statValue}>${overview.totals.totalBidValue.toLocaleString()}</div>
          <div className={`${styles.statChange} ${styles.positive}`}>+18% this month</div>
        </div>
      </section>

      <section className={styles.contentGrid}>
        <div className={styles.sectionCard}>
          <h2 className={styles.sectionTitle}>
            <i className="fas fa-star"></i>
            Featured Artists
          </h2>
          {artists.slice(0, 5).map((a) => (
            <div key={a.name} className={styles.listItem}>
              <div className={styles.itemInfo}>
                <div className={styles.itemName}>{a.name}</div>
                <div className={styles.itemDetails}>{a.country} • {a.style}</div>
              </div>
              <div className={styles.itemStats}>
                <div>Artworks: {a.artworks?.length || 0}</div>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.sectionCard}>
          <h2 className={styles.sectionTitle}>
            <i className="fas fa-trophy"></i>
            Top Bidders
          </h2>
          {overview.topBidders.map((b) => (
            <div key={b.name} className={styles.listItem}>
              <div className={styles.itemInfo}>
                <div className={styles.itemName}>{b.name}</div>
              </div>
              <div className={styles.itemStats}>
                <div>Bids: {b.bids}</div>
                <div>Spent: ${b.spent.toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.sectionCard}>
        <h2 className={styles.sectionTitle}>
          <i className="fas fa-hammer"></i>
          Recent Auctions
        </h2>
        {overview.recentAuctions.map((a) => (
          <div key={a.title} className={styles.listItem}>
            <div className={styles.itemInfo}>
              <div className={styles.itemName}>{a.title}</div>
              <div className={styles.itemDetails}>by {a.artist}</div>
            </div>
            <div className={styles.itemStats}>
              <div>Current Bid: ${a.currentBid.toLocaleString()}</div>
              <div>Bids: {a.bidCount}</div>
            </div>
          </div>
        ))}
      </section>

      <section className={styles.contentGrid}>
        <div className={styles.sectionCard}>
          <h2 className={styles.sectionTitle}>
            <i className="fas fa-exclamation-triangle"></i>
            Moderation Queue
            {overview.moderationQueue.length > 0 && (
              <span style={{ 
                background: '#ef4444', 
                color: 'white', 
                borderRadius: '12px', 
                padding: '2px 8px', 
                fontSize: '0.8rem',
                marginLeft: '10px'
              }}>
                {overview.moderationQueue.length}
              </span>
            )}
          </h2>
          {overview.moderationQueue.map((m) => (
            <div key={m.id} className={styles.listItem}>
              <div className={styles.itemInfo}>
                <div className={styles.itemName}>{m.item}</div>
                <div className={styles.itemDetails}>Reason: {m.reason}</div>
              </div>
              <div className={styles.moderationActions}>
                <button 
                  className={styles.approveBtn}
                  onClick={() => handleModerationAction(m.id, 'approve')}
                >
                  <i className="fas fa-check"></i> Approve
                </button>
                <button 
                  className={styles.rejectBtn}
                  onClick={() => handleModerationAction(m.id, 'reject')}
                >
                  <i className="fas fa-times"></i> Reject
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.sectionCard}>
          <h2 className={styles.sectionTitle}>
            <i className="fas fa-chart-bar"></i>
            Platform Statistics
          </h2>
          <div className={styles.listItem}>
            <div className={styles.itemInfo}>
              <div className={styles.itemName}>Average Bid Value</div>
              <div className={styles.itemDetails}>Per auction</div>
            </div>
            <div className={styles.itemStats}>
              <div>${Math.round(overview.totals.totalBidValue / Math.max(overview.counts.auctions, 1)).toLocaleString()}</div>
            </div>
          </div>
          <div className={styles.listItem}>
            <div className={styles.itemInfo}>
              <div className={styles.itemName}>Total Bids Placed</div>
              <div className={styles.itemDetails}>All time</div>
            </div>
            <div className={styles.itemStats}>
              <div>{overview.totals.totalBidCount.toLocaleString()}</div>
            </div>
          </div>
          <div className={styles.listItem}>
            <div className={styles.itemInfo}>
              <div className={styles.itemName}>Highest Single Bid</div>
              <div className={styles.itemDetails}>Record amount</div>
            </div>
            <div className={styles.itemStats}>
              <div>${overview.totals.maxBid.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.searchSection}>
        <h2 className={styles.sectionTitle}>
          <i className="fas fa-search"></i>
          Artist Management
        </h2>
        <div className={styles.searchControls}>
          <input
            type="text"
            placeholder="Search artists by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
          <select 
            value={styleFilter} 
            onChange={(e) => setStyleFilter(e.target.value)}
            className={styles.filterSelect}
          >
            <option value="">All Styles</option>
            <option value="Abstract">Abstract</option>
            <option value="Contemporary">Contemporary</option>
            <option value="Realism">Realism</option>
            <option value="Digital Art">Digital Art</option>
            <option value="Impressionism">Impressionism</option>
            <option value="Sculpture">Sculpture</option>
          </select>
          <select 
            value={countryFilter} 
            onChange={(e) => setCountryFilter(e.target.value)}
            className={styles.filterSelect}
          >
            <option value="">All Countries</option>
            <option value="India">India</option>
            <option value="Japan">Japan</option>
            <option value="France">France</option>
            <option value="Brazil">Brazil</option>
            <option value="Mexico">Mexico</option>
          </select>
        </div>
        
        <div>
          <div style={{ marginBottom: '1rem', color: '#64748b' }}>
            Showing {filteredArtists.length} of {artists.length} artists
          </div>
          {filteredArtists.slice(0, 8).map((artist) => (
            <div key={artist.name} className={styles.listItem}>
              <div className={styles.itemInfo}>
                <div className={styles.itemName}>{artist.name}</div>
                <div className={styles.itemDetails}>{artist.country} • {artist.style}</div>
              </div>
              <div className={styles.itemStats}>
                <div>Artworks: {artist.artworks?.length || 0}</div>
                <div>Followers: {artist.followers || 'N/A'}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
      </div>
    </>
  );
};

export default AdminAccountOverview;