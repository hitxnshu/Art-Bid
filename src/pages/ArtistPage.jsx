import React, { useState, useMemo, useCallback } from 'react';
import ArtistSearch from '../components/artists/ArtistSearch/ArtistSearch';
import ArtistGrid from '../components/artists/ArtistGrid/ArtistGrid';
import { useArtists } from '../contexts/ArtistsContext';
import styles from './ArtistPage.module.css';

/**
 * ArtistPage Component
 * Main page for browsing and searching artists
 * Combines hero section, search/filter functionality, and artist grid
 */
function ArtistPage() {
  const { artists } = useArtists();
  // State management for search and filters
  const [searchQuery, setSearchQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('');
  const [styleFilter, setStyleFilter] = useState('');

  // Memoize callbacks to prevent unnecessary re-renders of child components
  const handleSearchChange = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  const handleCountryChange = useCallback((country) => {
    setCountryFilter(country);
  }, []);

  const handleStyleChange = useCallback((style) => {
    setStyleFilter(style);
  }, []);

  // Filtering logic combining search query with country and style filters
  const filteredArtists = useMemo(() => {
    return artists.filter((artist) => {
      // Search query filter - searches across name, country, style, and description
      const matchesSearch = searchQuery === '' || 
        artist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        artist.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
        artist.style.toLowerCase().includes(searchQuery.toLowerCase()) ||
        artist.description.toLowerCase().includes(searchQuery.toLowerCase());

      // Country filter
      const matchesCountry = countryFilter === '' || artist.country === countryFilter;

      // Style filter
      const matchesStyle = styleFilter === '' || artist.style === styleFilter;

      // Return true only if all filters match
      return matchesSearch && matchesCountry && matchesStyle;
    });
  }, [searchQuery, countryFilter, styleFilter]);

  return (
    <div className={styles.artistPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Discover Global Artistic Talent</h1>
          <p>Explore the works of extraordinary artists from around the world</p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <ArtistSearch
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        countryFilter={countryFilter}
        onCountryChange={handleCountryChange}
        styleFilter={styleFilter}
        onStyleChange={handleStyleChange}
      />

      {/* Artist Grid Section */}
      <ArtistGrid artists={filteredArtists} />
    </div>
  );
}

export default ArtistPage;
