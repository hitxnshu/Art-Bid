import { useState, useEffect, useMemo } from 'react';

/**
 * Custom hook for filtering items based on search query
 * @param {Array} items - Array of items to search through
 * @param {Array} searchFields - Array of field names to search in
 * @returns {Object} - { query, setQuery, filteredItems }
 */
function useSearch(items, searchFields = []) {
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    if (!query.trim()) {
      return items;
    }

    const lowerQuery = query.toLowerCase().trim();

    return items.filter(item => {
      // Search across all specified fields
      return searchFields.some(field => {
        const value = getNestedValue(item, field);
        
        if (value === null || value === undefined) {
          return false;
        }

        // Convert value to string and search
        return String(value).toLowerCase().includes(lowerQuery);
      });
    });
  }, [items, query, searchFields]);

  return { query, setQuery, filteredItems };
}

/**
 * Helper function to get nested object values using dot notation
 * @param {Object} obj - Object to search in
 * @param {String} path - Path to value (e.g., 'user.name')
 * @returns {*} - Value at path or null
 */
function getNestedValue(obj, path) {
  return path.split('.').reduce((current, key) => {
    return current?.[key];
  }, obj);
}

export default useSearch;
