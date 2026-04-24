import SEO from "../components/SEO";
import Hero from "../components/home/Hero";
import TrustBadges from "../components/home/TrustBadges";
import ShopByProtocol from "../components/home/ShopByProtocol";
import FeaturedProducts from "../components/home/FeaturedProducts";
import ReviewsCTA from "../components/home/ReviewsCTA";

export default function Home() {
  return (
    <div className="bg-cute-bg overflow-hidden">
      <SEO title="Pink Labs | Premium Research Peptides" />

      <Hero />
      <TrustBadges />
      <ShopByProtocol />
      <FeaturedProducts />
      <ReviewsCTA />
    </div>
  );
}
