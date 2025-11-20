import Hero from '../components/home/Hero/Hero';
import FeaturedAuctions from '../components/home/FeaturedAuctions/FeaturedAuctions';
import HowItWorks from '../components/home/HowItWorks/HowItWorks';
import FeaturedArtists from '../components/home/FeaturedArtists/FeaturedArtists';
import CTA from '../components/home/CTA/CTA';
import { useArtists } from '../contexts/ArtistsContext';
import { useAuctions } from '../contexts/AuctionsContext';
import { featuredAuctions } from '../data/auctions';

const Home = () => {
  const { artists } = useArtists();
  const { auctions } = useAuctions();
  
  // Get featured auctions (mix of original + new uploads)
  const allFeaturedAuctions = [...featuredAuctions, ...auctions.slice(0, 3)];
  
  return (
    <div className="home-page">
      <Hero />
      <FeaturedAuctions auctions={allFeaturedAuctions} />
      <HowItWorks />
      <FeaturedArtists artists={artists} />
      <CTA />
    </div>
  );
};

export default Home;
