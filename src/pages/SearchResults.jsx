import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import artists from '../data/artists';
import { allAuctions } from '../data/auctions';
import ArtistCard from '../components/artists/ArtistCard/ArtistCard';
import AuctionItem from '../components/auction/AuctionItem/AuctionItem';
import SearchBar from '../components/common/SearchBar/SearchBar';
import styles from './SearchResults.module.css';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [activeTab, setActiveTab] = useState('all');

  const searchResults = useMemo(() => {
    if (!query.trim()) return { artists: [], auctions: [] };

    const searchTerm = query.toLowerCase();
    
    const matchedArtists = artists.filter(artist =>
      artist.name.toLowerCase().includes(searchTerm) ||
      artist.style.toLowerCase().includes(searchTerm) ||
      artist.country.toLowerCase().includes(searchTerm)
    );

    const matchedAuctions = allAuctions.filter(auction =>
      auction.title.toLowerCase().includes(searchTerm) ||
      auction.artist.toLowerCase().includes(searchTerm)
    );

    return { artists: matchedArtists, auctions: matchedAuctions };
  }, [query]);

  const totalResults = searchResults.artists.length + searchResults.auctions.length;

  const handleNewSearch = (newQuery) => {
    window.location.href = `/search?q=${encodeURIComponent(newQuery)}`;
  };

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.container}>
          <h1>Search Results</h1>
          <SearchBar placeholder="Search again..." onSearch={handleNewSearch} />
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.resultsHeader}>
          <h2>
            {totalResults > 0 
              ? `Found ${totalResults} results for "${query}"`
              : `No results found for "${query}"`
            }
          </h2>
          
          {totalResults > 0 && (
            <div className={styles.tabs}>
              <button 
                className={`${styles.tab} ${activeTab === 'all' ? styles.active : ''}`}
                onClick={() => setActiveTab('all')}
              >
                All ({totalResults})
              </button>
              <button 
                className={`${styles.tab} ${activeTab === 'artists' ? styles.active : ''}`}
                onClick={() => setActiveTab('artists')}
              >
                Artists ({searchResults.artists.length})
              </button>
              <button 
                className={`${styles.tab} ${activeTab === 'auctions' ? styles.active : ''}`}
                onClick={() => setActiveTab('auctions')}
              >
                Auctions ({searchResults.auctions.length})
              </button>
            </div>
          )}
        </div>

        {totalResults > 0 ? (
          <div className={styles.results}>
            {(activeTab === 'all' || activeTab === 'artists') && searchResults.artists.length > 0 && (
              <section className={styles.section}>
                <h3>Artists</h3>
                <div className={styles.artistsGrid}>
                  {searchResults.artists.map(artist => (
                    <ArtistCard key={artist.id} artist={artist} />
                  ))}
                </div>
              </section>
            )}

            {(activeTab === 'all' || activeTab === 'auctions') && searchResults.auctions.length > 0 && (
              <section className={styles.section}>
                <h3>Auctions</h3>
                <div className={styles.auctionsGrid}>
                  {searchResults.auctions.map(auction => (
                    <AuctionItem key={auction.id} auction={auction} />
                  ))}
                </div>
              </section>
            )}
          </div>
        ) : (
          <div className={styles.noResults}>
            <i className="fas fa-search"></i>
            <h3>No results found</h3>
            <p>Try searching with different keywords or browse our categories.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;