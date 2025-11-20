// Auction Items Data
// Note: endTime is calculated dynamically based on current time
// For featured auctions on home page, we use a fixed countdown
// For auction page, each item has different end times

// Helper function to create end time from now
const createEndTime = (minutesFromNow) => {
  const now = new Date();
  return new Date(now.getTime() + minutesFromNow * 60 * 1000);
};

// Featured auctions for home page (3 items)
export const featuredAuctions = [
  {
    id: '1',
    title: "Abstract Harmony",
    artist: "Sarah Johnson",
    artistLink: "/artist/sarah-johnson",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&q=80",
    fallbackImage: "/assets/images/abstract-artwork-1.svg",
    currentBid: 420,
    bidCount: 15,
    featured: true
  },
  {
    id: '2',
    title: "Urban Perspective",
    artist: "Michael Chen",
    artistLink: "/artist/michael-chen",
    image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=500&q=80",
    fallbackImage: "/assets/images/urban-artwork-1.svg",
    currentBid: 350,
    bidCount: 8,
    featured: false
  },
  {
    id: '3',
    title: "Serene Landscape",
    artist: "Emma Davis",
    artistLink: "/artist/emma-davis",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=80",
    fallbackImage: "/assets/images/landscape-artwork-1.svg",
    currentBid: 275,
    bidCount: 12,
    featured: false
  }
];

// All auction items for auction page (7 items)
export const allAuctions = [
  {
    id: '1',
    title: "Crimson Horizon",
    artist: "Eleanor Vance",
    artistLink: "/artist/eleanor-vance",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=500&q=80",
    currentBid: 1800,
    bidCount: 23,
    endTime: createEndTime(45), // Ends in 45 minutes
    featured: false
  },
  {
    id: '2',
    title: "Valley Mist",
    artist: "Samuel Finch",
    artistLink: "/artist/samuel-finch",
    image: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=500&q=80",
    currentBid: 2200,
    bidCount: 31,
    endTime: createEndTime(150), // Ends in 2 hours and 30 minutes
    featured: false
  },
  {
    id: '3',
    title: "Coastal Sunset",
    artist: "Clara Monroe",
    artistLink: "/artist/clara-monroe",
    image: "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?w=500&q=80",
    currentBid: 1500,
    bidCount: 18,
    endTime: createEndTime(240), // Ends in 4 hours
    featured: false
  },
  {
    id: '4',
    title: "Prags Lake",
    artist: "Julian Abernathy",
    artistLink: "/artist/julian-abernathy",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=500&q=80",
    currentBid: 3100,
    bidCount: 42,
    endTime: createEndTime(315), // Ends in 5 hours and 15 minutes
    featured: false
  },
  {
    id: '5',
    title: "Forest Light",
    artist: "Eleanor Vance",
    artistLink: "/artist/eleanor-vance",
    image: "https://images.unsplash.com/photo-1473625247510-8ceb1760943f?w=500&q=80",
    currentBid: 2500,
    bidCount: 27,
    endTime: createEndTime(360), // Ends in 6 hours
    featured: false
  },
  {
    id: '6',
    title: "Emerald Hills",
    artist: "Samuel Finch",
    artistLink: "/artist/samuel-finch",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=500&q=80",
    currentBid: 4000,
    bidCount: 56,
    endTime: createEndTime(450), // Ends in 7 hours and 30 minutes
    featured: false
  },
  {
    id: '7',
    title: "Celestial Pines",
    artist: "Clara Monroe",
    artistLink: "/artist/clara-monroe",
    image: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=500&q=80",
    currentBid: 1950,
    bidCount: 21,
    endTime: createEndTime(480), // Ends in 8 hours
    featured: false
  }
];

// Default export for convenience
const auctions = {
  featured: featuredAuctions,
  all: allAuctions
};

export default auctions;
