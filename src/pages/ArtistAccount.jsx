import React from 'react';
import ImageWithFallback from '../components/common/ImageWithFallback/ImageWithFallback';
import { FALLBACK_IMAGES } from '../utils/imageHelpers';
import styles from './ArtistAccount.module.css';

/**
 * ArtistAccount Component
 * Displays artist profile, uploaded artworks gallery, sales statistics, and recent activity
 */
function ArtistAccount() {
  // Placeholder artist data
  const artist = {
    name: 'Yayoi Kusama',
    email: 'yayoi.kusama@artbid.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    specialty: 'Contemporary Art',
    bio: 'Japanese contemporary artist known for polka dots and infinity installations.',
    memberSince: 'January 2023'
  };

  // Placeholder artworks data
  const artworks = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400',
      title: 'Infinity Dots',
      status: 'active',
      currentBid: 3200,
      views: 1250,
      bids: 24
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=400',
      title: 'Pumpkin Dreams',
      status: 'sold',
      soldPrice: 4500,
      soldDate: 'March 10, 2024'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400',
      title: 'Cosmic Reflection',
      status: 'active',
      currentBid: 2800,
      views: 980,
      bids: 18
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=400',
      title: 'Obliteration Room',
      status: 'sold',
      soldPrice: 5200,
      soldDate: 'February 15, 2024'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1549887534-1541e9326642?w=400',
      title: 'Yellow Garden',
      status: 'active',
      currentBid: 3600,
      views: 1450,
      bids: 31
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=400',
      title: 'Narcissus Garden',
      status: 'active',
      currentBid: 4100,
      views: 1820,
      bids: 42
    }
  ];

  // Sales statistics
  const statistics = {
    totalSales: 28500,
    artworksSold: 12,
    activeAuctions: 4,
    totalFollowers: '15.2K'
  };

  // Recent activity data
  const recentActivity = [
    {
      id: 1,
      type: 'bid',
      message: 'New bid placed on "Infinity Dots"',
      time: '2 hours ago',
      icon: 'fa-gavel'
    },
    {
      id: 2,
      type: 'sale',
      message: 'Artwork "Pumpkin Dreams" sold for $4,500',
      time: '1 day ago',
      icon: 'fa-check-circle'
    },
    {
      id: 3,
      type: 'view',
      message: 'Your profile was viewed 45 times',
      time: '2 days ago',
      icon: 'fa-eye'
    },
    {
      id: 4,
      type: 'follower',
      message: '12 new followers this week',
      time: '3 days ago',
      icon: 'fa-user-plus'
    }
  ];

  const handleEditProfile = () => {
    console.log('Edit profile clicked');
    // Placeholder functionality
  };

  const handleUploadArtwork = () => {
    console.log('Upload artwork clicked');
    // Placeholder functionality
  };

  const handleViewArtwork = (artworkId) => {
    console.log('View artwork:', artworkId);
    // Placeholder functionality
  };

  return (
    <div className={styles.artistAccount}>
      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div className={styles.container}>
          <h1 className={styles.pageTitle}>Artist Dashboard</h1>
        </div>
      </div>

      <div className={styles.container}>
        {/* Artist Profile Section */}
        <section className={styles.profileSection}>
          <div className={styles.profileCard}>
            <div className={styles.profileHeader}>
              <div className={styles.avatarContainer}>
                <img 
                  src={artist.avatar} 
                  alt={artist.name}
                  className={styles.avatar}
                />
              </div>
              <div className={styles.profileInfo}>
                <h2 className={styles.artistName}>{artist.name}</h2>
                <p className={styles.specialty}>
                  <i className="fas fa-palette"></i> {artist.specialty}
                </p>
                <p className={styles.bio}>{artist.bio}</p>
                <p className={styles.memberSince}>
                  <i className="fas fa-calendar-alt"></i> Member since {artist.memberSince}
                </p>
              </div>
            </div>
            <button 
              className={styles.editButton}
              onClick={handleEditProfile}
            >
              <i className="fas fa-edit"></i> Edit Profile
            </button>
          </div>
        </section>

        {/* Sales Statistics Section */}
        <section className={styles.statsSection}>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>
                <i className="fas fa-dollar-sign"></i>
              </div>
              <div className={styles.statContent}>
                <h3 className={styles.statValue}>${statistics.totalSales.toLocaleString()}</h3>
                <p className={styles.statLabel}>Total Sales</p>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>
                <i className="fas fa-check-circle"></i>
              </div>
              <div className={styles.statContent}>
                <h3 className={styles.statValue}>{statistics.artworksSold}</h3>
                <p className={styles.statLabel}>Artworks Sold</p>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>
                <i className="fas fa-gavel"></i>
              </div>
              <div className={styles.statContent}>
                <h3 className={styles.statValue}>{statistics.activeAuctions}</h3>
                <p className={styles.statLabel}>Active Auctions</p>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>
                <i className="fas fa-users"></i>
              </div>
              <div className={styles.statContent}>
                <h3 className={styles.statValue}>{statistics.totalFollowers}</h3>
                <p className={styles.statLabel}>Total Followers</p>
              </div>
            </div>
          </div>
        </section>

        {/* Uploaded Artworks Gallery Section */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              <i className="fas fa-images"></i> My Artworks
            </h2>
            <button 
              className={styles.uploadButton}
              onClick={handleUploadArtwork}
            >
              <i className="fas fa-plus"></i> Upload New Artwork
            </button>
          </div>
          {artworks.length > 0 ? (
            <div className={styles.artworksGrid}>
              {artworks.map(artwork => (
                <div key={artwork.id} className={styles.artworkCard}>
                  <div className={styles.artworkImage}>
                    <ImageWithFallback
                      src={artwork.image}
                      fallbackSrc={FALLBACK_IMAGES.artwork}
                      alt={artwork.title}
                      loading="lazy"
                    />
                    <span className={`${styles.statusBadge} ${styles[artwork.status]}`}>
                      {artwork.status === 'active' ? (
                        <>
                          <i className="fas fa-circle"></i> Active
                        </>
                      ) : (
                        <>
                          <i className="fas fa-check"></i> Sold
                        </>
                      )}
                    </span>
                  </div>
                  <div className={styles.artworkContent}>
                    <h3 className={styles.artworkTitle}>{artwork.title}</h3>
                    {artwork.status === 'active' ? (
                      <div className={styles.artworkStats}>
                        <div className={styles.artworkStat}>
                          <span className={styles.statLabel}>Current Bid:</span>
                          <span className={styles.statValue}>${artwork.currentBid.toLocaleString()}</span>
                        </div>
                        <div className={styles.artworkMeta}>
                          <span className={styles.metaItem}>
                            <i className="fas fa-eye"></i> {artwork.views}
                          </span>
                          <span className={styles.metaItem}>
                            <i className="fas fa-gavel"></i> {artwork.bids}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className={styles.soldInfo}>
                        <div className={styles.soldPrice}>
                          <span className={styles.statLabel}>Sold for:</span>
                          <span className={styles.statValue}>${artwork.soldPrice.toLocaleString()}</span>
                        </div>
                        <p className={styles.soldDate}>
                          <i className="fas fa-calendar"></i> {artwork.soldDate}
                        </p>
                      </div>
                    )}
                    <button 
                      className={styles.viewButton}
                      onClick={() => handleViewArtwork(artwork.id)}
                    >
                      <i className="fas fa-eye"></i> View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <i className="fas fa-images"></i>
              <p>You haven't uploaded any artworks yet.</p>
              <button 
                className={styles.uploadButtonLarge}
                onClick={handleUploadArtwork}
              >
                <i className="fas fa-plus"></i> Upload Your First Artwork
              </button>
            </div>
          )}
        </section>

        {/* Recent Activity Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <i className="fas fa-bell"></i> Recent Activity
          </h2>
          {recentActivity.length > 0 ? (
            <div className={styles.activityList}>
              {recentActivity.map(activity => (
                <div key={activity.id} className={styles.activityItem}>
                  <div className={`${styles.activityIcon} ${styles[activity.type]}`}>
                    <i className={`fas ${activity.icon}`}></i>
                  </div>
                  <div className={styles.activityContent}>
                    <p className={styles.activityMessage}>{activity.message}</p>
                    <span className={styles.activityTime}>{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <i className="fas fa-bell"></i>
              <p>No recent activity to display.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default ArtistAccount;
