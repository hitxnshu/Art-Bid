# ArtBid React - Local Art Showcase & Auction Platform

A modern React-based art auction platform connecting artists and collectors. This application is a complete conversion of the original ArtBid HTML/CSS/JavaScript implementation, maintaining exact visual and functional parity while leveraging React's component-based architecture for improved maintainability and scalability.

## Overview

ArtBid is a platform designed to showcase local artists and their artwork, enabling collectors to discover and bid on unique pieces. The platform features real-time auction countdowns, artist profiles, search and filtering capabilities, and comprehensive user authentication.

## Project Structure

```
artbid-react/
├── public/
│   └── assets/
│       └── images/          # All image assets from original project
├── src/
│   ├── components/
│   │   ├── common/          # Reusable components (Header, Footer, Button, Card)
│   │   ├── home/            # Home page components
│   │   ├── artists/         # Artist page components
│   │   ├── auth/            # Authentication components
│   │   └── auction/         # Auction components
│   ├── pages/               # Page components
│   ├── hooks/               # Custom React hooks
│   ├── data/                # Static data (artists, auctions, etc.)
│   ├── styles/              # Global styles, variables, animations
│   ├── utils/               # Utility functions
│   ├── App.jsx              # Main app component with routing
│   └── main.jsx             # Entry point
└── package.json

## Technology Stack

### Core Technologies
- **React** 18.3.1 - Modern UI library with hooks
- **React Router DOM** 7.9.4 - Declarative routing for React
- **Vite** 5.4.10 - Next-generation frontend build tool
- **PropTypes** - Runtime type checking for React props

### Styling
- **CSS Modules** - Component-scoped styling
- **CSS Custom Properties** - Theme variables and colors
- **Font Awesome** 6.4.0 - Icon library
- **Google Fonts** - Poppins font family

### Development Tools
- **ESLint** - Code linting and quality
- **Vite Plugin React** - Fast refresh and JSX support

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Navigate to the project directory:
```bash
cd artbid-react
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with hot module replacement (HMR)
- `npm run build` - Create optimized production build
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## Key Features

### User Experience
- 🎨 Pixel-perfect visual replica of original HTML/CSS design
- 📱 Fully responsive design (mobile, tablet, desktop breakpoints)
- 🎭 Smooth animations and transitions (fade-in, slide, hover effects)
- ⚡ Fast page loads with code splitting and lazy loading
- �️ eImage fallback handling with loading states
- 🛡️ Error boundaries for graceful error handling

### Functionality
- 🔄 Client-side routing with React Router (no page reloads)
- 🔍 Real-time search and filtering for artists
- ⏱️ Live countdown timers for auctions
- 💰 Interactive bidding system
- 👤 User and artist authentication flows
- 📊 Dashboard views for users and artists

### Architecture
- 🎯 Component-based architecture with reusable components
- 🪝 Custom React hooks (useCountdown, useSearch, useScrollAnimation)
- 📦 CSS Modules for scoped styling
- 🔧 PropTypes for type checking
- ♿ Accessibility-compliant markup
- 🚀 Performance optimized with React.memo and lazy loading

## Pages

- **Home** (`/`) - Featured auctions, artists, and how it works
- **About Us** (`/about`) - Company mission, vision, and values
- **Artists** (`/artists`) - Browse and search artists
- **Artist Profile** (`/artist/:name`) - Individual artist pages
- **Auctions** (`/auction`) - All available auctions
- **User Login** (`/user-login`) - User authentication
- **User Signup** (`/user-signup`) - User registration
- **Artist Login** (`/artist-login`) - Artist authentication
- **Artist Signup** (`/artist-signup`) - Artist registration
- **User Account** (`/user-account`) - User dashboard
- **Artist Account** (`/artist-account`) - Artist dashboard

## Component Architecture

### Common Components
- **Header** - Sticky navigation with routing
- **Footer** - Site-wide footer with links and social media
- **Button** - Reusable button with variants (primary, outline, secondary)
- **Card** - Container component with optional hover effects
- **ImageWithFallback** - Image component with loading states and fallback
- **ErrorBoundary** - Error handling wrapper component

### Custom Hooks
- **useCountdown** - Manages countdown timer logic with automatic updates
- **useSearch** - Handles real-time search and filtering
- **useScrollAnimation** - Triggers animations on scroll using Intersection Observer

### Page Components
All pages are lazy-loaded for optimal performance and use the Layout wrapper for consistent Header/Footer.

## Development Guidelines

### Code Style
- Use functional components with React hooks
- Follow PascalCase for components (e.g., `ArtistCard`)
- Follow camelCase for functions and variables (e.g., `handleSubmit`)
- Use UPPER_CASE for constants
- Add PropTypes to all components
- Include JSDoc comments for complex functions

### Styling
- Use CSS Modules for component-scoped styles
- Global styles, variables, and animations in `src/styles/`
- Follow mobile-first responsive design
- Breakpoints: 576px (mobile), 768px (tablet), 992px (desktop)

### Performance
- Components wrapped with React.memo where appropriate
- Lazy loading for route components
- Image lazy loading for below-the-fold content
- useCallback for event handlers passed to children
- useMemo for expensive calculations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

Potential features for future development:
- Backend API integration
- Real authentication system
- Real-time bidding with WebSockets
- Payment processing
- Email notifications
- Advanced search with Elasticsearch
- User messaging system
- Mobile app version

## Original Project

This React application is a complete conversion of the Eval-1-project HTML/CSS/JavaScript implementation, maintaining 100% visual and functional parity while modernizing the codebase with React best practices.

## Contributing

This project follows React best practices and coding standards. When contributing:
1. Ensure all components have PropTypes
2. Add JSDoc comments for complex functions
3. Follow the existing code style
4. Test responsive behavior at all breakpoints
5. Verify accessibility compliance

## License

© 2025 ArtBid. All rights reserved.
