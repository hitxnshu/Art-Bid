import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useArtists } from '../contexts/ArtistsContext';
import { useAuctions } from '../contexts/AuctionsContext';
import styles from './ArtistDashboard.module.css';

const ArtistDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [uploadedArtworks, setUploadedArtworks] = useState([]);
  
  // Get logged in artist name from localStorage or default
  const fullName = localStorage.getItem('artistName') || 'Artist';
  const firstName = fullName.split(' ')[0];
  const artistEmail = localStorage.getItem('artistEmail') || 'artist@artbid.com';
  
  const currentArtist = {
    name: firstName,
    email: artistEmail,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    style: 'Contemporary',
    country: 'Unknown'
  };

  const stats = useMemo(() => {
    const activeAuctions = uploadedArtworks.filter(a => a.status === 'active');
    const soldAuctions = uploadedArtworks.filter(a => a.status === 'sold');
    const totalRevenue = soldAuctions.reduce((sum, a) => sum + (a.price || 0), 0);
    const totalViews = uploadedArtworks.reduce((sum, a) => sum + (a.views || 0), 0);
    
    return {
      totalArtworks: uploadedArtworks.length,
      activeAuctions: activeAuctions.length,
      soldArtworks: soldAuctions.length,
      totalRevenue,
      totalViews,
      followers: 0
    };
  }, [uploadedArtworks]);

  const handleLogout = () => {
    localStorage.removeItem('artistAuth');
    localStorage.removeItem('artistName');
    localStorage.removeItem('artistEmail');
    navigate('/artist-login');
  };

  const { addArtworkToArtist } = useArtists();
  const { addAuction } = useAuctions();

  const handleUploadArtwork = (artworkData) => {
    const newArtwork = {
      id: Date.now(),
      title: artworkData.title,
      image: artworkData.image,
      price: artworkData.price,
      description: artworkData.description,
      status: 'active',
      views: 0,
      watchers: 0,
      uploadDate: new Date().toLocaleDateString(),
      year: new Date().getFullYear().toString(),
      medium: 'Mixed Media',
      dimensions: 'Various'
    };
    
    // Add to uploaded artworks state
    setUploadedArtworks(prev => [...prev, newArtwork]);
    
    // Add to artist's portfolio in context
    addArtworkToArtist(currentArtist.name, newArtwork);
    
    // Add to auctions for public viewing
    addAuction(artworkData, currentArtist.name);
  };

  return (
    <div className={styles.dashboard}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.artistInfo}>
            <img src={currentArtist.image} alt={currentArtist.name} className={styles.avatar} />
            <div>
              <h1>{currentArtist.name}</h1>
              <p>{currentArtist.style} • {currentArtist.country}</p>
            </div>
          </div>
          <div className={styles.headerActions}>
            <button className={styles.uploadBtn} onClick={() => navigate('/artist-upload')}>
              <i className="fas fa-plus"></i> Upload Artwork
            </button>
            <button className={styles.logoutBtn} onClick={handleLogout}>
              <i className="fas fa-sign-out-alt"></i> Logout
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className={styles.tabs}>
        {[
          { id: 'overview', label: 'Overview', icon: 'fas fa-chart-line' },
          { id: 'artworks', label: 'My Artworks', icon: 'fas fa-images' },
          { id: 'upload', label: 'Upload Artwork', icon: 'fas fa-plus' },
          { id: 'sales', label: 'Sales & Analytics', icon: 'fas fa-dollar-sign' },
          { id: 'profile', label: 'Profile Settings', icon: 'fas fa-user-cog' }
        ].map(tab => (
          <button
            key={tab.id}
            className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <i className={tab.icon}></i>
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Content */}
      <main className={styles.content}>
        {activeTab === 'overview' && (
          <div className={styles.overview}>
            {/* Stats Cards */}
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <div className={styles.statIcon}>
                  <i className="fas fa-images"></i>
                </div>
                <div className={styles.statInfo}>
                  <h3>{stats.totalArtworks}</h3>
                  <p>Total Artworks</p>
                </div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statIcon}>
                  <i className="fas fa-gavel"></i>
                </div>
                <div className={styles.statInfo}>
                  <h3>{stats.activeAuctions}</h3>
                  <p>Active Auctions</p>
                </div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statIcon}>
                  <i className="fas fa-check-circle"></i>
                </div>
                <div className={styles.statInfo}>
                  <h3>{stats.soldArtworks}</h3>
                  <p>Sold Artworks</p>
                </div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statIcon}>
                  <i className="fas fa-dollar-sign"></i>
                </div>
                <div className={styles.statInfo}>
                  <h3>${stats.totalRevenue.toLocaleString()}</h3>
                  <p>Total Revenue</p>
                </div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statIcon}>
                  <i className="fas fa-eye"></i>
                </div>
                <div className={styles.statInfo}>
                  <h3>{stats.totalViews.toLocaleString()}</h3>
                  <p>Total Views</p>
                </div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statIcon}>
                  <i className="fas fa-users"></i>
                </div>
                <div className={styles.statInfo}>
                  <h3>{stats.followers}</h3>
                  <p>Followers</p>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className={styles.recentActivity}>
              <h2>Recent Activity</h2>
              <div className={styles.activityList}>
                <div className={styles.activityItem}>
                  <i className="fas fa-gavel"></i>
                  <div>
                    <p>New bid on "Infinity Mirror Room" - $125,500</p>
                    <span>2 hours ago</span>
                  </div>
                </div>
                <div className={styles.activityItem}>
                  <i className="fas fa-eye"></i>
                  <div>
                    <p>Your profile was viewed 45 times today</p>
                    <span>4 hours ago</span>
                  </div>
                </div>
                <div className={styles.activityItem}>
                  <i className="fas fa-user-plus"></i>
                  <div>
                    <p>15 new followers this week</p>
                    <span>1 day ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'artworks' && (
          <div className={styles.artworks}>
            <div className={styles.sectionHeader}>
              <h2>My Artworks ({uploadedArtworks.length})</h2>
              <button className={styles.uploadBtn} onClick={() => setActiveTab('upload')}>
                <i className="fas fa-plus"></i> Upload New
              </button>
            </div>
            {uploadedArtworks.length > 0 ? (
              <div className={styles.artworkGrid}>
                {uploadedArtworks.map(artwork => (
                  <div key={artwork.id} className={styles.artworkCard}>
                    <div className={styles.artworkImage}>
                      <img src={artwork.image} alt={artwork.title} />
                      <span className={`${styles.statusBadge} ${styles[artwork.status]}`}>
                        {artwork.status}
                      </span>
                    </div>
                    <div className={styles.artworkInfo}>
                      <h3>{artwork.title}</h3>
                      <p>{artwork.uploadDate}</p>
                      <div className={styles.artworkStats}>
                        <span><i className="fas fa-eye"></i> {artwork.views}</span>
                        <span><i className="fas fa-heart"></i> {artwork.watchers}</span>
                      </div>
                      <div className={styles.currentBid}>
                        Price: ${artwork.price?.toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className={styles.emptyState}>
                <i className="fas fa-images"></i>
                <h3>No artworks uploaded yet</h3>
                <p>Start building your portfolio by uploading your first artwork</p>
                <button className={styles.uploadBtnLarge} onClick={() => setActiveTab('upload')}>
                  <i className="fas fa-plus"></i> Upload Your First Artwork
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'sales' && (
          <div className={styles.sales}>
            <h2>Sales & Analytics</h2>
            {uploadedArtworks.length > 0 ? (
              <div className={styles.salesGrid}>
                <div className={styles.salesCard}>
                  <h3>Revenue Overview</h3>
                  <div className={styles.revenueChart}>
                    <div className={styles.chartPlaceholder}>
                      <i className="fas fa-chart-bar"></i>
                      <p>Revenue: ${stats.totalRevenue.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
                <div className={styles.salesCard}>
                  <h3>Top Performing Artworks</h3>
                  <div className={styles.topArtworks}>
                    {uploadedArtworks.slice(0, 3).map(artwork => (
                      <div key={artwork.id} className={styles.topArtwork}>
                        <img src={artwork.image} alt={artwork.title} />
                        <div>
                          <h4>{artwork.title}</h4>
                          <p>${artwork.price?.toLocaleString() || 'N/A'}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className={styles.emptyState}>
                <i className="fas fa-chart-bar"></i>
                <h3>No sales data available</h3>
                <p>Upload artworks to start tracking your sales performance</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'upload' && (
          <div className={styles.upload}>
            <h2>Upload New Artwork</h2>
            <div className={styles.uploadForm}>
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                const artworkData = {
                  title: formData.get('title'),
                  image: formData.get('image') || 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&q=80',
                  price: parseInt(formData.get('price')),
                  description: formData.get('description')
                };
                handleUploadArtwork(artworkData);
                setActiveTab('artworks');
                e.target.reset();
              }}>
                <div className={styles.formGroup}>
                  <label>Artwork Title</label>
                  <input type="text" name="title" required />
                </div>
                <div className={styles.formGroup}>
                  <label>Image URL</label>
                  <input type="url" name="image" placeholder="https://example.com/image.jpg" />
                </div>
                <div className={styles.formGroup}>
                  <label>Starting Price ($)</label>
                  <input type="number" name="price" min="1" required />
                </div>
                <div className={styles.formGroup}>
                  <label>Description</label>
                  <textarea name="description" rows="4" required></textarea>
                </div>
                <div className={styles.formActions}>
                  <button type="submit" className={styles.submitBtn}>
                    <i className="fas fa-upload"></i> Upload Artwork
                  </button>
                  <button type="button" className={styles.cancelBtn} onClick={() => setActiveTab('artworks')}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className={styles.profile}>
            <h2>Profile Settings</h2>
            <div className={styles.profileForm}>
              <div className={styles.formGroup}>
                <label>Artist Name</label>
                <input type="text" value={currentArtist.name} readOnly />
              </div>
              <div className={styles.formGroup}>
                <label>Email</label>
                <input type="email" value={currentArtist.email} readOnly />
              </div>
              <div className={styles.formGroup}>
                <label>Art Style</label>
                <input type="text" value={currentArtist.style} readOnly />
              </div>
              <div className={styles.formGroup}>
                <label>Country</label>
                <input type="text" value={currentArtist.country} readOnly />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ArtistDashboard;