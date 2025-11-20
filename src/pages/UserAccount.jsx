import React from 'react';
import ImageWithFallback from '../components/common/ImageWithFallback/ImageWithFallback';
import { FALLBACK_IMAGES } from '../utils/imageHelpers';
import styles from './UserAccount.module.css';

/**
 * UserAccount Component
 * Displays user profile, active bids, purchase history, and saved artworks
 */
function UserAccount() {
  // Placeholder user data
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: 'https://via.placeholder.com/150',
    memberSince: 'January 2024'
  };

  // Placeholder active bids data
  const activeBids = [
    {
      id: 1,
      artworkImage: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400',
      title: 'Abstract Composition',
      artist: 'Yayoi Kusama',
      currentBid: 2500,
      yourBid: 2450,
      status: 'outbid',
      timeLeft: '2h 15m'
    },
    {
      id: 2,
      artworkImage: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=400',
      title: 'Water Lilies Series',
      artist: 'Claude Monet',
      currentBid: 3200,
      yourBid: 3200,
      status: 'winning',
      timeLeft: '5h 42m'
    },
    {
      id: 3,
      artworkImage: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400',
      title: 'Modern Sculpture',
      artist: 'Ben Enwonwu',
      currentBid: 1800,
      yourBid: 1800,
      status: 'winning',
      timeLeft: '1h 30m'
    }
  ];

  // Placeholder purchase history data
  const purchaseHistory = [
    {
      id: 1,
      artworkImage: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=400',
      title: 'Sunset Over Mountains',
      artist: 'Emily Carr',
      finalPrice: 1850,
      purchaseDate: 'March 15, 2024'
    },
    {
      id: 2,
      artworkImage: 'https://images.unsplash.com/photo-1549887534-1541e9326642?w=400',
      title: 'Digital Dreams',
      artist: 'Nam June Paik',
      finalPrice: 2200,
      purchaseDate: 'February 28, 2024'
    },
    {
      id: 3,
      artworkImage: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=400',
      title: 'Portrait Study',
      artist: 'Frida Kahlo',
      finalPrice: 3500,
      purchaseDate: 'January 20, 2024'
    }
  ];

  // Placeholder saved artworks data
  const savedArtworks = [
    {
      id: 1,
      artworkImage: 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=400',
      title: 'Contemporary Vision',
      artist: 'Hassan Hajjaj',
      startingBid: 1200
    },
    {
      id: 2,
      artworkImage: 'https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=400',
      title: 'Geometric Patterns',
      artist: 'Beatriz Milhazes',
      startingBid: 1500
    },
    {
      id: 3,
      artworkImage: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=400',
      title: 'Nature Abstract',
      artist: 'Sidney Nolan',
      startingBid: 980
    },
    {
      id: 4,
      artworkImage: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=400',
      title: 'Cultural Heritage',
      artist: 'Raja Ravi Varma',
      startingBid: 2100
    }
  ];

  const handleEditProfile = () => {
    console.log('Edit profile clicked');
    // Placeholder functionality
  };

  const handleRemoveSaved = (artworkId) => {
    console.log('Remove saved artwork:', artworkId);
    // Placeholder functionality
  };

  return (
    <div className={styles.userAccount}>
      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div className={styles.container}>
          <h1 className={styles.pageTitle}>My Account</h1>
        </div>
      </div>

      <div className={styles.container}>
        {/* Profile Information Section */}
        <section className={styles.profileSection}>
          <div className={styles.profileCard}>
            <div className={styles.profileHeader}>
              <div className={styles.avatarContainer}>
                <img 
                  src={user.avatar} 
                  alt={user.name}
                  className={styles.avatar}
                />
              </div>
              <div className={styles.profileInfo}>
                <h2 className={styles.userName}>{user.name}</h2>
                <p className={styles.userEmail}>{user.email}</p>
                <p className={styles.memberSince}>
                  <i className="fas fa-calendar-alt"></i> Member since {user.memberSince}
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

        {/* Active Bids Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <i className="fas fa-gavel"></i> Active Bids
          </h2>
          {activeBids.length > 0 ? (
            <div className={styles.bidsGrid}>
              {activeBids.map(bid => (
                <div key={bid.id} className={styles.bidCard}>
                  <div className={styles.bidImage}>
                    <ImageWithFallback
                      src={bid.artworkImage}
                      fallbackSrc={FALLBACK_IMAGES.artwork}
                      alt={bid.title}
                      loading="lazy"
                    />
                    <span className={`${styles.statusBadge} ${styles[bid.status]}`}>
                      {bid.status === 'winning' ? (
                        <>
                          <i className="fas fa-trophy"></i> Winning
                        </>
                      ) : (
                        <>
                          <i className="fas fa-exclamation-circle"></i> Outbid
                        </>
                      )}
                    </span>
                  </div>
                  <div className={styles.bidContent}>
                    <h3 className={styles.bidTitle}>{bid.title}</h3>
                    <p className={styles.bidArtist}>by {bid.artist}</p>
                    <div className={styles.bidDetails}>
                      <div className={styles.bidInfo}>
                        <span className={styles.label}>Your Bid:</span>
                        <span className={styles.amount}>${bid.yourBid.toLocaleString()}</span>
                      </div>
                      <div className={styles.bidInfo}>
                        <span className={styles.label}>Current Bid:</span>
                        <span className={styles.amount}>${bid.currentBid.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className={styles.bidFooter}>
                      <span className={styles.timeLeft}>
                        <i className="fas fa-clock"></i> {bid.timeLeft} left
                      </span>
                      <button className={styles.bidButton}>
                        Place Higher Bid
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <i className="fas fa-gavel"></i>
              <p>You don't have any active bids yet.</p>
              <a href="/auction" className={styles.browseLink}>Browse Auctions</a>
            </div>
          )}
        </section>

        {/* Purchase History Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <i className="fas fa-shopping-bag"></i> Purchase History
          </h2>
          {purchaseHistory.length > 0 ? (
            <div className={styles.purchaseList}>
              {purchaseHistory.map(purchase => (
                <div key={purchase.id} className={styles.purchaseItem}>
                  <div className={styles.purchaseImage}>
                    <ImageWithFallback
                      src={purchase.artworkImage}
                      fallbackSrc={FALLBACK_IMAGES.artwork}
                      alt={purchase.title}
                      loading="lazy"
                    />
                  </div>
                  <div className={styles.purchaseContent}>
                    <h3 className={styles.purchaseTitle}>{purchase.title}</h3>
                    <p className={styles.purchaseArtist}>by {purchase.artist}</p>
                    <p className={styles.purchaseDate}>
                      <i className="fas fa-calendar"></i> {purchase.purchaseDate}
                    </p>
                  </div>
                  <div className={styles.purchasePrice}>
                    <span className={styles.priceLabel}>Final Price</span>
                    <span className={styles.priceAmount}>${purchase.finalPrice.toLocaleString()}</span>
                  </div>
                  <button className={styles.viewButton}>
                    <i className="fas fa-eye"></i> View Details
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <i className="fas fa-shopping-bag"></i>
              <p>You haven't made any purchases yet.</p>
              <a href="/auction" className={styles.browseLink}>Start Bidding</a>
            </div>
          )}
        </section>

        {/* Saved Artworks Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <i className="fas fa-heart"></i> Saved Artworks
          </h2>
          {savedArtworks.length > 0 ? (
            <div className={styles.savedGrid}>
              {savedArtworks.map(artwork => (
                <div key={artwork.id} className={styles.savedCard}>
                  <div className={styles.savedImage}>
                    <ImageWithFallback
                      src={artwork.artworkImage}
                      fallbackSrc={FALLBACK_IMAGES.artwork}
                      alt={artwork.title}
                      loading="lazy"
                    />
                    <button 
                      className={styles.removeButton}
                      onClick={() => handleRemoveSaved(artwork.id)}
                      title="Remove from saved"
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                  <div className={styles.savedContent}>
                    <h3 className={styles.savedTitle}>{artwork.title}</h3>
                    <p className={styles.savedArtist}>by {artwork.artist}</p>
                    <div className={styles.savedFooter}>
                      <span className={styles.startingBid}>
                        Starting at ${artwork.startingBid.toLocaleString()}
                      </span>
                      <button className={styles.viewAuctionButton}>
                        View Auction
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <i className="fas fa-heart"></i>
              <p>You haven't saved any artworks yet.</p>
              <a href="/artists" className={styles.browseLink}>Discover Artists</a>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default UserAccount;
