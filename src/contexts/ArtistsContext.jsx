import React, { createContext, useContext, useState } from 'react';
import initialArtists from '../data/artists';

const ArtistsContext = createContext();

export const useArtists = () => {
  const context = useContext(ArtistsContext);
  if (!context) {
    throw new Error('useArtists must be used within ArtistsProvider');
  }
  return context;
};

export const ArtistsProvider = ({ children }) => {
  const [artists, setArtists] = useState(() => {
    const savedArtists = localStorage.getItem('dynamicArtists');
    return savedArtists ? JSON.parse(savedArtists) : initialArtists;
  });

  const addArtist = (artistData) => {
    const newArtist = {
      id: Date.now(),
      name: artistData.name,
      email: artistData.email,
      country: 'Unknown',
      style: 'Contemporary',
      description: `${artistData.name} is a talented contemporary artist.`,
      image: '',
      artworks: [],
      exhibitions: 0,
      followers: '0'
    };
    
    const updatedArtists = [...artists, newArtist];
    setArtists(updatedArtists);
    localStorage.setItem('dynamicArtists', JSON.stringify(updatedArtists));
    return newArtist;
  };

  const addArtworkToArtist = (artistName, artwork) => {
    const updatedArtists = artists.map(artist => {
      if (artist.name === artistName) {
        return {
          ...artist,
          artworks: [...(artist.artworks || []), artwork]
        };
      }
      return artist;
    });
    
    setArtists(updatedArtists);
    localStorage.setItem('dynamicArtists', JSON.stringify(updatedArtists));
  };

  return (
    <ArtistsContext.Provider value={{ artists, addArtist, addArtworkToArtist }}>
      {children}
    </ArtistsContext.Provider>
  );
};

export default ArtistsContext;