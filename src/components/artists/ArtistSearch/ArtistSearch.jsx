import React from 'react';
import PropTypes from 'prop-types';
import styles from './ArtistSearch.module.css';
import { countries, styles as styleOptions } from '../../../data/constants';

/**
 * ArtistSearch Component
 * Provides search input and filter dropdowns for artist browsing
 * @component
 */
function ArtistSearch({
  searchQuery,
  onSearchChange,
  countryFilter,
  onCountryChange,
  styleFilter,
  onStyleChange
}) {
  const handleSearchInput = (e) => {
    onSearchChange(e.target.value);
  };

  const handleCountrySelect = (e) => {
    onCountryChange(e.target.value);
  };

  const handleStyleSelect = (e) => {
    onStyleChange(e.target.value);
  };

  const handleSearchClick = () => {
    // Search is real-time, but button provides visual feedback
    // Could be used for analytics or other purposes
  };

  return (
    <section className={styles.searchSection}>
      <div className={styles.container}>
        <div className={styles.searchContainer}>
          {/* Search Box */}
          <div className={styles.searchBox}>
            <i className={`fas fa-search ${styles.searchIcon}`}></i>
            <input
              type="text"
              id="searchInput"
              className={styles.searchInput}
              placeholder="Search artists by name, country, or style..."
              value={searchQuery}
              onChange={handleSearchInput}
            />
            <button 
              className={styles.searchBtn}
              onClick={handleSearchClick}
              aria-label="Search"
            >
              <i className="fas fa-search"></i>
            </button>
          </div>

          {/* Filter Options */}
          <div className={styles.filterOptions}>
            <select
              id="countryFilter"
              className={styles.filterSelect}
              value={countryFilter}
              onChange={handleCountrySelect}
              aria-label="Filter by country"
            >
              {countries.map((country) => (
                <option key={country.value} value={country.value}>
                  {country.label}
                </option>
              ))}
            </select>

            <select
              id="styleFilter"
              className={styles.filterSelect}
              value={styleFilter}
              onChange={handleStyleSelect}
              aria-label="Filter by style"
            >
              {styleOptions.map((style) => (
                <option key={style.value} value={style.value}>
                  {style.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </section>
  );
}

ArtistSearch.propTypes = {
  /** Current search query string */
  searchQuery: PropTypes.string.isRequired,
  /** Handler function for search input changes */
  onSearchChange: PropTypes.func.isRequired,
  /** Current country filter value */
  countryFilter: PropTypes.string.isRequired,
  /** Handler function for country filter changes */
  onCountryChange: PropTypes.func.isRequired,
  /** Current style filter value */
  styleFilter: PropTypes.string.isRequired,
  /** Handler function for style filter changes */
  onStyleChange: PropTypes.func.isRequired
};

export default ArtistSearch;
