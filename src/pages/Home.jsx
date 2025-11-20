import Hero from '../components/home/Hero/Hero';
import FeaturedAuctions from '../components/home/FeaturedAuctions/FeaturedAuctions';
import HowItWorks from '../components/home/HowItWorks/HowItWorks';
import FeaturedArtists from '../components/home/FeaturedArtists/FeaturedArtists';
import CTA from '../components/home/CTA/CTA';
import artists from '../data/artists';
import { featuredAuctions } from '../data/auctions';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      <FeaturedAuctions auctions={featuredAuctions} />
      <HowItWorks />
      <FeaturedArtists artists={artists} />
      <CTA />
    </div>
  );
};

export default Home;
