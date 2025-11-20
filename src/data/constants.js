/**
 * Constants for filter options and other static data
 * @module constants
 */

/**
 * Country filter options for artist search
 * @type {Array<{value: string, label: string}>}
 */
export const countries = [
  { value: "", label: "All Countries" },
  { value: "Japan", label: "Japan" },
  { value: "France", label: "France" },
  { value: "Brazil", label: "Brazil" },
  { value: "India", label: "India" },
  { value: "Nigeria", label: "Nigeria" },
  { value: "Australia", label: "Australia" },
  { value: "Mexico", label: "Mexico" },
  { value: "South Korea", label: "South Korea" },
  { value: "Morocco", label: "Morocco" },
  { value: "Canada", label: "Canada" },
  { value: "Italy", label: "Italy" },
  { value: "Egypt", label: "Egypt" }
];

/**
 * Style filter options for artist search
 * @type {Array<{value: string, label: string}>}
 */
export const styles = [
  { value: "", label: "All Styles" },
  { value: "Contemporary", label: "Contemporary" },
  { value: "Impressionism", label: "Impressionism" },
  { value: "Abstract", label: "Abstract" },
  { value: "Realism", label: "Realism" },
  { value: "Sculpture", label: "Sculpture" },
  { value: "Digital Art", label: "Digital Art" }
];

// Navigation links
export const navLinks = [
  { path: "/", label: "HOME" },
  { path: "/artists", label: "ARTIST" },
  { path: "/auction", label: "AUCTIONS" },
  { path: "/artist-account", label: "ARTIST PROFILE" },
  { path: "/user-account", label: "USER PROFILE" },
  { path: "/about", label: "ABOUT US" }
];

// Footer links
export const footerLinks = {
  explore: [
    { path: "/auction", label: "Auctions" },
    { path: "/artists", label: "Artists" },
    { path: "/#how-it-works", label: "How It Works" }
  ],
  account: [
    { path: "/user-login", label: "Login" },
    { path: "/user-signup", label: "Sign Up" },
    { path: "/user-account", label: "My Profile" }
  ],
  support: [
    { path: "/faq", label: "FAQ" },
    { path: "/contact", label: "Contact Us" },
    { path: "/terms", label: "Terms of Service" },
    { path: "/privacy", label: "Privacy Policy" }
  ]
};

// Social media links
export const socialLinks = [
  { platform: "facebook", url: "https://www.facebook.com/", icon: "fab fa-facebook-f" },
  { platform: "twitter", url: "https://www.twitter.com/", icon: "fab fa-twitter" },
  { platform: "instagram", url: "https://www.instagram.com/", icon: "fab fa-instagram" },
  { platform: "pinterest", url: "https://www.pinterest.com/", icon: "fab fa-pinterest" }
];

// How It Works steps
export const howItWorksSteps = [
  {
    icon: "fas fa-user-plus",
    title: "Create Account",
    description: "Sign up as an artist or collector to access our platform"
  },
  {
    icon: "fas fa-palette",
    title: "Browse Artwork",
    description: "Explore unique pieces from talented local artists"
  },
  {
    icon: "fas fa-gavel",
    title: "Place Your Bid",
    description: "Participate in live auctions and bid on your favorite pieces"
  },
  {
    icon: "fas fa-trophy",
    title: "Win & Collect",
    description: "Secure your artwork and add it to your collection"
  }
];

// Featured artists for home page (4 artists)
export const featuredArtistIds = [1, 2, 7, 11]; // Yayoi Kusama, Claude Monet, Frida Kahlo, Michelangelo

// About Us statistics
export const aboutStats = [
  { number: "500+", label: "Artists" },
  { number: "10,000+", label: "Artworks" },
  { number: "50,000+", label: "Collectors" },
  { number: "$2M+", label: "In Sales" }
];

// About Us values
export const aboutValues = [
  {
    icon: "fas fa-heart",
    title: "Passion",
    description: "We are passionate about art and connecting artists with collectors"
  },
  {
    icon: "fas fa-handshake",
    title: "Trust",
    description: "Building trust through transparency and secure transactions"
  },
  {
    icon: "fas fa-users",
    title: "Community",
    description: "Fostering a vibrant community of artists and art lovers"
  },
  {
    icon: "fas fa-star",
    title: "Quality",
    description: "Curating high-quality artwork from talented artists"
  },
  {
    icon: "fas fa-lightbulb",
    title: "Innovation",
    description: "Embracing technology to enhance the art buying experience"
  },
  {
    icon: "fas fa-globe",
    title: "Accessibility",
    description: "Making art accessible to everyone, everywhere"
  }
];

// Contact information
export const contactInfo = {
  email: "hello@artbid.com",
  phone: "+1 (555) 123-4567"
};

// Default export for convenience
const constants = {
  countries,
  styles,
  navLinks,
  footerLinks,
  socialLinks,
  howItWorksSteps,
  featuredArtistIds,
  aboutStats,
  aboutValues,
  contactInfo
};

export default constants;
