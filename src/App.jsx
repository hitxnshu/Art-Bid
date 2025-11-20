import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import { WishlistProvider } from './contexts/WishlistContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { ArtistsProvider } from './contexts/ArtistsContext';
import { AuctionsProvider } from './contexts/AuctionsContext';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import ErrorBoundary from './components/common/ErrorBoundary/ErrorBoundary';
import NotificationToast from './components/common/NotificationToast/NotificationToast';
import SEOHead from './components/common/SEOHead/SEOHead';
import './App.css';

// Lazy load ALL route components for better performance and consistent behavior
const Home = lazy(() => import('./pages/Home'));
const AboutUs = lazy(() => import('./pages/AboutUs'));
const ArtistPage = lazy(() => import('./pages/ArtistPage'));
const ArtistProfile = lazy(() => import('./pages/ArtistProfile'));
const AuctionPage = lazy(() => import('./pages/AuctionPage'));
const UserLogin = lazy(() => import('./pages/UserLogin'));
const UserSignup = lazy(() => import('./pages/UserSignup'));
const ArtistLogin = lazy(() => import('./pages/ArtistLogin'));
const ArtistSignup = lazy(() => import('./pages/ArtistSignup'));
const UserAccount = lazy(() => import('./pages/UserAccount'));
const ArtistAccount = lazy(() => import('./pages/ArtistAccount'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
const Access = lazy(() => import('./pages/Access'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const ArtistAccess = lazy(() => import('./pages/ArtistAccess'));
const UserAccess = lazy(() => import('./pages/UserAccess'));
const ArtistUpload = lazy(() => import('./pages/ArtistUpload'));
const AdminAccess = lazy(() => import('./pages/AdminAccess'));
const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const AdminSignup = lazy(() => import('./pages/AdminSignup'));
const AdminAccountOverview = lazy(() => import('./pages/AdminAccountOverview'));
const AdminArtists = lazy(() => import('./pages/AdminArtists'));
const AdminModeration = lazy(() => import('./pages/AdminModeration'));
const ArtistDashboard = lazy(() => import('./pages/ArtistDashboard'));
const ContactUs = lazy(() => import('./pages/ContactUs'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const SearchResults = lazy(() => import('./pages/SearchResults'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));

// Loading component for Suspense fallback
const LoadingSpinner = () => (
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '60vh',
    fontSize: '1.2rem',
    color: '#667eea'
  }}>
    <div>
      <i className="fas fa-spinner fa-spin" style={{ marginRight: '10px' }}></i>
      Loading...
    </div>
  </div>
);

// ScrollToTop component - scrolls to top on route change
const ScrollToTop = () => {
  const location = useLocation();
  
  useEffect(() => {
    // Scroll to top immediately on route change
    window.scrollTo(0, 0);
    
    // Force a small delay to ensure content is loaded
    const timer = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);
    
    return () => clearTimeout(timer);
  }, [location.pathname]);
  
  return null;
};

// Layout component that wraps all pages with Header and Footer
const Layout = () => {
  const location = useLocation();
  
  // Force re-render on location change
  useEffect(() => {
    // Clear any potential stale content
    const mainElement = document.querySelector('main');
    if (mainElement) {
      // Force a reflow to ensure content updates
      mainElement.style.display = 'none';
      // Use requestAnimationFrame to ensure the display change is processed
      requestAnimationFrame(() => {
        if (mainElement) {
          mainElement.style.display = '';
        }
      });
    }
    
    // Additional visual refresh
    const timer = setTimeout(() => {
      document.body.style.opacity = '0.99';
      setTimeout(() => {
        document.body.style.opacity = '1';
      }, 10);
    }, 50);
    
    return () => clearTimeout(timer);
  }, [location.pathname]);
  
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <ScrollToTop />
      <Header />
      <main style={{ flex: 1 }} key={location.pathname}>
        <Suspense fallback={<LoadingSpinner />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <NotificationProvider>
        <ArtistsProvider>
          <AuctionsProvider>
            <WishlistProvider>
              <Router>
            <SEOHead />
            <div className="app">
            <Routes>
              {/* Full-screen routes without Header/Footer */}
              <Route path="/" element={<Access />} />
              <Route path="/access" element={<Access />} />
              <Route path="/user-login" element={<UserLogin />} />
              <Route path="/user-signup" element={<UserSignup />} />
              <Route path="/artist-login" element={<ArtistLogin />} />
              <Route path="/artist-signup" element={<ArtistSignup />} />
              <Route path="/admin-login" element={<AdminLogin />} />
              <Route path="/admin-account-overview" element={<AdminAccountOverview />} />
              <Route path="/admin-artists" element={<AdminArtists />} />
              <Route path="/admin-moderation" element={<AdminModeration />} />
              <Route path="/artist-dashboard" element={<ArtistDashboard />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />

              {/* All other routes wrapped with Header/Footer layout */}
              <Route path="/" element={<Layout />}>
                <Route path="home" element={<Home />} />
                <Route path="about" element={<AboutUs />} />
                <Route path="artists" element={<ArtistPage />} />
                <Route path="artist/:name" element={<ArtistProfile />} />
                <Route path="auction" element={<AuctionPage />} />
                <Route path="admin" element={<AdminDashboard />} />
                <Route path="admin-access" element={<AdminAccess />} />
                <Route path="admin-signup" element={<AdminSignup />} />
                <Route path="artist-access" element={<ArtistAccess />} />
                <Route path="user-access" element={<UserAccess />} />
                {/* user-login, user-signup, artist-login, artist-signup are defined above to exclude Header/Footer */}
                <Route path="user-account" element={<UserAccount />} />
                <Route path="artist-account" element={<ArtistAccount />} />
                <Route path="artist-upload" element={<ArtistUpload />} />
                <Route path="wishlist" element={<Wishlist />} />
                <Route path="contact" element={<ContactUs />} />
                <Route path="terms" element={<TermsOfService />} />
                <Route path="privacy" element={<PrivacyPolicy />} />
                <Route path="search" element={<SearchResults />} />
              </Route>
            </Routes>
            <NotificationToast />
            </div>
              </Router>
            </WishlistProvider>
          </AuctionsProvider>
        </ArtistsProvider>
      </NotificationProvider>
    </ErrorBoundary>
  );
}

export default App;
